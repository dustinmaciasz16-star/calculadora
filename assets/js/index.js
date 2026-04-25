const PANTALLA = document.getElementById("screen");
const BOTONES = document.querySelectorAll("button");
const HISTORIALES = document.getElementById("historyBox");
const LISTA_HISTORIALES = document.getElementById("historyList");

let encendido = false;
let num1 = null;
let operacion = null;
let esperandoSegundoNumero = false;

BOTONES.forEach(button => {
  button.addEventListener("click", () => {

    if (button.classList.contains("on")) return encender();
    if (button.classList.contains("off")) return apagar();

    if (!encendido) return;

    if (button.classList.contains("history-btn")) return toggleHistorial();
    if (button.classList.contains("clear")) return reiniciar();
    if (button.classList.contains("equal")) return calcular();

    if (button.classList.contains("square")) return cuadrado();
    if (button.classList.contains("power")) return potencia();
    if (button.classList.contains("fraction")) return agregarFraccion();
    if (button.classList.contains("sqrt")) return raizCuadrada();
    if (button.classList.contains("root")) return raizPersonalizada();

    if (button.classList.contains("operator")) {
      return operaciones(button.textContent);
    }

    escribir(button.textContent);

  });
});

function encender() {
  encendido = true;
  PANTALLA.value = "DustinDev_";
  PANTALLA.classList.add("on-screen");
}

function apagar() {
  encendido = false;
  PANTALLA.value = "OFF";
  PANTALLA.classList.remove("on-screen");
  LISTA_HISTORIALES.innerHTML = "";
  HISTORIALES.classList.add("hidden");
  num1 = null;
  operacion = null;
  esperandoSegundoNumero = false;
}

function toggleHistorial() {
  HISTORIALES.classList.toggle("hidden");
}

function reiniciar() {
  PANTALLA.value = "DustinDev_";
}

function escribir(valor) {
  if (esperandoSegundoNumero) {
    PANTALLA.value = valor;
    esperandoSegundoNumero = false;
    return;
  }
  if (PANTALLA.value === "DustinDev_") {
    PANTALLA.value = valor;
    return;
  }
  if (valor === "." && PANTALLA.value.includes(".")) return;
  PANTALLA.value += valor;
}

function operaciones(op) {
  num1 = parseFloat(PANTALLA.value);
  operacion = op;
  esperandoSegundoNumero = true;
}

function cuadrado() {
  let num = parseFloat(PANTALLA.value);
  if (isNaN(num)) return;
  let resultado = num * num;
  PANTALLA.value = resultado;
  LISTA_HISTORIALES.innerHTML += `<li>${num}² = ${resultado}</li>`;
}

function potencia() {
  num1 = parseFloat(PANTALLA.value);
  operacion = "power";
  esperandoSegundoNumero = true;
}

function agregarFraccion() {
  if (PANTALLA.value.includes("/")) return;
  PANTALLA.value += "/";
}

function raizCuadrada() {
  let num = parseFloat(PANTALLA.value);
  if (isNaN(num) || num < 0) {
    PANTALLA.value = "Error";
    return;
  }
  let resultado = Math.sqrt(num);
  PANTALLA.value = resultado;
  LISTA_HISTORIALES.innerHTML += `<li>√${num} = ${resultado}</li>`;
}

function raizPersonalizada() {
  num1 = parseFloat(PANTALLA.value);
  operacion = "root";
  esperandoSegundoNumero = true;
}

function calcular() {

  if (PANTALLA.value.includes("/")) {
    let partes = PANTALLA.value.split("/");
    if (partes.length === 2) {
      let a = parseFloat(partes[0]);
      let b = parseFloat(partes[1]);
      if (!isNaN(a) && !isNaN(b) && b !== 0) {
        let resultado = a / b;
        PANTALLA.value = resultado;
        LISTA_HISTORIALES.innerHTML += `<li>${a}/${b} = ${resultado}</li>`;
        return;
      } else {
        PANTALLA.value = "Error";
        return;
      }
    }
  }

  if (num1 === null || operacion === null) return;

  let num2 = parseFloat(PANTALLA.value);
  if (isNaN(num2)) return;

  let resultado;

  switch (operacion) {
    case "+":
      resultado = num1 + num2;
      break;
    case "-":
      resultado = num1 - num2;
      break;
    case "*":
      resultado = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        PANTALLA.value = "Error";
        return;
      }
      resultado = num1 / num2;
      break;
    case "power":
      resultado = Math.pow(num1, num2);
      break;
    case "root":
      if (num2 === 0) {
        PANTALLA.value = "Error";
        return;
      }
      resultado = Math.pow(num1, 1 / num2);
      break;
    default:
      PANTALLA.value = "Error";
      return;
  }

  PANTALLA.value = resultado;

  LISTA_HISTORIALES.innerHTML += `<li>${num1} ${operacion} ${num2} = ${resultado}</li>`;

  num1 = resultado;
  operacion = null;
  esperandoSegundoNumero = false;
}