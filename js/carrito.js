// Carrito compartido: el estado vive en localStorage, por eso todas las páginas lo ven igual
const Carrito = (() => {
  const CLAVE = "integra:carrito";
  const buscar = id => PRODUCTOS.find(p => p.id === id);
  const leer = () => {
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE) || "[]");
      return Array.isArray(d) ? d.filter(i => buscar(i.id)) : [];
    } catch { return []; }
  };
  let items = leer();
  let temporizador;

  function aviso(texto) {
    const n = $("#notice");
    if (!n) return;
    n.textContent = texto;
    n.classList.add("visible");
    clearTimeout(temporizador);
    temporizador = setTimeout(() => n.classList.remove("visible"), 2200);
  }
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch { /* sin almacenamiento */ }
    pintar();
  }
  function agregar(id) {
    const it = items.find(i => i.id === id);
    it ? it.cantidad++ : items.push({ id, cantidad: 1 });
    guardar();
    aviso(`${buscar(id).nombre} se agregó al carrito.`);
  }
  function cambiar(id, delta) {
    const it = items.find(i => i.id === id);
    if (!it) return;
    it.cantidad += delta;
    if (it.cantidad <= 0) items = items.filter(i => i !== it);
    guardar();
  }
  const quitar = id => { items = items.filter(i => i.id !== id); guardar(); };
  function panel(abierto) {
    const p = $("#carritoPanel");
    if (!p) return;
    p.classList.toggle("abierto", abierto);
    p.setAttribute("aria-hidden", String(!abierto));
  }
  function finalizar() {
    if (!items.length) return aviso("Agrega un producto para continuar.");
    items = [];
    guardar();
    aviso("¡Gracias por tu compra!");
  }
  function pintar() {
    const c = $("#count");
    if (c) c.textContent = items.reduce((a, i) => a + i.cantidad, 0);
    const lista = $("#carritoItems");
    if (!lista) return;
    lista.replaceChildren(...(items.length ? items.map(i => {
      const p = buscar(i.id);
      return h("div", { class: "elemento-carrito" },
        h("div", {}, h("strong", {}, p.nombre), h("small", {}, `${i.cantidad} × ${dinero(p.precio)}`)),
        h("div", { class: "cant" },
          h("button", { class: "mini-cant", type: "button", "aria-label": "Restar", data: { cambiar: i.id, delta: -1 } }, "−"),
          h("button", { class: "mini-cant", type: "button", "aria-label": "Sumar", data: { cambiar: i.id, delta: 1 } }, "+"),
          h("button", { class: "quitar-producto", type: "button", data: { quitar: i.id } }, "Quitar")));
    }) : [h("p", { class: "carrito-vacio" }, "Aún no tienes productos.")]));
    $("#carritoTotal").textContent = dinero(items.reduce((a, i) => a + buscar(i.id).precio * i.cantidad, 0));
  }

  // Un solo "click" en el documento atiende todos los botones (delegación de eventos)
  function iniciar() {
    pintar();
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-agregar],[data-cambiar],[data-quitar],#abrirCarrito,#cerrarCarrito,#finalizar");
      if (!b) return;
      if (b.dataset.agregar) agregar(Number(b.dataset.agregar));
      else if (b.dataset.cambiar) cambiar(Number(b.dataset.cambiar), Number(b.dataset.delta));
      else if (b.dataset.quitar) quitar(Number(b.dataset.quitar));
      else if (b.id === "abrirCarrito") panel(true);
      else if (b.id === "cerrarCarrito") panel(false);
      else finalizar();
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") panel(false); });
    // Si el carrito cambia en otra pestaña, esta se actualiza sola
    window.addEventListener("storage", e => { if (e.key === CLAVE) { items = leer(); pintar(); } });
  }
  return { iniciar, aviso };
})();
