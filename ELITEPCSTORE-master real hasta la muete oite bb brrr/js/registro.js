/* ============================================
   SCRIPT.JS — Registro de usuario
   Guarda usuarios en localStorage
   ============================================ */

document.getElementById("formRegistro").addEventListener("submit", function(e) {
    e.preventDefault();
    if (!validarFormulario()) return;
    registrarUsuario();
});

function validarFormulario() {

    var nombre    = document.getElementById("nombre").value.trim();
    var apellido  = document.getElementById("apellido").value.trim();
    var dni       = document.getElementById("dni").value.trim();
    var correo    = document.getElementById("correo").value.trim();
    var telefono  = document.getElementById("telefono").value.trim();
    var password  = document.getElementById("password").value;
    var confirmar = document.getElementById("confirmar").value;

    if (nombre == "" || apellido == "" || dni == "" || correo == "" || telefono == "" || password == "") {
        mostrarMensaje("❌ Todos los campos son obligatorios.", "error");
        return false;
    }

    var regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo)) {
        mostrarMensaje("❌ El correo electrónico no tiene un formato válido.", "error");
        return false;
    }

    var regexDni = /^\d{8}$/;
    if (!regexDni.test(dni)) {
        mostrarMensaje("❌ El DNI debe tener exactamente 8 números.", "error");
        return false;
    }

    var regexTel = /^\d+$/;
    if (!regexTel.test(telefono)) {
        mostrarMensaje("❌ El teléfono solo debe contener números.", "error");
        return false;
    }

    if (password.length < 6 || password.length > 12) {
        mostrarMensaje("❌ La contraseña debe tener entre 6 y 12 caracteres.", "error");
        return false;
    }
    if (/\s/.test(password)) {
        mostrarMensaje("❌ La contraseña no debe contener espacios.", "error");
        return false;
    }
    if (!/[a-zA-Z]/.test(password)) {
        mostrarMensaje("❌ La contraseña debe contener al menos una letra.", "error");
        return false;
    }
    if (!/[0-9]/.test(password)) {
        mostrarMensaje("❌ La contraseña debe contener al menos un número.", "error");
        return false;
    }

    if (password !== confirmar) {
        mostrarMensaje("❌ Las contraseñas no coinciden.", "error");
        return false;
    }

    var usuarios = leerUsuarios();
    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].correo === correo) {
            mostrarMensaje("❌ Este correo ya está registrado.", "error");
            return false;
        }
    }

    return true;
}

function registrarUsuario() {

    var usuario = {
        nombre:       document.getElementById("nombre").value.trim(),
        apellido:     document.getElementById("apellido").value.trim(),
        dni:          document.getElementById("dni").value.trim(),
        fecha:        document.getElementById("fecha").value,
        correo:       document.getElementById("correo").value.trim(),
        telefono:     document.getElementById("telefono").value.trim(),
        password:     document.getElementById("password").value,
        departamento: document.getElementById("departamento").value,
        provincia:    document.getElementById("provincia").value,
        distrito:     document.getElementById("distrito").value,
        direccion:    document.getElementById("direccion").value.trim()
    };

    var usuarios = leerUsuarios();
    usuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    document.getElementById("formRegistro").reset();

    mostrarMensaje("✅ ¡Cuenta creada exitosamente, " + usuario.nombre + "! Redirigiendo...", "exito");

    setTimeout(function() {
        window.location.href = "entrar.html";
    }, 2000);
}

function leerUsuarios() {
    var texto = localStorage.getItem("usuarios");
    if (texto == null) return [];
    return JSON.parse(texto);
}

function mostrarMensaje(texto, tipo) {
    var el = document.getElementById("mensaje");
    el.innerHTML = texto;
    el.style.color = (tipo === "exito") ? "rgb(0, 255, 136)" : "rgb(255, 85, 85)";
}