console.log("app.js conectado");

const header = document.querySelector("header");
console.log("Header:", header);

const tarjetas = document.querySelectorAll(".tarjeta");
console.log("Tarjetas encontradas:", tarjetas.length);

const titulo = document.querySelector("h1");

function cambiarTexto() {
  titulo.textContent = "Texto cambiado desde JavaScript";
}

function destacar() {
  header.classList.add("destacado");
}

function alternar() {
  header.classList.toggle("destacado");
}

document.getElementById("btn-texto").addEventListener("click", cambiarTexto);
document.getElementById("btn-destacar").addEventListener("click", destacar);
document.getElementById("btn-alternar").addEventListener("click", alternar);