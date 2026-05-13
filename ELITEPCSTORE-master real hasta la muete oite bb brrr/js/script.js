function mostrarConfirmacion(){

var nombre = document.getElementById("nombre").value
var apellido = document.getElementById("apellido").value
var correo = document.getElementById("correo").value
var telefono = document.getElementById("telefono").value

document.getElementById("confirmacion").innerHTML =
"Por favor confirma que los siguientes datos ingresados son correctos"

document.getElementById("datos").innerHTML =
"Nombre: " + nombre + " " + apellido +
"<br>Correo: " + correo +
"<br>Teléfono: " + telefono +
"<br><br><button onclick='confirmarRegistro()'>CONFIRMAR REGISTRO</button>"

}

function confirmarRegistro(){

var nombre = document.getElementById("nombre").value

document.getElementById("confirmacion").innerHTML=""
document.getElementById("datos").innerHTML=""

document.getElementById("mensaje").innerHTML =
"Bienvenido/a a Elite PC Parts " + nombre + "!" +
"<br><br><button type='button' onclick=\"window.location.href='index.html'\">IR AL INICIO</button>";

document.getElementById("nombre").value=""
document.getElementById("apellido").value=""
document.getElementById("dni").value=""
document.getElementById("fecha").value=""
document.getElementById("correo").value=""
document.getElementById("telefono").value=""
document.getElementById("password").value=""
document.getElementById("confirmar").value=""
document.getElementById("direccion").value=""

document.getElementById("departamento").selectedIndex=0
document.getElementById("provincia").selectedIndex=0
document.getElementById("distrito").selectedIndex=0

}

document.getElementById("formRegistro").addEventListener("submit", function(e){

e.preventDefault();

if(!this.checkValidity()){
return;
}

mostrarConfirmacion();

});