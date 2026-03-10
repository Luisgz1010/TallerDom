let img = document.getElementById("imagen");

img.addEventListener("mouseover", function(){
    img.style.transform = "scale(1.2)";
});

img.addEventListener("mouseout", function(){
    img.style.transform = "scale(1)";
});