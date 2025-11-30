import _ from "underscore";
import "./../style.css";

// import { crearDeck } from "./usecases/crear-deck";
// import { pedirCarta } from "./usecases/pedir-carta";
// import { valorCarta } from "./usecases/valor-carta";
import {
  crearDeck,
  pedirCarta,
  valorCarta,
  turnoComputadora,
  agregarCarta,
} from "./usecases"; // Hace todas la importaciones desde un único (index.js) archivo en la carpeta

// import { crearDeck as nuevoCeck} from "./usecases/crear-deck"; se usa un alias por si esta repetdo o para simplificar

/**
 * 2C = Two of Clubs
 * 2D = Two of Diamonds
 * 2H = Two of Hearts
 * 2S = Two of Spades
 */

let deck = [];
const tipos = ["C", "D", "H", "S"];
const especiales = ["A", "J", "Q", "K"];

let puntosJugador = 0,
  puntosComputadora = 0;

// Referencias del HTML
const btnPedir = document.querySelector("#btnPedir");
const btnDetener = document.querySelector("#btnDetener");
const btnNuevo = document.querySelector("#btnNuevo");

const divCartasJugador = document.querySelector("#jugador-cartas");
const divCartasComputadora = document.querySelector("#computadora-cartas");

const puntosHTML = document.querySelectorAll("small");

// Llamamos a crearDeck para que nos devuelva un mazo de cartas completo y desordenado
deck = crearDeck(tipos, especiales);

// Eventos
btnPedir.addEventListener("click", () => {
  const [carta, nDeck] = pedirCarta(deck);
  deck = nDeck;

  puntosJugador = puntosJugador + valorCarta(carta);
  puntosHTML[0].innerText = puntosJugador;

  // Llamamos a la función para agregar la carta en el documento html
  agregarCarta(carta, divCartasJugador);

  if (puntosJugador > 21) {
    console.warn("Lo siento mucho, perdiste");
    btnPedir.disabled = true;
    btnDetener.disabled = true;
    // Pasamos el turno al PC
    turnoComputadora(puntosJugador, deck, puntosHTML[1], divCartasComputadora);
  } else if (puntosJugador === 21) {
    console.warn("21, genial!");
    btnPedir.disabled = true;
    btnDetener.disabled = true;
    // Pasamos el turno al PC
    turnoComputadora(puntosJugador, deck, puntosHTML[1], divCartasComputadora);
  }
});

btnDetener.addEventListener("click", () => {
  btnPedir.disabled = true;
  btnDetener.disabled = true;

  // Pasamos el turno al PC
  turnoComputadora(puntosJugador, deck, puntosHTML[1], divCartasComputadora);
});

btnNuevo.addEventListener("click", () => {
  console.clear();

  // Llamamos a crearDeck para que nos devuelva un mazo de cartas completo y desordenado
  deck = crearDeck(tipos, especiales);

  puntosJugador = 0;
  puntosComputadora = 0;

  puntosHTML[0].innerText = 0;
  puntosHTML[1].innerText = 0;

  divCartasComputadora.innerHTML = "";
  divCartasJugador.innerHTML = "";

  btnPedir.disabled = false;
  btnDetener.disabled = false;
});
