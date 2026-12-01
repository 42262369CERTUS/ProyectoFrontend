// Carga los componentes compartidos (navbar, carrito, footer) y activa lo común a todas las páginas.
// Requiere servidor (Live Server): fetch no funciona al abrir el archivo con doble clic.
const BASE = document.body.dataset.base || "";

async function cargarComponente(selector, archivo) {
  const marcador = $(selector);
  if (!marcador) return;
  try {
    const r = await fetch(`${BASE}componentes/${archivo}`);
    if (!r.ok) throw new Error(r.status);
    // Se reemplaza el marcador por el contenido (así el header sticky funciona) y se ajustan las rutas
    marcador.outerHTML = (await r.text()).replaceAll("{{base}}", BASE);
  } catch {
    marcador.textContent = "Abre el proyecto con Live Server para cargar los componentes.";
  }
}

function marcarPaginaActiva() {
  const limpia = ruta => ruta.replace(/index\.html$/, "");
  $$(".lista-navegacion a").forEach(a => {
    if (limpia(a.pathname) === limpia(location.pathname)) a.setAttribute("aria-current", "page");
  });
}

// Animación de entrada al hacer scroll
function animarSecciones() {
  const secciones = $$(".seccion-animada"), grillas = $$(".productos");
  if (!("IntersectionObserver" in window)) {
    secciones.forEach(s => s.classList.add("seccion-visible"));
    grillas.forEach(g => g.classList.add("productos-visibles"));
    return;
  }
  const observador = (clase, umbral) => new IntersectionObserver((entradas, obs) => {
    entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add(clase); obs.unobserve(e.target); } });
  }, { threshold: umbral, rootMargin: "0px 0px -8% 0px" });
  const a = observador("seccion-visible", .15), b = observador("productos-visibles", .25);
  secciones.forEach(s => a.observe(s));
  grillas.forEach(g => b.observe(g));
}

(async function iniciarComponentes() {
  await Promise.all([
    cargarComponente("#navbar", "navbar.html"),
    cargarComponente("#carrito", "carrito.html"),
    cargarComponente("#footer", "footer.html"),
  ]);
  marcarPaginaActiva();
  Carrito.iniciar();
  animarSecciones();
})();
