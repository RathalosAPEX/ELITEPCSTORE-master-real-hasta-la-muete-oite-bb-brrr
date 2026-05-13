/* ============================================
   PRODUCTS.JS
   ============================================
   - Define la lista de productos
   - Dibuja el grid de 4 columnas x 2 filas
   - Maneja la paginacion (8 productos por pagina)
   - Sistema de comparacion de hasta 3 productos
   ============================================ */


/* --------------------------------------------
   LISTA DE PRODUCTOS
   Agregá specs para que aparezcan en la tabla comparativa.
   -------------------------------------------- */
var productos = [
    {
        id: "arcb580", nombre: "ASrock Intel Arc B580", precio: 1200, stock: 5,
        imagen: "imagenes/imagenes_productos/Intel Arc B580 Steel Legend 12GB OC(M1).png",
        specs: { "Tipo": "Tarjeta de Video", "VRAM": "12 GB GDDR6", "Bus": "192-bit", "TDP": "190W", "Conectores": "PCIe 4.0 x8", "Resolución máx.": "7680x4320", "Garantía": "3 años" }
    },
    {
        id: "rtx5080", nombre: "ASUS ROG 5080TI", precio: 3070, stock: 8,
        imagen: "imagenes/imagenes_productos/5080 RTX.webp",
        specs: { "Tipo": "Tarjeta de Video", "VRAM": "16 GB GDDR7", "Bus": "256-bit", "TDP": "320W", "Conectores": "PCIe 5.0 x16", "Resolución máx.": "7680x4320", "Garantía": "3 años" }
    },
    {
        id: "x870a", nombre: "ROG Strix X870-A", precio: 1090, stock: 2,
        imagen: "imagenes/imagenes_productos/ROG X870.png",
        specs: { "Tipo": "Placa madre", "Socket": "AM5", "Chipset": "X870", "RAM máx.": "256 GB", "PCIe": "5.0 x16", "USB": "USB 4.0 / USB 3.2", "Garantía": "3 años" }
    },
    {
        id: "gproxtkl", nombre: "Logitech G PRO X TKL", precio: 356, stock: 2,
        imagen: "imagenes/imagenes_productos/LGX G PRO X TKL.webp",
        specs: { "Tipo": "Teclado", "Layout": "TKL (80%)", "Switch": "GX Blue Clicky", "Retroiluminación": "RGB per-key", "Conexión": "USB-C / Inalámbrico", "Polling rate": "1000 Hz", "Garantía": "2 años" }
    },
    {
        id: "aocq27", nombre: "AOC Q27G41ZE", precio: 580, stock: 9,
        imagen: "imagenes/imagenes_productos/AOC GAMING.webp",
        specs: { "Tipo": "Monitor", "Resolución": "2560x1440 (QHD)", "Panel": "IPS", "Hz": "165 Hz", "Tiempo resp.": "1ms GtG", "HDR": "HDR10", "Garantía": "3 años" }
    },
    {
        id: "i914900k", nombre: "Core i9-14900K", precio: 2100, stock: 1,
        imagen: "imagenes/imagenes_productos/CoreI9 CPU.png",
        specs: { "Tipo": "Procesador", "Socket": "LGA1700", "Núcleos": "24 (8P+16E)", "Frecuencia": "3.2 GHz / 6.0 GHz", "TDP": "125W / 253W", "Caché L3": "36 MB", "Garantía": "3 años" }
    },
    {
        id: "ryzen97900x", nombre: "AMD Ryzen 9 7900X", precio: 2000, stock: 11,
        imagen: "imagenes/imagenes_productos/AMD Ryzen 9 7900X.webp",
        specs: { "Tipo": "Procesador", "Socket": "AM5", "Núcleos": "12 (12P)", "Frecuencia": "4.7 GHz / 5.6 GHz", "TDP": "170W", "Caché L3": "64 MB", "Garantía": "3 años" }
    },
    {
        id: "i714900kf", nombre: "Core i7-14900KF", precio: 1800, stock: 7,
        imagen: "imagenes/imagenes_productos/CoreI7 CPU.png",
        specs: { "Tipo": "Procesador", "Socket": "LGA1700", "Núcleos": "20 (8P+12E)", "Frecuencia": "3.2 GHz / 5.8 GHz", "TDP": "125W / 253W", "Caché L3": "33 MB", "Garantía": "3 años" }
    },
    {
        id: "i514600kf", nombre: "Core i5-14600KF", precio: 1650, stock: 2,
        imagen: "imagenes/imagenes_productos/CoreI5 14600 KF.png",
        specs: { "Tipo": "Procesador", "Socket": "LGA1700", "Núcleos": "14 (6P+8E)", "Frecuencia": "3.5 GHz / 5.3 GHz", "TDP": "125W / 181W", "Caché L3": "24 MB", "Garantía": "3 años" }
    },
    {
        id: "i314100f", nombre: "Core i3-14100F", precio: 1400, stock: 10,
        imagen: "imagenes/imagenes_productos/CoreI3 14100F.webp",
        specs: { "Tipo": "Procesador", "Socket": "LGA1700", "Núcleos": "4 (4P)", "Frecuencia": "3.5 GHz / 4.7 GHz", "TDP": "58W / 110W", "Caché L3": "12 MB", "Garantía": "3 años" }
    }
];

