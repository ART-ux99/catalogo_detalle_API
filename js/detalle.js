/* =========================================================
   DETALLE (detalle.html)
   SEGUNDA LLAMADA: un solo producto, según el id de la URL
   ========================================================= */


/* ---------- 1. Leer el id de la URL ---------- */
// Si la dirección es detalle.html?id=5, id vale "5"
var parametros = new URLSearchParams(window.location.search);
var id = parametros.get("id");


/* ---------- 2. Rellenar la plantilla con los datos ---------- */
function mostrarProducto(producto) {
    document.title = producto.title + " · Catálogo";   // título de la pestaña

    $("#imagen").attr("src", producto.images[0]);
    $("#imagen").attr("alt", producto.title);
    $("#categoria").text(producto.category);
    $("#titulo").text(producto.title);
    $("#precio").text(producto.price + " $");
    $("#descripcion").text(producto.description);
    $("#valoracion").text("Valoración: " + producto.rating + " / 5");
    $("#stock").text("Stock: " + producto.stock + " unidades");

    // Muchos productos NO traen marca: si no hay dato, ocultamos ese párrafo
    if (producto.brand) {
        $("#marca").text("Marca: " + producto.brand);
    } else {
        $("#marca").hide();
    }

    // Una miniatura por cada imagen del array producto.images
    $("#miniaturas").empty();
    for (var i = 0; i < producto.images.length; i++) {
        $("#miniaturas").append('<img src="' + producto.images[i] + '" alt="Imagen ' + (i + 1) + '">');
    }

    // Al pulsar una miniatura, pasa a ser la imagen grande
    $("#miniaturas img").on("click", function () {
        $("#imagen").attr("src", $(this).attr("src"));
    });
}


/* ---------- 3. Pedir el producto a la API ---------- */
function cargarProducto(id) {
    // Mientras llegan los datos, se ve el icono de carga
    // y la plantilla queda oculta (así no se ven los textos de ejemplo)
    $(".detalle").hide();
    $("#cargando").show();

    fetch("https://dummyjson.com/products/" + id)
        .then(function (respuesta) {
            // Si el id no existe, la API responde con un error 404
            if (!respuesta.ok) {
                throw new Error("Producto no encontrado");
            }
            return respuesta.json();
        })
        .then(function (producto) {
            console.log(producto);           // mirad todos los datos que trae
            mostrarProducto(producto);

            // Ya está todo relleno: quitamos la carga y enseñamos la plantilla
            $("#cargando").hide();
            $(".detalle").fadeIn();
        })
        .catch(function () {                // producto no encontrado o sin conexión
            $("#cargando").hide();
            $("#estado").text("No se ha encontrado este producto.");
        });
}


/* ---------- 4. Arranque ---------- */
if (id === null) {
    // Se ha abierto detalle.html sin ?id=... en la URL
    $("#cargando").hide();
    $(".detalle").hide();
    $("#estado").text("No se ha elegido ningún producto. Vuelve al catálogo.");
} else {
    cargarProducto(id);
}
