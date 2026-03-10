window.onload = function(){

let lista = document.getElementById("lista");

for(let i = 1; i <= 5; i++){

    let li = document.createElement("li");
    li.textContent = i;

    if(i == 3){
        li.classList.add("negrita");
    }

    lista.appendChild(li);

}

}