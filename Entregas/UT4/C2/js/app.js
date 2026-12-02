console.log("C2: app.js conectado");

const boton = document.querySelector("#btn-accion");
const caja = document.querySelector("#caja");
const mensaje = document.querySelector("#mensaje");
const zonaHover = document.querySelector("#zona-hover");

// Requisito 5: funciones con nombre, no anónimas dentro del addEventListener
function manejarClic() {
  console.log("Clic en el botón");
  caja.classList.toggle("destacado");
  mensaje.textContent = "Has pulsado el botón: la caja ha cambiado.";
}

function manejarMouseOver() {
  console.log("mouseover: el puntero ha entrado en la zona");
  zonaHover.classList.add("resaltado");
}

function manejarMouseLeave() {
  zonaHover.classList.remove("resaltado");
}

boton.addEventListener("click", manejarClic);
zonaHover.addEventListener("mouseover", manejarMouseOver);
zonaHover.addEventListener("mouseleave", manejarMouseLeave);
