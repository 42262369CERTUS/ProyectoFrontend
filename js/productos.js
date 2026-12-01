// Catálogo: búsqueda, filtro por categoría, orden y ventana de detalle
const grid = $("#grid"), buscar = $("#buscar"), selCat = $("#categoria"), selOrden = $("#orden"), modal = $("#modalDetalle");
const categorias = [...new Set(PRODUCTOS.map(p => p.categoria))];
selCat.append(...categorias.map(c => h("option", { value: c }, c)));

// Valores iniciales desde la URL (?cat=Audio&q=reloj)
const params = new URLSearchParams(location.search);
if (categorias.includes(params.get("cat"))) selCat.value = params.get("cat");
buscar.value = params.get("q") || "";

function filtrar() {
  const q = buscar.value.trim().toLowerCase();
  const lista = PRODUCTOS.filter(p =>
    (selCat.value === "todas" || p.categoria === selCat.value) && p.nombre.toLowerCase().includes(q));
  if (selOrden.value === "menor") lista.sort((a, b) => a.precio - b.precio);
  if (selOrden.value === "mayor") lista.sort((a, b) => b.precio - a.precio);
  if (selOrden.value === "nombre") lista.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  return lista;
}

function pintar() {
  const lista = filtrar();
  grid.replaceChildren(...(lista.length
    ? lista.map(p => tarjetaProducto(p, true))
    : [h("p", { class: "vacio" }, "No encontramos productos con esos filtros.")]));
  $("#resultados").textContent = `${lista.length} producto(s) encontrado(s)`;
}
[buscar, selCat, selOrden].forEach(el => el.addEventListener("input", pintar));

// Ventana de detalle con <dialog>
grid.addEventListener("click", e => {
  const b = e.target.closest("[data-detalle]");
  if (!b) return;
  const p = PRODUCTOS.find(x => x.id === Number(b.dataset.detalle));
  modal.replaceChildren(
    h("h3", {}, `${p.icono} ${p.nombre}`),
    h("p", {}, p.detalle),
    h("ul", {}, h("li", {}, `Categoría: ${p.categoria}`), h("li", {}, `Garantía: ${p.garantia}`), h("li", {}, `Envío: ${p.envio}`)),
    h("strong", {}, dinero(p.precio)),
    h("div", { class: "acciones-formulario" },
      h("button", { class: "limpiar", type: "button", onclick: () => modal.close() }, "Cerrar"),
      h("button", { class: "agregar", type: "button", data: { agregar: p.id } }, "Agregar al carrito")));
  modal.showModal();
});
modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("[data-agregar]")) modal.close(); });

pintar();
