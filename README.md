# Integra Shop

Landing multipágina con estructura modular.

## Cómo correrlo en VS Code
1. Abre la carpeta `IntegraShop` en VS Code.
2. Instala la extensión **Live Server** (Ritwick Dey).
3. Clic derecho en `index.html` → **Open with Live Server**.

Importante: no abras los archivos con doble clic. Los componentes (navbar, carrito, footer)
se cargan con `fetch`, que solo funciona desde un servidor como Live Server.

## Estructura
- `index.html`: inicio (destacados, categorías, buscador, suscripción)
- `paginas/`: productos, comparar, nosotros, contacto
- `componentes/`: navbar, carrito y footer compartidos
- `css/`: `estilos.css` (base y componentes) y `responsive.css` (puntos de quiebre)
- `js/`: `datos.js` (catálogo y utilidades), `carrito.js`, `componentes.js` y un script por página
- `assets/img/`: imágenes
