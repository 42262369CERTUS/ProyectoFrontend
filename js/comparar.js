// Comparador: el usuario elige 2 o 3 productos y la tabla se arma sola
const MAX = 3, elegidos = new Set();
const selector = $("#selector"), salida = $("#salidaTabla");

selector.replaceChildren(...PRODUCTOS.map(p =>
  h("label", { class: "chip-check" }, h("input", { type: "checkbox", value: p.id }), `${p.icono} ${p.nombre}`)));

selector.addEventListener("change", e => {
  const id = Number(e.target.value);
  e.target.checked ? elegidos.add(id) : elegidos.delete(id);
  // Al llegar al máximo se bloquean las casillas restantes
  $$("input", selector).forEach(i => { i.disabled = !i.checked && elegidos.size >= MAX; });
  pintar();
});

$("#limpiarComparar").addEventListener("click", () => {
  elegidos.clear();
  $$("input", selector).forEach(i => { i.checked = false; i.disabled = false; });
  pintar();
});

function pintar() {
  const lista = PRODUCTOS.filter(p => elegidos.has(p.id));
  if (lista.length < 2) {
    salida.replaceChildren(h("p", { class: "vacio", style: "padding:1.5rem" }, "Selecciona al menos 2 productos (máximo 3)."));
    return;
  }
  const menor = Math.min(...lista.map(p => p.precio));
  const filas = [
    ["Categoría", p => p.categoria],
    ["Garantía", p => p.garantia],
    ["Tiempo de envío", p => p.envio],
    ["Precio", p => dinero(p.precio), true],
  ];
  salida.replaceChildren(h("table", { class: "tabla-comparativa" },
    h("caption", {}, "Comparativa de los productos seleccionados. El menor precio se marca con ✓."),
    h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "Característica"),
      ...lista.map(p => h("th", { scope: "col" }, `${p.icono} ${p.nombre}`)))),
    h("tbody", {},
      ...filas.map(([titulo, valor, esPrecio]) => h("tr", {}, h("th", { scope: "row" }, titulo),
        ...lista.map(p => h("td", { class: esPrecio ? `celda-precio${p.precio === menor ? " mejor" : ""}` : "" },
          valor(p), esPrecio && p.precio === menor ? " ✓" : "")))),
      h("tr", {}, h("th", { scope: "row" }, "Comprar"),
        ...lista.map(p => h("td", {}, h("button", { class: "agregar", type: "button", data: { agregar: p.id } }, "Agregar")))))));
}
pintar();
