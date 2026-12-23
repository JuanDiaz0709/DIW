console.log("C6: app.js conectado");

// Menú hamburguesa (heredado de C3)
const botonMenu = document.querySelector(".btn-hamburguesa");
const menu = document.querySelector("#menu");

function alternarMenu() {
  const abierto = menu.classList.toggle("abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
}

botonMenu.addEventListener("click", alternarMenu);

// Pestañas
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

function cambiarPestana(evento) {
  const id = evento.currentTarget.dataset.tab;

  tabBtns.forEach((btn) => btn.classList.remove("activo"));
  tabPanels.forEach((panel) => panel.classList.remove("activo"));

  evento.currentTarget.classList.add("activo");
  document.getElementById(id).classList.add("activo");
}

tabBtns.forEach((btn) => btn.addEventListener("click", cambiarPestana));

// Carrusel
const imagenes = [
  "https://picsum.photos/id/1015/800/400",
  "https://picsum.photos/id/1025/800/400",
  "https://picsum.photos/id/1043/800/400"
];

let indiceActual = 0;
const imgCarrusel = document.querySelector("#carrusel-img");
const contador = document.querySelector("#carrusel-contador");
const btnAnterior = document.querySelector("#btn-anterior");
const btnSiguiente = document.querySelector("#btn-siguiente");

function mostrarImagen() {
  imgCarrusel.src = imagenes[indiceActual];
  imgCarrusel.alt = "Imagen de galería " + (indiceActual + 1);
  contador.textContent = (indiceActual + 1) + " / " + imagenes.length;
}

function siguiente() {
  indiceActual = (indiceActual + 1) % imagenes.length; // vuelve a la primera al llegar al final
  mostrarImagen();
}

function anterior() {
  indiceActual = (indiceActual - 1 + imagenes.length) % imagenes.length;
  mostrarImagen();
}

btnSiguiente.addEventListener("click", siguiente);
btnAnterior.addEventListener("click", anterior);

mostrarImagen();

// Formulario
const formulario = document.querySelector("#formulario");
const email = document.querySelector("#email");
const errorEmail = document.querySelector("#error-email");
const estadoForm = document.querySelector("#estado-form");

function validarFormulario(evento) {
  evento.preventDefault();
  estadoForm.textContent = "";

  const valorEmail = email.value.trim();

  if (!valorEmail.includes("@")) {
    errorEmail.textContent = "El email debe contener un @.";
    email.focus();
    return;
  }

  errorEmail.textContent = "";
  estadoForm.textContent = "Formulario válido. Envío simulado correctamente.";
}

formulario.addEventListener("submit", validarFormulario);
