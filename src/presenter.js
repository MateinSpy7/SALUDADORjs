const nombreInput = document.querySelector("#nombre");
const generoInput = document.querySelector("#genero");
const edadInput = document.querySelector("#edad");
const idiomaInput = document.querySelector("#idioma");
const form = document.querySelector("#saludador-form");
const resultadoDiv = document.querySelector("#resultado-div");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre = nombreInput.value;
  const genero = generoInput.value;
  const edad = parseInt(edadInput.value);
  const idioma = idiomaInput.value;
  
  if(edad <0){
    resultado.resultadoDiv.innerHTML = `<p>La edad no puede ser negativa</p>`;
    return ;
  }
  let nombreFinal= nombre.trim()==""
  ?(idioma==="es"?"visitante":"visitor")
  :nombre;
  let fechaActual = new Date(); 
  let horaActual = fechaActual.getHours(); 
  let saludoTiempo = "";
  let titulo = "";

  if (idioma === "es") {
    if (horaActual < 12) { saludoTiempo = "Buenos días"; } 
    else if (horaActual < 19) { saludoTiempo = "Buenas tardes"; } 
    else { saludoTiempo = "Buenas noches"; }
  } else if (idioma === "en") {
    if (horaActual < 12) { saludoTiempo = "Good morning"; } 
    else if (horaActual < 19) { saludoTiempo = "Good afternoon"; } 
    else { saludoTiempo = "Good evening"; }
  }

  if (edad > 30) {
    if (genero === "M") { titulo = idioma === "es" ? "Sr. " : "Mr. "; } 
    else if (genero === "F") { titulo = idioma === "es" ? "Sra. " : "Mrs. "; }
  }

  resultadoDiv.innerHTML = `<p>${saludoTiempo} ${titulo}${nombreFinal}</p>`;
});