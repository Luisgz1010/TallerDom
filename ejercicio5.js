let boton = document.getElementById("clonar");
let contenedor = document.getElementById("contenedor");

boton.addEventListener("click", function(){

let tarjeta = document.querySelector(".tarjeta");

let clon = tarjeta.cloneNode(true);

contenedor.appendChild(clon);

});