/* --------------------------------------------
   ESTADO DE FILTROS
   -------------------------------------------- */
var categoriasSeleccionadas = [];   // vacío = "Todos"
var productosFiltrados = productos.slice(); // copia inicial

/* --------------------------------------------
   CONFIGURACION DE PAGINACION
   -------------------------------------------- */
var productosPorPagina = 8;
var paginaActual = 1;


/* ============================================
   SISTEMA DE COMPARACION
   ============================================ */
var productosAComparar = [];   // Array de IDs seleccionados (máx 3)

/* Agrega o quita un producto del conjunto de comparación */
function toggleComparar(id) {

    var idx = productosAComparar.indexOf(id);

    if (idx !== -1) {
        // Ya estaba → quitarlo
        productosAComparar.splice(idx, 1);
    } else {
        // No estaba → intentar agregarlo
        if (productosAComparar.length >= 3) {
            mostrarToast("⚠️ Máximo 3 productos para comparar.", "error");
            return;
        }
        productosAComparar.push(id);
    }

    actualizarBotonesComparar();
    actualizarBarraComparacion();
}

/* Refresca el estado visual de todos los botones "Comparar" del grid */
function actualizarBotonesComparar() {
    var botones = document.querySelectorAll(".btn-comparar");
    botones.forEach(function(btn) {
        var id = btn.getAttribute("data-id");
        if (productosAComparar.indexOf(id) !== -1) {
            btn.classList.add("seleccionado");
            btn.textContent = "✓ Comparando";
        } else {
            btn.classList.remove("seleccionado");
            btn.textContent = "⇄ Comparar";
        }
    });
}

/* Muestra/oculta la barra inferior y habilita/deshabilita el botón */
function actualizarBarraComparacion() {
    var barra = document.getElementById("barraComparacion");
    var btnAhora = document.getElementById("btnCompararAhora");
    var contador = document.getElementById("contadorComparacion");

    var n = productosAComparar.length;

    if (n === 0) {
        barra.classList.remove("visible");
        return;
    }

    barra.classList.add("visible");
    contador.textContent = n + " producto" + (n !== 1 ? "s" : "") + " seleccionado" + (n !== 1 ? "s" : "");

    if (n >= 2) {
        btnAhora.disabled = false;
        btnAhora.classList.remove("deshabilitado");
    } else {
        btnAhora.disabled = true;
        btnAhora.classList.add("deshabilitado");
    }
}

/* Quita un producto de la comparación (desde la tabla o la barra) */
function quitarDeComparacion(id) {
    var idx = productosAComparar.indexOf(id);
    if (idx !== -1) {
        productosAComparar.splice(idx, 1);
    }
    actualizarBotonesComparar();
    actualizarBarraComparacion();

    // Si el modal está abierto, refrescarlo
    if (document.getElementById("modalComparacion").classList.contains("abierto")) {
        if (productosAComparar.length < 1) {
            cerrarComparacion();
        } else {
            abrirComparacion();
        }
    }
}

/* Limpia toda la selección */
function limpiarComparacion() {
    productosAComparar = [];
    actualizarBotonesComparar();
    actualizarBarraComparacion();
    cerrarComparacion();
}

