/* ============================================
   CARRITO-LIB.JS
   ============================================

   LIBRERIA DEL CARRITO DE COMPRAS

   Este archivo contiene todas las funciones para
   manejar el carrito. Se incluye en TODAS las
   paginas del sitio para que se pueda:
     - Agregar productos desde cualquier pagina
     - Eliminar productos
     - Vaciar el carrito
     - Leer los productos guardados
     - Mostrar el contador en el menu

   Como usarla:
     <script src="JS/carrito-lib.js"></script>

   ============================================ */



/* --------------------------------------------
   1. LEER EL CARRITO DESDE LOCALSTORAGE

   localStorage es como una "cajita" del navegador
   donde podemos guardar datos que no se borran
   al recargar la pagina.

   Devuelve un array:
     - Array vacio [] si no hay nada
     - Array con productos si ya habia cosas
   -------------------------------------------- */
function leerCarrito(){

    var texto = localStorage.getItem("carrito");

    // Si no hay nada guardado, devolver un array vacio
    if(texto == null){
        return [];
    }

    // JSON.parse convierte el texto guardado a un array real
    return JSON.parse(texto);
}



/* --------------------------------------------
   2. GUARDAR EL CARRITO EN LOCALSTORAGE

   Recibe un array de productos y lo guarda.
   JSON.stringify convierte el array a texto
   porque localStorage solo guarda texto.
   -------------------------------------------- */
function guardarCarrito(carrito){
    localStorage.setItem("carrito", JSON.stringify(carrito));
}



/* --------------------------------------------
   3. AGREGAR UN PRODUCTO AL CARRITO

   Esta funcion la van a llamar los botones
   "+ Agregar" de products.html e index.html.

   Parametros:
     id     -> identificador unico (ej: "rtx5080")
     nombre -> nombre del producto (ej: "ASUS ROG 5080 TI")
     precio -> precio en soles (ej: 3070)
     imagen -> URL de la imagen (opcional)

   Logica:
     1. Lee el carrito actual
     2. Si el producto ya esta -> suma +1 a la cantidad
     3. Si NO esta -> lo agrega nuevo con cantidad 1
     4. Guarda el carrito de nuevo
     5. Actualiza el contador del menu
     6. Muestra un mensaje de confirmacion
   -------------------------------------------- */
function agregarProducto(id, nombre, precio, imagen, stock){

    var carrito = leerCarrito();

    // Si no se pasa stock, asumir stock alto (compatibilidad)
    if(stock == undefined){
        stock = 999;
    }

    // Buscar si el producto ya existe en el carrito
    var existe = false;
    for(var i = 0; i < carrito.length; i++){
        if(carrito[i].id == id){
            // VALIDACION DE STOCK
            if(carrito[i].cantidad + 1 > stock){
                mostrarToast("❌ Solo quedan " + stock + " unidades de " + nombre, "error");
                return;
            }
            carrito[i].cantidad = carrito[i].cantidad + 1;
            existe = true;
        }
    }

    // Si no existe, agregarlo nuevo
    if(existe == false){
        if(stock < 1){
            mostrarToast("❌ " + nombre + " sin stock", "error");
            return;
        }
        carrito.push({
            id: id,
            nombre: nombre,
            precio: parseFloat(precio),
            imagen: imagen,
            stock: parseInt(stock),
            cantidad: 1
        });
    }

    guardarCarrito(carrito);
    actualizarContadorCarrito();
    mostrarToast("✓ " + nombre + " agregado al carrito");
}



/* --------------------------------------------
   4. ELIMINAR UN PRODUCTO DEL CARRITO

   Recibe el id del producto y lo saca del carrito.

   Logica:
     1. Lee el carrito
     2. Crea un carrito nuevo SIN el producto
     3. Guarda el carrito nuevo
     4. Actualiza el contador
   -------------------------------------------- */
function eliminarProducto(id){

    var carrito = leerCarrito();
    var carritoNuevo = [];

    // Recorrer el carrito y copiar solo los que NO son el producto a eliminar
    for(var i = 0; i < carrito.length; i++){
        if(carrito[i].id != id){
            carritoNuevo.push(carrito[i]);
        }
    }

    guardarCarrito(carritoNuevo);
    actualizarContadorCarrito();
}



/* --------------------------------------------
   5. VACIAR EL CARRITO COMPLETO

   Borra todo el carrito. Pide confirmacion
   antes porque es un cambio grande.
   -------------------------------------------- */
function vaciarCarrito(){

    if(confirm("¿Seguro que querés vaciar todo el carrito?")){
        localStorage.removeItem("carrito");
        actualizarContadorCarrito();
    }
}



/* --------------------------------------------
   6. CONTAR CUANTOS PRODUCTOS HAY EN TOTAL

   Suma las cantidades de todos los productos.

   Ejemplo:
     Si el carrito tiene:
       - 2 unidades de RTX 5080
       - 1 unidad de i9-14900K
     Devuelve: 3
   -------------------------------------------- */
function contarProductos(){

    var carrito = leerCarrito();
    var total = 0;

    for(var i = 0; i < carrito.length; i++){
        total = total + carrito[i].cantidad;
    }

    return total;
}



/* --------------------------------------------
   7. ACTUALIZAR EL NUMERITO DEL MENU

   Busca el elemento con id="contadorCarrito"
   (el numerito al lado del 🛒 Carrito en el
   minimenu) y le pone el total.

   Si la pagina no tiene ese elemento, no hace nada.
   -------------------------------------------- */
function actualizarContadorCarrito(){

    var el = document.getElementById("contadorCarrito");

    if(el != null){
        el.innerHTML = contarProductos();
    }
}



/* --------------------------------------------
   8. EJECUTAR AL CARGAR CUALQUIER PAGINA

   Cuando cualquier pagina termina de cargar,
   se actualiza el contador del menu para que
   muestre la cantidad correcta.
   -------------------------------------------- */
if(document.readyState == "loading"){
    document.addEventListener("DOMContentLoaded", actualizarContadorCarrito);
} else {
    actualizarContadorCarrito();
}

/* ============================================
   9. MOSTRAR TOAST (mensaje amigable)

   Crea un cartelito que aparece arriba a la
   derecha y desaparece solo despues de 2.5 seg
   ============================================ */
function mostrarToast(mensaje, tipo){

    // Si no se pasa tipo, usar "exito" por defecto
    if(tipo == undefined){
        tipo = "exito";
    }

    // Crear el div del toast
    var toast = document.createElement("div");
    toast.className = "toast toast-" + tipo;
    toast.innerHTML = mensaje;

    // Agregarlo al body
    document.body.appendChild(toast);

    // Forzar la animacion de entrada
    setTimeout(function(){
        toast.classList.add("visible");
    }, 10);

    // Sacarlo despues de 2.5 segundos
    setTimeout(function(){
        toast.classList.remove("visible");
        // Esperar a que termine la animacion de salida y borrarlo
        setTimeout(function(){
            toast.remove();
        }, 300);
    }, 2500);
}