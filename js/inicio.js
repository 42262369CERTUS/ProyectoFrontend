// Página de inicio: destacados, categorías, buscador y suscripción
$("#destacados").replaceChildren(...PRODUCTOS.slice(0, 3).map(p => tarjetaProducto(p)));

// Chips de categorías (enlazan al catálogo ya filtrado mediante ?cat=)
const categorias = [...new Set(PRODUCTOS.map(p => p.categoria))];
$("#categorias").replaceChildren(...categorias.map(c =>
  h("a", { class: "chip", href: `paginas/productos.html?cat=${encodeURIComponent(c)}` },
    `${c} (${PRODUCTOS.filter(p => p.categoria === c).length})`)));

// El buscador lleva al catálogo con la búsqueda aplicada (?q=)
$("#buscador").addEventListener("submit", e => {
  e.preventDefault();
  location.href = `paginas/productos.html?q=${encodeURIComponent($("#q").value.trim())}`;
});

// Suscripción con validación y guardado local
$("#suscripcion").addEventListener("submit", e => {
  e.preventDefault();
  const campo = $("#correoSub"), correo = campo.value.trim().toLowerCase();
  const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
  $("#errSub").textContent = valido ? "" : "Ingresa un correo válido.";
  campo.setAttribute("aria-invalid", String(!valido));
  if (!valido) return campo.focus();
  try {
    const lista = JSON.parse(localStorage.getItem("integra:suscriptores") || "[]");
    if (!lista.includes(correo)) localStorage.setItem("integra:suscriptores", JSON.stringify([...lista, correo]));
  } catch { /* sin almacenamiento */ }
  e.target.reset();
  Carrito.aviso("¡Listo! Te suscribiste a las novedades.");
});
