console.log("C4: app.js conectado");

const preguntas = document.querySelectorAll("details");

preguntas.forEach((pregunta) => {
  pregunta.addEventListener("toggle", () => {
    if (pregunta.open) {
      preguntas.forEach((otra) => {
        if (otra !== pregunta) {
          otra.open = false;
        }
      });
    }
  });
});
