const nombreInput = document.querySelector("#nombre");
const generoInput = document.querySelector("#genero");
const edadInput = document.querySelector("#edad");
const form = document.querySelector("#saludador-form");
const resultadoDiv = document.querySelector("#resultado-div");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre = nombreInput.value;
  const genero = generoInput.value;
  const edad = parseInt(edadInput.value);
  
  let fechaActual = new Date(); //[cite: 1]
  let horaActual = fechaActual.getHours(); //[cite: 1]
  let saludoTiempo = "";
  let titulo = "";

  if (horaActual < 12) { saludoTiempo = "Buenos días"; } 
  else if (horaActual < 19) { saludoTiempo = "Buenas tardes"; } 
  else { saludoTiempo = "Buenas noches"; }

  if (edad > 30) {
    if (genero === "M") { titulo = "Sr. "; } 
    else if (genero === "F") { titulo = "Sra. "; }
  }

  resultadoDiv.innerHTML = `<p>${saludoTiempo} ${titulo}${nombre}</p>`;
});