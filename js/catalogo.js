/* =========================================================
   CATÁLOGO (index.html)
   PRIMERA LLAMADA: un listado de productos
   ========================================================= */


/* ---------- 1. Pintar una tarjeta por producto ---------- */
// Recibe el array de productos y crea una tarjeta (un enlace) por cada uno.
// El enlace lleva el id del producto en la URL: detalle.html?id=5
function mostrarProductos(productos) {
    $("#catalogo").empty();

    for (var i = 0; i < productos.length; i++) {
        var producto = productos[i];

        // loading="lazy": cada foto se descarga cuando va a aparecer en pantalla
        var tarjeta =
            '<a class="tarjeta" href="detalle.html?id=' + producto.id + '">' +
                '<img src="' + producto.thumbnail + '" alt="' + producto.title + '" loading="lazy">' +
                '<h2>' + producto.title + '</h2>' +
                '<p class="tarjeta__precio">' + producto.price + ' $</p>' +
            '</a>';

        $("#catalogo").append(tarjeta);
    }
}


/* ---------- 2. Pedir el listado a la API ---------- */
// Está en una función porque el filtro por categoría la usa con otra URL
function cargarCatalogo(url) {
    // Vaciamos el catálogo y enseñamos el icono de carga
    $("#catalogo").empty();
    $("#estado").text("");
    $("#cargando").show();

    fetch(url)
        .then(function (respuesta) {
            return respuesta.json();
        })
        .then(function (datos) {
            console.log(datos);              // mirad: los productos están en datos.products
            mostrarProductos(datos.products);
            $("#cargando").hide();          // ya han llegado: fuera el icono
        })
        .catch(function () {                // si la petición falla
            $("#cargando").hide();
            $("#estado").text("No se ha podido cargar el catálogo. Revisa tu conexión.");
        });
}

// Todos los productos. Con limit=0, DummyJSON devuelve el catálogo completo
// (sin limit solo devuelve los 30 primeros)
var URL_TODOS = "https://dummyjson.com/products?limit=0";

// Al abrir la página: todo el catálogo
cargarCatalogo(URL_TODOS);


/* ---------- 3. Filtrar por categoría ---------- */
// Cada categoría tiene su propia URL: https://dummyjson.com/products/category/NOMBRE
$("#categoria").on("change", function () {
    var categoria = $(this).val();

    if (categoria === "") {
        cargarCatalogo(URL_TODOS);
    } else {
        cargarCatalogo("https://dummyjson.com/products/category/" + categoria);
    }
});