/* Abre el modal con la tabla comparativa */
function abrirComparacion() {
    var modal = document.getElementById("modalComparacion");
    var cuerpo = document.getElementById("cuerpoComparacion");

    // Obtener objetos de los productos seleccionados
    var seleccionados = productosAComparar.map(function(id) {
        return productos.find(function(p) { return p.id === id; });
    }).filter(Boolean);

    if (seleccionados.length < 2) {
        mostrarToast("⚠️ Seleccioná al menos 2 productos para comparar.", "error");
        return;
    }

    // Reunir todas las specs únicas
    var todasSpecs = [];
    seleccionados.forEach(function(p) {
        if (p.specs) {
            Object.keys(p.specs).forEach(function(key) {
                if (todasSpecs.indexOf(key) === -1) todasSpecs.push(key);
            });
        }
    });

    // Construir HTML de la tabla
    var html = '<table class="tabla-comparacion">';

    // Encabezado con imagen, nombre y botón X
    html += '<thead><tr><th class="th-spec">Especificación</th>';
    seleccionados.forEach(function(p) {
        html += '<th>' +
            '<button class="btn-quitar-comp" onclick="quitarDeComparacion(\'' + p.id + '\')" title="Quitar">✕</button>' +
            '<img src="' + p.imagen + '" alt="' + p.nombre + '" class="comp-img">' +
            '<div class="comp-nombre">' + p.nombre + '</div>' +
            '<div class="comp-precio">S/. ' + p.precio + '</div>' +
            '<button class="btn-agregar btn-comp-carrito" onclick="agregarProducto(\'' + p.id + '\',\'' + p.nombre + '\',' + p.precio + ',\'' + p.imagen + '\',' + p.stock + ')">' +
                '🛒 Agregar al carrito' +
            '</button>' +
        '</th>';
    });
    html += '</tr></thead>';

    // Filas de specs
    html += '<tbody>';
    todasSpecs.forEach(function(spec) {
        // Obtener todos los valores de esta spec
        var valores = seleccionados.map(function(p) {
            return (p.specs && p.specs[spec] !== undefined) ? p.specs[spec] : "—";
        });

        // ¿Todos iguales?
        var todosIguales = valores.every(function(v) { return v === valores[0]; });
        var claseFilaDiferente = todosIguales ? "" : "fila-diferente";

        html += '<tr class="' + claseFilaDiferente + '">';
        html += '<td class="td-spec">' + spec + '</td>';
        valores.forEach(function(v) {
            html += '<td>' + v + '</td>';
        });
        html += '</tr>';
    });
    html += '</tbody></table>';

    cuerpo.innerHTML = html;
    modal.classList.add("abierto");
    document.body.classList.add("modal-abierto");
}

/* Cierra el modal */
function cerrarComparacion() {
    var modal = document.getElementById("modalComparacion");
    modal.classList.remove("abierto");
    document.body.classList.remove("modal-abierto");
}

/* --------------------------------------------
   FILTROS
   -------------------------------------------- */
function aplicarFiltros() {
    var texto     = document.getElementById("inputBusqueda").value.trim().toLowerCase();
    var precioMin = parseFloat(document.getElementById("precioMin").value);
    var precioMax = parseFloat(document.getElementById("precioMax").value);

    productosFiltrados = productos.filter(function(p) {

        // Filtro texto
        var coincideTexto = texto === "" || p.nombre.toLowerCase().includes(texto);

        // Filtro categoría (usa el campo specs.Tipo)
        var coincideCategoria =
            categoriasSeleccionadas.length === 0 ||
            (p.specs && categoriasSeleccionadas.indexOf(p.specs["Tipo"]) !== -1);

        // Filtro precio mín
        var coincideMin = isNaN(precioMin) || p.precio >= precioMin;

        // Filtro precio máx
        var coincideMax = isNaN(precioMax) || p.precio <= precioMax;

        return coincideTexto && coincideCategoria && coincideMin && coincideMax;
    });

    // Mostrar conteo
    var conteo = document.getElementById("resultadoConteo");
    if (productosFiltrados.length === 0) {
        conteo.textContent = "No se encontraron productos con los filtros seleccionados.";
        conteo.classList.add("sin-resultados");
    } else {
        conteo.textContent = productosFiltrados.length + " producto(s) encontrado(s).";
        conteo.classList.remove("sin-resultados");
    }

    paginaActual = 1;
    dibujarProductos();
    dibujarPaginacion();
}

