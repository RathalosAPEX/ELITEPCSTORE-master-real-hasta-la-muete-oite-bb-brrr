/* ============================================
   CHECKOUT.JS — Confirmación de pedido
   ============================================ */

var IGV = 0.18;
var ENVIO_GRATIS_DESDE = 300;
var COSTO_ENVIO = 15;

function formatearPrecio(num) {
    return "S/. " + num.toFixed(2);
}

function renderCheckout() {

    var carrito = leerCarrito();
    var sesion  = localStorage.getItem("usuario");

    if (sesion == null) {
        window.location.href = "entrar.html?redirect=carrito";
        return;
    }

    var usuario = JSON.parse(sesion);

    if (carrito.length == 0) {
        document.getElementById("contenidoCheckout").style.display = "none";
        document.getElementById("checkoutVacio").style.display = "block";
        return;
    }

    document.getElementById("infoUsuario").innerHTML =
        '<p class="infousuario">👤 <span>' + usuario.nombre + ' ' + usuario.apellido + '</span></p>' +
        '<p class="infousuario">✉️ <span>' + usuario.correo + '</span></p>';

    var lista = document.getElementById("listaCheckout");
    lista.innerHTML = "";
    var subtotal = 0;

    for (var i = 0; i < carrito.length; i++) {
        var item = carrito[i];
        var sub = item.precio * item.cantidad;
        subtotal += sub;

        var imagen = item.imagen != undefined ? item.imagen : "https://placehold.co/100x80/1d1e22/00dcff?text=" + encodeURIComponent(item.nombre);

        var div = document.createElement("div");
        div.className = "itemcheckout";
        div.innerHTML =
            '<img src="' + imagen + '" alt="' + item.nombre + '">' +
            '<div>' +
                '<p class="itemnombrecheckout">' + item.nombre + '</p>' +
                '<p class="itemdetalle">Cantidad: ' + item.cantidad + '</p>' +
                '<p class="itemdetalle">Precio unit: ' + formatearPrecio(item.precio) + '</p>' +
            '</div>' +
            '<p class="itemsubtotalcheckout">' + formatearPrecio(sub) + '</p>';

        lista.appendChild(div);
    }

    var igv   = subtotal * IGV;
    var envio = subtotal >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;
    var total = subtotal + igv + envio;

    document.getElementById("checkoutSubtotal").innerHTML = formatearPrecio(subtotal);
    document.getElementById("checkoutIgv").innerHTML      = formatearPrecio(igv);
    document.getElementById("checkoutEnvio").innerHTML    = envio == 0 ? '<span style="color:rgb(100,220,140);">GRATIS</span>' : formatearPrecio(envio);
    document.getElementById("checkoutTotal").innerHTML    = formatearPrecio(total);

    var totalItems = 0;
    for (var i = 0; i < carrito.length; i++) totalItems += carrito[i].cantidad;
    document.getElementById("subtituloCheckout").innerHTML = "Tienes " + totalItems + " producto(s) por confirmar";

    document.getElementById("btnConfirmar").onclick = confirmarPedido;
}

function confirmarPedido() {

    var numero  = "EPP-" + new Date().getFullYear() + "-" + Math.floor(Math.random() * 90000 + 10000);
    var sesion  = localStorage.getItem("usuario");
    var usuario = JSON.parse(sesion);

    localStorage.removeItem("carrito");

    document.getElementById("contenidoCheckout").style.display = "none";
    document.getElementById("exitoContainer").style.display    = "block";
    document.getElementById("mensajeExito").innerHTML = "Gracias, <strong>" + usuario.nombre + "</strong>. Tu pedido fue registrado exitosamente.";
    document.getElementById("numeroPedido").innerHTML = "N° de pedido: " + numero;

    actualizarContadorCarrito();
}

// Ejecutar directo — los scripts están al final del body
renderCheckout();