document.getElementById("header1").textContent = "adiós";
document.getElementById("header2").style.color = "orange"

const nuevoEncabezado = document.createElement("h2");
nuevoEncabezado.textContent = "haz click para cambiar a marron"
nuevoEncabezado.textContent = "pointer";

nuevoEncabezado.addEventListener("click", ()=>{
    nuevoEncabezado.style.color = "brown";
});

document.getElementById("contenedor").appendChild(nuevoEncabezado);