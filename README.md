# DyM Stickers

Sitio web desarrollado para **DyM Stickers**, un emprendimiento dedicado a la creación de stickers personalizados, tarjetería y papelería para emprendimientos, regalos, eventos y proyectos creativos.

Este proyecto fue realizado como parte de la **entrega final del curso Front End JS de Talento Tech**.

## 📌 Descripción del proyecto

La página web tiene como objetivo presentar los productos y servicios de DyM Stickers de una manera visual, clara y atractiva.

El sitio permite conocer el emprendimiento, visualizar sus productos, consultar precios y realizar compras mediante un carrito de compras.

Para la gestión de los productos se utiliza una API REST externa creada con MockAPI, consumida desde JavaScript mediante Fetch API.

## ✨ Secciones del sitio

* **Inicio:** presentación del emprendimiento y acceso al catálogo.
* **Productos:** muestra las diferentes opciones de stickers y papelería.
* **Presentación:** información sobre DyM Stickers y la propuesta del emprendimiento.
* **Reseñas:** opiniones y experiencias de clientes.
* **Contacto:** información del emprendimiento y formulario para realizar consultas.
* **Footer:** navegación rápida por las diferentes secciones del sitio.

## 🛍️ Productos y carrito de compras

El sitio cuenta con un catálogo de productos que se obtiene desde una API REST externa mediante Fetch API.

Actualmente se presentan las siguientes categorías:

* Stickers personalizados.
* Tarjetería en general.
* Stickers holográficos.
* Stickers para regalos.

El carrito de compras permite:

* Agregar productos.
* Visualizar los productos seleccionados.
* Eliminar productos del carrito.
* Modificar las cantidades mediante la lógica del carrito.
* Calcular subtotales y total de la compra.

Los datos del carrito se almacenan en LocalStorage para conservar la información al recargar la página.

## 🔌 API REST y MockAPI

Para gestionar los productos se utiliza **MockAPI**, un servicio que permite crear y consumir APIs REST simuladas.

La comunicación entre el Frontend y la API se realiza mediante la función `fetch()` de JavaScript.

Se utilizan peticiones HTTP para obtener los productos y trabajar con la información recibida en formato JSON.

## 📨 Formulario de contacto

El formulario permite ingresar:

* Nombre.
* Correo electrónico.
* Mensaje.

Para gestionar el envío de los formularios se utiliza **Formspree**, evitando la necesidad de desarrollar un servidor propio para recibir las consultas.

## 🎨 Diseño

El diseño utiliza una estética moderna y orientada al mensaje que busca transmitir DyM Stickers.

Se utiliza principalmente:

* Rosa.
* Blanco.
* Tonos claros.
* Tonos oscuros para contraste.

También se incorporan efectos `hover`, bordes redondeados, sombras y transiciones para mejorar la experiencia visual.

## 📱 Diseño adaptativo

El sitio está adaptado para diferentes tamaños de pantalla mediante **Media Queries**.

Se contemplan diferentes distribuciones para:

* Computadoras.
* Tablets.
* Celulares.

La navegación, las tarjetas de productos, las reseñas, el formulario y las diferentes secciones se reorganizan según el tamaño de la pantalla.

## 💻 Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript
* Flexbox
* CSS Grid
* Media Queries
* Fetch API
* API REST
* MockAPI
* JSON
* LocalStorage
* Google Fonts
* Formspree

## 📂 Estructura del proyecto

```text
DyM-Stickers/
│
├── index.html
├── styles.css
├── script.js
├── README.md
│
└── img/
    ├── logo.png
    ├── stickersprincipal.jpeg
    ├── stickerspersonal.jpeg
    ├── tarjetas.jpeg
    ├── holograficos.jpeg
    ├── regalo.jpeg
    └── trabajos.jpeg
```

## ⚙️ Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/miltonjuliansanchez/DyM-Stickers.git

2. Ingresar a la carpeta del proyecto:

```bash
cd DyM-Stickers
```

3. Abrir el archivo `index.html` en el navegador.

También se puede utilizar la extensión **Live Server** de Visual Studio Code para ejecutar el proyecto durante el desarrollo.

No es necesario instalar un Backend propio, ya que los productos se obtienen desde MockAPI.

## 🚀 Visualización

El proyecto se encuentra preparado para su publicación mediante **GitHub Pages** o Netlify.

**Demo:** [Ver DyM Stickers](https://miltonjuliansanchez.github.io/DyM-Stickers/)

**Repositorio:** [Ver código en GitHub](https://github.com/miltonjuliansanchez/DyM-Stickers)

## 📚 Proyecto académico

* Curso: Front End JS
* Institución: Talento Tech
* Proyecto: DyM Stickers
* Año: 2026

## 👤 Autor

**DyM Stickers**

Proyecto desarrollado como práctica y entrega final del curso Front End JS de Talento Tech.
