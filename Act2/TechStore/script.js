/* =========================================================================
   EJERCICIOS DOM - TECHSTORE
   Completa el codigo debajo de cada enunciado.
========================================================================= */

let contadorCarrito = 0;

const contadorCarritoElemento = document.getElementById("contador-carrito");
const botonesComprar = document.querySelectorAll(".btn-comprar");
const btnTema = document.getElementById("btn-tema");
const formularioNewsletter = document.getElementById("form-newsletter");
const emailInput = document.getElementById("email-input");
const mensajeSuscripcion = document.getElementById("mensaje-suscripcion");
const contenedorMensajes = document.getElementById("contenedor-mensajes");
const botonesEliminar = document.querySelectorAll(".btn-eliminar");
const imagenesProducto = document.querySelectorAll(".producto-img");
const tarjetasProducto = document.querySelectorAll(".tarjeta-producto");

function mostrarAlertaCarrito() {
  const alerta = document.createElement("div");
  alerta.className = "alerta-exito";
  alerta.textContent = "Producto anadido correctamente";
  contenedorMensajes.append(alerta);

  setTimeout(() => {
    alerta.remove();
  }, 3000);
}

// EJERCICIO 1: Actualizar el contador del carrito.
botonesComprar.forEach((boton) => {
  boton.addEventListener("click", () => {
    contadorCarrito += 1;
    contadorCarritoElemento.textContent = String(contadorCarrito);
    mostrarAlertaCarrito();
  });
});

// -------------------------------------------------------------------------
// EJERCICIO 2: Modo Oscuro (Manipulacion de Clases).
btnTema.addEventListener("click", () => {
  const modoOscuroActivo = document.body.classList.toggle("modo-oscuro");
  btnTema.textContent = modoOscuroActivo ? "Modo Claro" : "Modo Oscuro";
});

// -------------------------------------------------------------------------
// EJERCICIO 3: Formulario y Eventos por defecto (Prevenir recarga).
formularioNewsletter.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  mensajeSuscripcion.textContent = email
    ? `Gracias por suscribirte, ${email}!`
    : "";
  emailInput.value = "";
});

function asegurarImagenAlternativa() {
  const rutas = Array.from(imagenesProducto, (imagen) => imagen.getAttribute("src"));

  imagenesProducto.forEach((imagen, index) => {
    if (!imagen.dataset.imgAlt) {
      const alternativa = rutas[(index + 1) % rutas.length];
      imagen.dataset.imgAlt = alternativa;
    }
  });
}

function alternarTextoDetalle(imagen) {
  const tarjeta = imagen.closest(".tarjeta-producto");
  let etiqueta = tarjeta.querySelector(".texto-detalle");

  if (imagen.classList.contains("img-enfocada")) {
    if (!etiqueta) {
      etiqueta = document.createElement("div");
      etiqueta.className = "texto-detalle";
      etiqueta.textContent = "Vista detalle";
      etiqueta.style.position = "absolute";
      etiqueta.style.top = "12px";
      etiqueta.style.left = "12px";
      etiqueta.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
      etiqueta.style.color = "#fff";
      etiqueta.style.padding = "6px 10px";
      etiqueta.style.borderRadius = "4px";
      etiqueta.style.fontSize = "0.85rem";
      etiqueta.style.pointerEvents = "none";
      tarjeta.append(etiqueta);
    }
    return;
  }

  if (etiqueta) {
    etiqueta.remove();
  }
}

// -------------------------------------------------------------------------
// EJERCICIO 6: El Intercambiador de Vistas (Toggle de Atributos).
asegurarImagenAlternativa();

imagenesProducto.forEach((imagen) => {
  imagen.addEventListener("click", () => {
    const srcActual = imagen.getAttribute("src");
    const srcAlternativa = imagen.dataset.imgAlt;

    imagen.setAttribute("src", srcAlternativa);
    imagen.dataset.imgAlt = srcActual;
    imagen.classList.toggle("img-enfocada");
    alternarTextoDetalle(imagen);
  });
});

// -------------------------------------------------------------------------
// EJERCICIO 5: Navegacion por el DOM y eliminacion de elementos.
botonesEliminar.forEach((boton) => {
  boton.addEventListener("click", () => {
    const articulo = boton.parentElement;

    if (articulo) {
      articulo.remove();
    }
  });
});

// -------------------------------------------------------------------------
// EJERCICIO EXTRA (Reto): Destacar producto.
tarjetasProducto.forEach((tarjeta) => {
  tarjeta.style.position = "relative";

  tarjeta.addEventListener("mouseenter", () => {
    tarjeta.classList.add("destacado");
  });

  tarjeta.addEventListener("mouseleave", () => {
    tarjeta.classList.remove("destacado");
  });
});

// -------------------------------------------------------------------------
// EJERCICIO 7: Efecto Zoom (MouseEnter y MouseLeave).
imagenesProducto.forEach((imagen) => {
  imagen.addEventListener("mouseenter", (event) => {
    event.target.classList.add("img-agrandada");
  });

  imagen.addEventListener("mouseleave", (event) => {
    event.target.classList.remove("img-agrandada");
  });
});
