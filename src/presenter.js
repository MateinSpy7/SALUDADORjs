const nombreInput = document.querySelector("#nombre");
const form = document.querySelector("#saludador-form");
const resultadoDiv = document.querySelector("#resultado-div");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre = nombreInput.value;
  
  let fechaActual = new Date(); //
  let horaActual = fechaActual.getHours(); //
  let saludoTiempo = "";

  if (horaActual < 12) {
    saludoTiempo = "Buenos días";
  } else if (horaActual < 19) {
    saludoTiempo = "Buenas tardes";
  } else {
    saludoTiempo = "Buenas noches";
  }

  resultadoDiv.innerHTML = `<p>${saludoTiempo} ${nombre}</p>`;
});