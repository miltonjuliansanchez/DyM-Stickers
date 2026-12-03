// SELECCIONAMOS LOS ELEMENTOS DEL HTML

const listaProductos = document.getElementById("lista-productos");
const contadorCarrito = document.getElementById("contador-carrito");
const carritoContenido = document.getElementById("carrito-contenido");
const totalCarrito = document.getElementById("total-carrito");

// ARRAY PARA GUARDAR LOS PRODUCTOS DEL CARRITO

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// FUNCION PARA GUARDAR EL CARRITO EN LOCALSTORAGE

function guardarCarrito() {

    localStorage.setItem("carrito", JSON.stringify(carrito));

}

// ARRAY DE PRODUCTOS DE DYM STICKERS

let productos = [];

// CARGAMOS LOS PRODUCTOS DESDE EL ARCHIVO JSON

fetch("https://6b109688c997849d0c51e02d.mockapi.io/dym-stickers/productos")
    .then(response => response.json())
    .then(data => {

        productos = data;

        mostrarProductos();

        console.log("Productos cargados correctamente:", productos);

    })
    .catch(error => {

        console.log("Error al cargar los productos:", error);

    });

// FUNCION PARA MOSTRAR LOS PRODUCTOS

function mostrarProductos() {

    listaProductos.innerHTML = "";

    productos.forEach(producto => {

        const tarjeta = document.createElement("div");

        tarjeta.classList.add("producto");

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="producto-info">
                <h3>${producto.nombre}</h3>
                <p>Precio: $${producto.precio}</p>
                <p>${producto.descripcion}</p>

                <button class="agregar-carrito" data-id="${producto.nombre}" type="button">
                    Agregar al carrito
                </button>
            </div>
        `;

        listaProductos.appendChild(tarjeta);

    });

}

// VEMOS SI JAVASCRIPT ESTA CONECTADO

console.log("JavaScript conectado correctamente");

// MOSTRAMOS LOS PRODUCTOS EN LA CONSOLA

console.log(productos);

// FUNCION PARA AGREGAR PRODUCTOS AL CARRITO

// FUNCION PARA AGREGAR PRODUCTOS AL CARRITO

function agregarAlCarrito(idProducto) {

    const productoEncontrado = productos.find(
        producto => producto.nombre === idProducto
    );

    if (!productoEncontrado) {
        console.log("No se encontró el producto:", idProducto);
        return;
    }

    const productoEnCarrito = carrito.find(
        producto => producto.nombre === idProducto
    );

    if (productoEnCarrito) {

        productoEnCarrito.cantidad++;

    } else {

        carrito.push({
            ...productoEncontrado,
            cantidad: 1
        });

    }

    mostrarCarrito();
}

// DETECTAMOS LOS CLICS EN LOS BOTONES DE AGREGAR AL CARRITO

listaProductos.addEventListener("click", (event) => {

    if (event.target.classList.contains("agregar-carrito")) {

        const idProducto = event.target.dataset.id;

        agregarAlCarrito(idProducto);

    }

});

// FUNCION PARA MOSTRAR EL CARRITO

function mostrarCarrito() {

    // Limpiamos el contenido anterior
    carritoContenido.innerHTML = "";

    // Variable para calcular el total
    let total = 0;

    // Recorremos los productos del carrito
carrito.forEach(producto => {

    const item = document.createElement("div");

    item.innerHTML = `
        <h3>${producto.nombre}</h3>
        <p>Precio: $${producto.precio}</p>
        <p>Cantidad: ${producto.cantidad}</p>
        <p>Subtotal: $${producto.precio * producto.cantidad}</p>

        <button class="eliminar-producto" data-id="${producto.nombre}" type="button">
            Eliminar
        </button>
    `;

    carritoContenido.appendChild(item);

    total += producto.precio * producto.cantidad;

});

// SELECCIONAMOS LOS BOTONES PARA ELIMINAR
const botonesEliminar = carritoContenido.querySelectorAll(".eliminar-producto");

// RECORREMOS LOS BOTONES
botonesEliminar.forEach(boton => {

    boton.addEventListener("click", () => {

        const idProducto = boton.dataset.id;

        eliminarDelCarrito(idProducto);

    });

});

    // Actualizamos el contador y el total
    contadorCarrito.textContent = carrito.reduce(
        (acumulador, producto) => acumulador + producto.cantidad,
        0
    );

    totalCarrito.textContent = total.toLocaleString("es-AR");

    guardarCarrito();
}

// FUNCION PARA ELIMINAR PRODUCTOS DEL CARRITO

function eliminarDelCarrito(idProducto) {   // MANTENGO idProducto Porque antes era con ID

    carrito = carrito.filter(
        producto => producto.nombre !== idProducto
    );

    mostrarCarrito();

}

// MOSTRAMOS EL CARRITO AL CARGAR LA PAGINA

mostrarCarrito();