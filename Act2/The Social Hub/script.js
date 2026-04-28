/* =========================================================================
   EJERCICIOS DOM - THE SOCIAL HUB
   ========================================================================= */

const btnEditarPerfil = document.getElementById("btn-editar-perfil");
const nombreUsuario = document.getElementById("nombre-usuario");
const postTexto = document.getElementById("post-texto");
const charCount = document.getElementById("char-count");
const btnSeguir = document.getElementById("btn-seguir");
const countSeguidores = document.getElementById("count-seguidores");
const btnPublicar = document.getElementById("btn-publicar");
const listaPosts = document.getElementById("lista-posts");
const notificaciones = document.getElementById("notificaciones");
const numNotificaciones = document.getElementById("num-notificaciones");

// 1. EDITAR PERFIL
// Al hacer click en 'btn-editar-perfil', usa un prompt para preguntar el nuevo nombre.
// Actualiza el texto de 'nombre-usuario' con el resultado.
btnEditarPerfil.addEventListener("click", () => {
  const nuevoNombre = prompt("Introduce el nuevo nombre:", nombreUsuario.textContent);

  if (nuevoNombre && nuevoNombre.trim()) {
    nombreUsuario.textContent = nuevoNombre.trim();
  }
});

// 2. CONTADOR DE CARACTERES
// Mientras el usuario escribe en 'post-texto', actualiza el span 'char-count'.
// El formato debe ser "X / 150".
postTexto.addEventListener("input", () => {
  const longitud = postTexto.value.length;
  charCount.textContent = `${longitud} / 150`;
});

// 3. BOTON SEGUIR/DEJAR DE SEGUIR
// Al pulsar 'btn-seguir', alterna estado y contador de seguidores.
btnSeguir.addEventListener("click", () => {
  const seguidoresActuales = Number(countSeguidores.textContent);
  const estaSiguiendo = btnSeguir.textContent.trim() === "Siguiendo";

  if (estaSiguiendo) {
    btnSeguir.textContent = "Seguir";
    btnSeguir.classList.remove("siguiendo");
    btnSeguir.classList.add("no-siguiendo");
    countSeguidores.textContent = String(seguidoresActuales - 1);
    return;
  }

  btnSeguir.textContent = "Siguiendo";
  btnSeguir.classList.remove("no-siguiendo");
  btnSeguir.classList.add("siguiendo");
  countSeguidores.textContent = String(seguidoresActuales + 1);
});

function actualizarContadorCaracteres() {
  charCount.textContent = `${postTexto.value.length} / 150`;
}

function crearPost(contenido) {
  const nuevoPost = document.createElement("article");
  nuevoPost.className = "post";
  nuevoPost.innerHTML = `
    <div class="post-header"><strong>@calamardo_dev</strong> hace un momento</div>
    <div class="post-content"></div>
    <div class="post-actions">
      <button class="btn-like">❤ <span class="likes-count">0</span></button>
      <button class="btn-borrar">Eliminar</button>
    </div>
  `;

  nuevoPost.querySelector(".post-content").textContent = contenido;
  return nuevoPost;
}

// 4. PUBLICAR UN POST (CREACION DE NODOS)
// Al hacer click en 'btn-publicar', crea el post y lo inserta al principio.
btnPublicar.addEventListener("click", () => {
  const contenido = postTexto.value.trim();

  if (!contenido) {
    return;
  }

  const nuevoPost = crearPost(contenido);
  listaPosts.prepend(nuevoPost);
  postTexto.value = "";
  actualizarContadorCaracteres();
});

// 5. SISTEMA DE LIKES (DELEGACION DE EVENTOS)
// Crea una funcion para que al pulsar cualquier boton 'btn-like':
// - Se anada/quite la clase 'liked'.
// - Se sume o reste 1 al numero que hay en el span de dentro.
function gestionarLike(botonLike) {
  const likesCount = botonLike.querySelector(".likes-count");
  const likesActuales = Number(likesCount.textContent);
  const tieneLike = botonLike.classList.toggle("liked");

  likesCount.textContent = String(tieneLike ? likesActuales + 1 : likesActuales - 1);
}

// 6. ELIMINAR NOTIFICACIONES
// Al hacer click en el icono de notificaciones ('notificaciones'),
// pon el numero de 'num-notificaciones' a 0 y oculta el span.
notificaciones.addEventListener("click", () => {
  numNotificaciones.textContent = "0";
  numNotificaciones.style.display = "none";
});

// 7. BORRAR POSTS
// Gestiona likes y borrado con delegacion para incluir posts dinamicos.
listaPosts.addEventListener("click", (event) => {
  const botonLike = event.target.closest(".btn-like");

  if (botonLike) {
    gestionarLike(botonLike);
    return;
  }

  const botonBorrar = event.target.closest(".btn-borrar");

  if (botonBorrar) {
    const post = botonBorrar.closest(".post");

    if (post) {
      post.remove();
    }
  }
});

actualizarContadorCaracteres();
