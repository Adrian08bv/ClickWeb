alert("JavaScript funciona correctamente ✔️");
// Mensaje al cargar la página
alert("JavaScript funciona correctamente ✔️");

// Botón que muestra mensaje
document.getElementById("mensaje").addEventListener("click", function() {
    alert("Gracias por visitar mi página. Pronto nos pondremos en contacto!");
});

// Ocultar/Mostrar servicios
document.getElementById("toggleServicios").addEventListener("click", function() {
    const servicios = document.getElementById("servicios");
    if (servicios.style.display === "none") {
        servicios.style.display = "block";
    } else {
        servicios.style.display = "none";
    }
});

