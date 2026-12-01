// Contacto: validación en vivo, contador de caracteres y registro de mensajes enviados
const CLAVE = "integra:mensajes";
const leer = () => { try { const d = JSON.parse(localStorage.getItem(CLAVE) || "[]"); return Array.isArray(d) ? d : []; } catch { return []; } };
let mensajes = leer();
const form = $("#formularioContacto"), lista = $("#historial");

// Reglas: devuelven true si es válido o el texto del error
const reglas = {
  nombre: v => v.trim().length >= 3 || "Escribe tu nombre completo.",
  correo: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Ingresa un correo válido.",
  // El teléfono es opcional, salvo que prefieras que te llamemos
  telefono: v => (!v.trim() && form.elements.via.value !== "telefono") || /^[0-9 ]{9,12}$/.test(v.trim()) || "Ingresa un teléfono de 9 a 12 dígitos.",
  asunto: v => v !== "" || "Selecciona un asunto.",
  mensaje: v => v.trim().length >= 10 || "Escribe al menos 10 caracteres.",
  politica: v => v === "ok" || "Debes aceptar la política de privacidad.",
};

// Se crea un <small> de error junto a cada campo
Object.keys(reglas).forEach(n => {
  const c = form.elements[n];
  c.parentElement.append(h("small", { class: "error", id: `err-${n}` }));
  c.setAttribute("aria-describedby", `err-${n}`);
});

function validar(nombre) {
  const c = form.elements[nombre];
  const valor = c.type === "checkbox" ? (c.checked ? "ok" : "") : c.value;
  const r = reglas[nombre](valor), ok = r === true;
  $(`#err-${nombre}`).textContent = ok ? "" : r;
  c.setAttribute("aria-invalid", String(!ok));
  return ok;
}

form.addEventListener("input", e => {
  if (reglas[e.target.name]) validar(e.target.name);
  if (e.target.name === "via") validar("telefono");
  if (e.target.name === "mensaje") contarLetras();
});
const contarLetras = () => { $("#contadorLetras").textContent = `${form.elements.mensaje.value.length}/300`; };

form.addEventListener("reset", () => setTimeout(() => {
  $$(".error", form).forEach(s => { s.textContent = ""; });
  $$("[aria-invalid]", form).forEach(c => c.removeAttribute("aria-invalid"));
  contarLetras();
}));

form.addEventListener("submit", e => {
  e.preventDefault();
  const resultados = Object.keys(reglas).map(validar);   // valida todo (sin cortar en el primero)
  if (resultados.includes(false)) return $('[aria-invalid="true"]', form).focus();
  mensajes = [{
    id: Date.now(),
    fecha: new Date().toLocaleString("es"),
    asunto: form.elements.asunto.selectedOptions[0].textContent,
    via: form.elements.via.value,
    texto: form.elements.mensaje.value.trim(),
  }, ...mensajes].slice(0, 20);
  guardar();
  form.reset();
  Carrito.aviso("¡Gracias! Hemos recibido tu mensaje.");
});

function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(mensajes)); } catch { /* sin almacenamiento */ }
  pintar();
}
function pintar() {
  lista.replaceChildren(...(mensajes.length ? mensajes.map(m => h("li", {},
    h("div", {}, h("strong", {}, m.asunto), h("small", {}, `${m.fecha} · contacto por ${m.via}`), h("p", {}, m.texto)),
    h("button", { class: "quitar-producto", type: "button", data: { borrar: m.id } }, "Eliminar")))
    : [h("li", {}, "Aún no has enviado mensajes.")]));
}
lista.addEventListener("click", e => {
  const b = e.target.closest("[data-borrar]");
  if (!b) return;
  mensajes = mensajes.filter(m => m.id !== Number(b.dataset.borrar));
  guardar();
});
pintar();
