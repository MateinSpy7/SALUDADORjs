const form = document.querySelector("#saludador-form");
const resultadoDiv = document.querySelector("#resultado-div");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  resultadoDiv.innerHTML = `<p>Hola</p>`;
});