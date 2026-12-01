// Datos y utilidades compartidas por todas las páginas
const PRODUCTOS = [
  { id: 1, nombre: "Audífonos inalámbricos", precio: 89.9, categoria: "Audio", icono: "🎧", etiqueta: "Más vendido", garantia: "12 meses", envio: "2 a 4 días", detalle: "Sonido claro y batería para toda la jornada." },
  { id: 2, nombre: "Reloj inteligente", precio: 149.9, categoria: "Tecnología vestible", icono: "⌚", etiqueta: "Nuevo", garantia: "12 meses", envio: "2 a 4 días", detalle: "Notificaciones y seguimiento de actividad en tu muñeca." },
  { id: 3, nombre: "Mochila urbana", precio: 79.9, categoria: "Accesorios", icono: "🎒", garantia: "6 meses", envio: "3 a 5 días", detalle: "Espacio para laptop y compartimentos para el día a día." },
  { id: 4, nombre: "Parlante portátil", precio: 69.9, categoria: "Audio", icono: "🔊", garantia: "12 meses", envio: "2 a 4 días", detalle: "Compacto, resistente y fácil de llevar." },
  { id: 5, nombre: "Cargador portátil", precio: 59.9, categoria: "Tecnología", icono: "🔋", garantia: "12 meses", envio: "2 a 4 días", detalle: "Energía extra para tus dispositivos en cualquier lugar." },
  { id: 6, nombre: "Teclado mecánico", precio: 119.9, categoria: "Tecnología", icono: "⌨️", garantia: "12 meses", envio: "3 a 5 días", detalle: "Teclas con respuesta precisa para trabajar o jugar." },
  { id: 7, nombre: "Botella térmica", precio: 39.9, categoria: "Hogar", icono: "🥤", garantia: "6 meses", envio: "3 a 5 días", detalle: "Mantiene tus bebidas a buena temperatura durante horas." },
  { id: 8, nombre: "Lámpara LED de escritorio", precio: 49.9, categoria: "Hogar", icono: "💡", garantia: "6 meses", envio: "3 a 5 días", detalle: "Luz ajustable para estudiar o trabajar cómodamente." },
];

const dinero = n => `S/ ${n.toFixed(2)}`;
const $ = (selector, raiz = document) => raiz.querySelector(selector);
const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];

// Crea elementos del DOM: h("div", { class: "x", data: { id: 1 } }, "texto", otroElemento)
// Usa textContent (no innerHTML), así lo que escribe el usuario nunca se interpreta como código.
function h(etiqueta, atributos = {}, ...hijos) {
  const el = document.createElement(etiqueta);
  for (const [clave, valor] of Object.entries(atributos)) {
    if (clave === "class") el.className = valor;
    else if (clave === "data") Object.assign(el.dataset, valor);
    else if (clave in el) el[clave] = valor;
    else el.setAttribute(clave, valor);
  }
  el.append(...hijos.flat().filter(x => x != null && x !== false));
  return el;
}

// Tarjeta de producto reutilizada en Inicio y Productos
function tarjetaProducto(p, conDetalle = false) {
  return h("article", { class: "tarjeta" },
    h("div", { class: "imagen-producto" }, p.icono),
    h("div", { class: "informacion" },
      p.etiqueta && h("span", { class: "etiqueta" }, p.etiqueta),
      h("h3", {}, p.nombre),
      h("span", { class: "precio" }, dinero(p.precio)),
      h("button", { class: "agregar", type: "button", data: { agregar: p.id } }, "Agregar al carrito"),
      conDetalle && h("button", { class: "limpiar", type: "button", data: { detalle: p.id } }, "Ver detalle")));
}
