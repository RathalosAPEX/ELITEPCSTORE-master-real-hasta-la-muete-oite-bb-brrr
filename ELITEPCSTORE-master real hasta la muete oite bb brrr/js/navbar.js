/* ============================================
   NAVBAR.JS — Actualiza el minimenu según sesión
   Incluir en TODAS las páginas
   ============================================ */

function actualizarNavbar() {

    var sesion = localStorage.getItem("usuario");
    var minimenu = document.querySelector("ul.minimenu");

    if (minimenu == null) return;

    if (sesion != null) {

        var usuario = JSON.parse(sesion);

        minimenu.innerHTML =
            '<li><span style="padding: 6px 12px; color: rgb(0, 220, 255); font-family: Rajdhani, sans-serif; font-size: 14px;">👤 ' + usuario.nombre + ' ' + usuario.apellido + '</span></li>' +
            '<li><a href="#" onclick="cerrarSesion()" style="color: rgb(255, 85, 85);">Cerrar sesión</a></li>' +
            '<li><a href="carrito.html">🛒 Carrito <span class="contadormini" id="contadorCarrito">0</span></a></li>';

    }
}

function cerrarSesion() {
    localStorage.removeItem("usuario");
    window.location.href = "index.html";
}

if (document.readyState == "loading") {
    document.addEventListener("DOMContentLoaded", actualizarNavbar);
} else {
    actualizarNavbar();
}