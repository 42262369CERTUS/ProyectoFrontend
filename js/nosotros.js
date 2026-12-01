// Sobre nosotros: contadores animados y preguntas frecuentes (acordeón)
$("#cifraProductos").dataset.meta = PRODUCTOS.length;

const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
function contar(el) {
  const meta = Number(el.dataset.meta), inicio = performance.now();
  const texto = n => `${el.dataset.prefijo || ""}${n}${el.dataset.sufijo || ""}`;
  if (reducir) { el.textContent = texto(meta); return; }
  const paso = t => {
    const k = Math.min((t - inicio) / 900, 1);
    el.textContent = texto(Math.round(meta * k));
    if (k < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}
const observador = new IntersectionObserver((entradas, obs) => {
  entradas.forEach(e => { if (e.isIntersecting) { contar(e.target); obs.unobserve(e.target); } });
}, { threshold: .5 });
$$("[data-meta]").forEach(el => observador.observe(el));

const PREGUNTAS = [
  ["¿Desde qué monto el envío es gratis?", "El envío es gratuito en pedidos desde S/ 50."],
  ["¿Puedo devolver un producto?", "Sí. Las devoluciones no tienen costo durante los primeros 30 días."],
  ["¿Qué garantía tienen los productos?", "Va de 6 a 12 meses según el producto; puedes verla en la página Comparar."],
  ["¿Cuánto tarda mi pedido?", "Entre 2 y 5 días, según el producto."],
];
const faq = $("#faq");
faq.replaceChildren(...PREGUNTAS.map(([pregunta, respuesta], i) => h("div", { class: "faq-item" },
  h("button", { type: "button", id: `faq-b${i}`, "aria-expanded": "false", "aria-controls": `faq-p${i}` }, pregunta, h("span", {}, "+")),
  h("div", { id: `faq-p${i}`, hidden: true, role: "region", "aria-labelledby": `faq-b${i}` }, respuesta))));

// Acordeón: solo una respuesta abierta a la vez
faq.addEventListener("click", e => {
  const boton = e.target.closest("button");
  if (!boton) return;
  const abrir = boton.getAttribute("aria-expanded") === "false";
  $$(".faq-item", faq).forEach(item => {
    const b = $("button", item);
    b.setAttribute("aria-expanded", "false");
    b.lastChild.textContent = "+";
    $("div", item).hidden = true;
  });
  if (abrir) {
    boton.setAttribute("aria-expanded", "true");
    boton.lastChild.textContent = "−";
    $(`#${boton.getAttribute("aria-controls")}`).hidden = false;
  }
});
