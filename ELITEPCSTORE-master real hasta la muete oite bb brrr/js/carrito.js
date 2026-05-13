/* ============================================
   CARRITO.JS — estructura estilo index/contacto
   ============================================ */


/* CONFIG */
var IGV = 0.18;
var ENVIO_GRATIS_DESDE = 300;
var COSTO_ENVIO = 15;
var STOCK_POR_DEFECTO = 10;


/* LEER / GUARDAR */
function leerCarrito(){
    var texto = localStorage.getItem("carrito");
    if(texto == null){
        return [];
    }
    return JSON.parse(texto);
}

function guardarCarrito(carrito){
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function formatearPrecio(num){
    return "S/. " + num.toFixed(2);
}


/* ============================================
   RENDERIZAR EL CARRITO
   ============================================ */
function renderCarrito(){

    var carrito = leerCarrito();
    var lista = document.getElementById("listaProductos");
    var contenido = document.getElementById("contenidoCarrito");
    var vacio = document.getElementById("carritoVacio");
    var subtitulo = document.getElementById("subtituloCarrito");

    // Carrito vacío
    if(carrito.length == 0){
        contenido.style.display = "none";
        vacio.style.display = "block";
        subtitulo.innerHTML = "Aún no agregaste productos";
        actualizarContadorCarrito();
        return;
    }

    contenido.style.display = "flex";
    vacio.style.display = "none";

    // Contar total de items
    var totalItems = 0;
    for(var i = 0; i < carrito.length; i++){
        totalItems = totalItems + carrito[i].cantidad;
    }
    subtitulo.innerHTML = "Tienes " + totalItems + " " + (totalItems == 1 ? "producto" : "productos") + " en el carrito";

    // Limpiar y renderizar ítems
    lista.innerHTML = "";

    for(var i = 0; i < carrito.length; i++){
        var item = carrito[i];
        var stock = item.stock != undefined ? item.stock : STOCK_POR_DEFECTO;
        var imagen = item.imagen != undefined ? item.imagen : "https://placehold.co/100x80/1d1e22/00dcff?text=" + encodeURIComponent(item.nombre);
        var subtotal = item.precio * item.cantidad;

        var div = document.createElement("div");
        div.className = "itemcarrito";
        div.innerHTML =
            '<img src="' + imagen + '" alt="' + item.nombre + '" class="itemimg">' +
            '<div class="iteminfo">' +
                '<p class="itemnombre">' + item.nombre + '</p>' +
                '<p class="itemprecio">Precio unit: <strong>' + formatearPrecio(item.precio) + '</strong></p>' +
                '<div class="itemcantidad">' +
                    '<button class="botoncantidad" onclick="cambiarCantidad(\'' + item.id + '\', -1)" ' + (item.cantidad <= 1 ? 'disabled' : '') + '>−</button>' +
                    '<span class="cantidadnum">' + item.cantidad + '</span>' +
                    '<button class="botoncantidad" onclick="cambiarCantidad(\'' + item.id + '\', 1)" ' + (item.cantidad >= stock ? 'disabled' : '') + '>+</button>' +
                '</div>' +
            '</div>' +
            '<div class="itemacciones">' +
                '<p class="itemsubtotal">' + formatearPrecio(subtotal) + '</p>' +
                '<button class="botoneliminar" onclick="eliminarProducto(\'' + item.id + '\')" title="Eliminar">🗑️</button>' +
            '</div>';

        lista.appendChild(div);
    }

    calcularTotales(carrito);
    actualizarContadorCarrito();
}


/* CALCULAR TOTALES */
function calcularTotales(carrito){

    var subtotal = 0;
    for(var i = 0; i < carrito.length; i++){
        subtotal = subtotal + (carrito[i].precio * carrito[i].cantidad);
    }

    var igv = subtotal * IGV;
    var envio = subtotal >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;
    var total = subtotal + igv + envio;

    document.getElementById("resumenSubtotal").innerHTML = formatearPrecio(subtotal);
    document.getElementById("resumenIgv").innerHTML = formatearPrecio(igv);

    if(envio == 0){
        document.getElementById("resumenEnvio").innerHTML = '<span style="color: rgb(100, 220, 140);">GRATIS</span>';
        document.getElementById("hintEnvio").innerHTML = "✓ Envío gratis aplicado";
    } else {
        document.getElementById("resumenEnvio").innerHTML = formatearPrecio(envio);
        var falta = ENVIO_GRATIS_DESDE - subtotal;
        document.getElementById("hintEnvio").innerHTML = "Agregá " + formatearPrecio(falta) + " más para envío gratis";
    }

    document.getElementById("resumenTotal").innerHTML = formatearPrecio(total);
}


/* CAMBIAR CANTIDAD */
/* CAMBIAR CANTIDAD */
function cambiarCantidad(id, delta){

    var carrito = leerCarrito();

    for(var i = 0; i < carrito.length; i++){
        if(carrito[i].id == id){

            // VALIDACION DE STOCK al sumar
            if(delta > 0 && carrito[i].stock != undefined){
                if(carrito[i].cantidad + 1 > carrito[i].stock){
                    mostrarToast("❌ Solo quedan " + carrito[i].stock + " unidades", "error");
                    return;
                }
            }

            carrito[i].cantidad = carrito[i].cantidad + delta;

            // Si queda en 0 o menos, eliminarlo
            if(carrito[i].cantidad <= 0){
                eliminarProducto(id);
                return;   // eliminarProducto ya llama a renderCarrito
            }
        }
    }

    guardarCarrito(carrito);
    renderCarrito();   // ← cambio: era dibujarCarrito (no existe)
}


/* ELIMINAR PRODUCTO */
function eliminarProducto(id){
    var carrito = leerCarrito();
    var nuevoCarrito = [];
    var nombre = "";

    for(var i = 0; i < carrito.length; i++){
        if(carrito[i].id == id){
            nombre = carrito[i].nombre;
        } else {
            nuevoCarrito.push(carrito[i]);
        }
    }

    guardarCarrito(nuevoCarrito);
    renderCarrito();
    
    if(nombre != ""){
        mostrarToast("🗑️ " + nombre + " eliminado del carrito", "error");
    }
}


/* VACIAR CARRITO */
function vaciarCarrito(e){
    if(e != undefined) e.preventDefault();
    if(confirm("¿Seguro que querés vaciar todo el carrito?")){
        localStorage.removeItem("carrito");
        renderCarrito();
    }
}


/* COMPRAR */
function irAComprar(e){
    if(e != undefined) e.preventDefault();
    var carrito = leerCarrito();

    if(carrito.length == 0){
        alert("❌ Tu carrito está vacío. Agregá productos antes de comprar.");
        return;
    }

    var usuarioLogueado = localStorage.getItem("usuario");
    if(usuarioLogueado == null){
        alert("🔐 Para completar la compra necesitás iniciar sesión");
        window.location.href = "entrar.html?redirect=carrito";
        return;
    }

    window.location.href = "checkout.html";
}


/* CONTADOR DEL MINIMENU */
function actualizarContadorCarrito(){
    var carrito = leerCarrito();
    var total = 0;
    for(var i = 0; i < carrito.length; i++){
        total = total + carrito[i].cantidad;
    }
    var el = document.getElementById("contadorCarrito");
    if(el != null){
        el.innerHTML = total;
    }
}


/* INICIAR */
window.onload = function(){
    renderCarrito();
    document.getElementById("btnComprar").onclick = irAComprar;
    document.getElementById("btnVaciar").onclick = vaciarCarrito;
};