function toggleCategoria(btn) {
    var cat = btn.getAttribute("data-cat");

    if (cat === "Todos") {
        // Limpiar selección múltiple
        categoriasSeleccionadas = [];
        document.querySelectorAll(".btn-cat").forEach(function(b) {
            b.classList.remove("activo");
        });
        btn.classList.add("activo");
    } else {
        // Desactivar "Todos"
        var btnTodos = document.querySelector(".btn-cat[data-cat='Todos']");
        btnTodos.classList.remove("activo");

        // Toggle esta categoría
        var idx = categoriasSeleccionadas.indexOf(cat);
        if (idx !== -1) {
            categoriasSeleccionadas.splice(idx, 1);
            btn.classList.remove("activo");
        } else {
            categoriasSeleccionadas.push(cat);
            btn.classList.add("activo");
        }

        // Si no queda ninguna, volver a "Todos"
        if (categoriasSeleccionadas.length === 0) {
            btnTodos.classList.add("activo");
        }
    }

    aplicarFiltros();
}

function limpiarFiltros() {
    document.getElementById("inputBusqueda").value = "";
    document.getElementById("precioMin").value = "";
    document.getElementById("precioMax").value = "";
    categoriasSeleccionadas = [];

    document.querySelectorAll(".btn-cat").forEach(function(b) {
        b.classList.remove("activo");
    });
    document.querySelector(".btn-cat[data-cat='Todos']").classList.add("activo");

    document.getElementById("resultadoConteo").textContent = "";
    document.getElementById("resultadoConteo").classList.remove("sin-resultados");

    productosFiltrados = productos.slice();
    paginaActual = 1;
    dibujarProductos();
    dibujarPaginacion();
}

/* --------------------------------------------
   DIBUJAR PRODUCTOS DE LA PAGINA ACTUAL
   -------------------------------------------- */
function dibujarProductos() {

    var grid = document.getElementById("gridProductos");
    grid.innerHTML = "";

    var inicio = (paginaActual - 1) * productosPorPagina;
    var fin = inicio + productosPorPagina;

    for (var i = inicio; i < fin && i < productosFiltrados.length; i++) {

        var p = productosFiltrados[i];
        var estaSeleccionado = productosAComparar.indexOf(p.id) !== -1;
        var textoBtn = estaSeleccionado ? "✓ Comparando" : "⇄ Comparar";
        var claseBtn = estaSeleccionado ? "btn-comparar seleccionado" : "btn-comparar";

        var tarjeta =
            "<div class='producto-card'>" +
                "<div class='producto-img'>" +
                    "<img src='" + p.imagen + "' alt='" + p.nombre + "'>" +
                "</div>" +
                "<hr>" +
                "<h3>" + p.nombre + "</h3>" +
                "<p class='precio'>S/. " + p.precio + "</p>" +
                "<button class='" + claseBtn + "' data-id='" + p.id + "' onclick=\"toggleComparar('" + p.id + "')\">" +
                    textoBtn +
                "</button>" +
                "<button class='btn-agregar' onclick=\"agregarProducto('" + p.id + "','" + p.nombre + "'," + p.precio + ",'" + p.imagen + "'," + p.stock + ")\">" +
                    "+ AGREGAR AL CARRITO" +
                "</button>" +
            "</div>";

        grid.innerHTML += tarjeta;
    }
}


/* --------------------------------------------
   DIBUJAR BOTONES DE PAGINACION
   -------------------------------------------- */
function dibujarPaginacion() {

    var cont = document.getElementById("paginacion");
    cont.innerHTML = "";

    var totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);

    if (totalPaginas <= 1) return;

    if (paginaActual > 1) {
        cont.innerHTML += "<button class='btn-pag' onclick='irAPagina(" + (paginaActual - 1) + ")'>‹ Anterior</button>";
    }

    for (var i = 1; i <= totalPaginas; i++) {
        var clase = (i == paginaActual) ? "btn-pag activo" : "btn-pag";
        cont.innerHTML += "<button class='" + clase + "' onclick='irAPagina(" + i + ")'>" + i + "</button>";
    }

    if (paginaActual < totalPaginas) {
        cont.innerHTML += "<button class='btn-pag' onclick='irAPagina(" + (paginaActual + 1) + ")'>Siguiente ›</button>";
    }
}


/* --------------------------------------------
   CAMBIAR DE PAGINA
   -------------------------------------------- */
function irAPagina(numero) {
    paginaActual = numero;
    dibujarProductos();
    dibujarPaginacion();
}


/* --------------------------------------------
   INICIAR AL CARGAR LA PAGINA
   -------------------------------------------- */
dibujarProductos();
dibujarPaginacion();
