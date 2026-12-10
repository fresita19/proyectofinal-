// FORMULARIO DE CONTACTO

const formulario = document.getElementById("formulario-contacto");
const respuesta = document.getElementById("respuesta-formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    respuesta.textContent = "¡Gracias por contactarnos! Tu mensaje ha sido recibido.";

    formulario.reset();
});
