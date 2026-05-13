/* ============================================
   ENTRAR.JS — Inicio de sesión
   Valida credenciales guardadas en localStorage
   ============================================ */

var intentosFallidos = 0;
var MAX_INTENTOS = 3;
var BLOQUEO_MS = 5 * 60 * 1000; // 5 minutos

window.onload = function() {

    // Verificar si está bloqueado
    var bloqueoHasta = localStorage.getItem("bloqueoLogin");
    if (bloqueoHasta != null) {
        var ahora = new Date().getTime();
        if (ahora < parseInt(bloqueoHasta)) {
            var restante = Math.ceil((parseInt(bloqueoHasta) - ahora) / 1000 / 60);
            mostrarError("🔒 Demasiados intentos fallidos. Espera " + restante + " minuto(s).");
            document.getElementById("btnEntrar").disabled = true;
            return;
        } else {
            localStorage.removeItem("bloqueoLogin");
        }
    }

    document.getElementById("btnEntrar").addEventListener("click", iniciarSesion);
};

function iniciarSesion() {

    var correo   = document.getElementById("usuario").value.trim();
    var password = document.getElementById("password").value;

    // Campos vacíos
    if (correo == "" || password == "") {
        mostrarError("❌ Completa todos los campos.");
        return;
    }

    // Buscar usuario
    var usuarios = leerUsuarios();
    var usuarioEncontrado = null;

    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].correo === correo && usuarios[i].password === password) {
            usuarioEncontrado = usuarios[i];
            break;
        }
    }

    if (usuarioEncontrado == null) {
        intentosFallidos++;

        if (intentosFallidos >= MAX_INTENTOS) {
            var hasta = new Date().getTime() + BLOQUEO_MS;
            localStorage.setItem("bloqueoLogin", hasta.toString());
            mostrarError("🔒 3 intentos fallidos. Acceso bloqueado por 5 minutos.");
            document.getElementById("btnEntrar").disabled = true;
            return;
        }

        var restantes = MAX_INTENTOS - intentosFallidos;
        mostrarError("❌ Correo o contraseña incorrectos. Intentos restantes: " + restantes);
        return;
    }

    // Login exitoso — guardar sesión
    localStorage.setItem("usuario", JSON.stringify({
        nombre:   usuarioEncontrado.nombre,
        apellido: usuarioEncontrado.apellido,
        correo:   usuarioEncontrado.correo
    }));

    intentosFallidos = 0;
    localStorage.removeItem("bloqueoLogin");

    // Redirigir (si venía del carrito, vuelve al carrito)
    var params = new URLSearchParams(window.location.search);
    var redirect = params.get("redirect");
    if (redirect == "carrito") {
        window.location.href = "carrito.html";
    } else {
        window.location.href = "index.html";
    }
}

function leerUsuarios() {
    var texto = localStorage.getItem("usuarios");
    if (texto == null) return [];
    return JSON.parse(texto);
}

function mostrarError(texto) {
    var el = document.getElementById("errorLogin");
    if (el == null) {
        el = document.createElement("p");
        el.id = "errorLogin";
        el.style.textAlign = "center";
        el.style.fontSize = "14px";
        el.style.marginTop = "10px";
        document.querySelector(".contenidoentrar").appendChild(el);
    }
    el.style.color = "rgb(255, 85, 85)";
    el.innerHTML = texto;
}