
 // 1.1 
const boton = document.querySelector("#btnToClick");
boton.addEventListener("click", (evento) => {
    console.log(evento);
});

// 1.2 
const inputFocus = document.querySelector(".focus");
inputFocus.addEventListener("focus", (evento) => {
    console.log(evento.target.value);
});

// 1.3 
const inputValue = document.querySelector(".value");
inputValue.addEventListener("input", (evento) => {
    console.log(evento.target.value);
});
