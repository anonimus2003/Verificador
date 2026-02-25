// Mapa de letras a números
const mapa = {
  s: "1",
  c: "2",
  z: "3",
  t: "4",
  d: "5",
  e: "6",
  o: "7",
  p: "8",
  l: "9"
};

// Elementos del DOM
const input = document.querySelector(".input-box input");
const btnValidar = document.querySelector(".input-box button");

const status = document.querySelector(".status");
const decenasEl = document.querySelector(".decenas strong");
const milesEl = document.querySelector(".miles strong");
const millonesEl = document.querySelector(".millones strong");

btnValidar.addEventListener("click", calcular);
input.addEventListener("input", calcular);

function calcular() {
  const codigo = input.value.toLowerCase().trim();

  if (codigo === "") {
    limpiar();
    return;
  }

  let numero = "";

  for (let letra of codigo) {
    if (!mapa[letra]) {
      error("Código no válido");
      return;
    }
    numero += mapa[letra];
  }

  const base = Number(numero);

  const decenas = base * 1000;
  const miles = base * 10000;
  const millones = base * 100000;

  status.style.color = "#4cff88";
  status.innerHTML = "✔ Código válido";

  decenasEl.textContent = `$${decenas.toLocaleString()}`;
  milesEl.textContent = `$${miles.toLocaleString()}`;
  millonesEl.textContent = `$${millones.toLocaleString()}`;
}

function error(msg) {
  status.style.color = "#ff4c4c";
  status.innerHTML = `✖ ${msg}`;

  decenasEl.textContent = "$0";
  milesEl.textContent = "$0";
  millonesEl.textContent = "$0";
}

function limpiar() {
  status.innerHTML = "";
  decenasEl.textContent = "$0";
  milesEl.textContent = "$0";
  millonesEl.textContent = "$0";
}