window.onload = function(){

let input = document.getElementById("texto");
let contador = document.getElementById("contador");

input.addEventListener("input", function(){

    let cantidad = input.value.length;

    contador.textContent = "Caracteres: " + cantidad;

    if(cantidad > 20){
        input.style.borderColor = "red";
    } else {
        input.style.borderColor = "black";
    }

});

}