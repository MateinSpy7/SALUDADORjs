const nombreInput = document.querySelector("#nombre");
const form = document.querySelector("#saludador-form");
const resultadoDiv = document.querySelector("#resultado-div");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre = nombreInput.value;
  resultadoDiv.innerHTML = `<p>Hola ${nombre}</p>`;
});