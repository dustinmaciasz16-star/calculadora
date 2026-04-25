const PANTALLA = document.getElementById("screen");
const BOTONES = document.querySelectorAll("button");
const HISTORIALES = document.getElementById("historyBox"); 
const LISTA_HISTORIALES = document.getElementById("historyList"); 

let encendido = false;

let num1 = null;
let operacion = null;
let num2 = false;

BOTONES.forEach(button =>{
    button.addEventListener("click", () => {

        
        if(button.classList.contains("on")) {
            encender();
            return;
        }
        
        if(button.classList.contains("off")) {
            apagar();
            return;
        }

        if(!encendido)return;

        if(button.classList.contains("history-btn")) {
            historial();
            return;
        }

        if(
            !button.classList.contains("operator") &&
            !button.classList.contains("control") &&
            !button.classList.contains("equal") &&
            !button.classList.contains("history-btn")
        ){
            escribir(button.textContent);
            return;
        }

        if(button.classList.contains("clear")){
            reiniciar();
            return;
        }

        if(button.classList.contains("operator")){
            operaciones(button.textContent);
            return;
        }

        if(button.classList.contains("equal")){
            calcular();
            return;
        }

    });
});

function encender(){
    encendido =  true;

    PANTALLA.value = "DustinDev";
    PANTALLA.classList.add("on-screen");
}

function apagar(){
    encendido = false

    PANTALLA.value = "OFF";
    PANTALLA.classList.remove("on-screen");

    LISTA_HISTORIALES.innerHTML = "";

    HISTORIALES.classList.add("hidden");
}

function historial(){
    HISTORIALES.classList.toggle("hidden")
}

function escribir(valor){
    if(num2){
        PANTALLA.value = valor;
        num2 = false;
        return;
    }

    if(PANTALLA.value === "DustinDev"){
        PANTALLA.value = valor;
        return;
    }

    if(valor === "." && PANTALLA.value.includes(".")){
        console.log("no se repite el punto");
        return;
    }

    PANTALLA.value += valor;
}

function operaciones(op){
    num1 = parseFloat(PANTALLA.value);
    operacion = op;
    num2 = true;
}

function reiniciar(){
    PANTALLA.value = "";
    PANTALLA.value = "DustinDev";
}

function calcular(){
    if(num1 === null && operacion === null)return;

    let nume2 = parseFloat(PANTALLA.value);
    let resultado;

    switch(operacion){
        case "+":
            resultado = num1 + nume2;
            break;
        case "-":
            resultado = num1 - nume2;
            break;
        case "*":
            resultado = num1 * nume2;
            break;
        case "/":
            if(nume2 === 0){
                PANTALLA.value= "Error, el valor no puede ser 0";
                return;
            }
            resultado = num1 / nume2;
            break;
    }

    PANTALLA.value = resultado;

    LISTA_HISTORIALES.innerHTML += "<li>" + num1 + " " + operacion + " " + nume2 + " = " + resultado + "</li>"

    num1 = resultado;
    operacion = null;
    num2 = false;
}