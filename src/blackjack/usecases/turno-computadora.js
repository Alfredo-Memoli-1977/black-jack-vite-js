import {
  pedirCarta,
  valorCarta,
  agregarCarta,
  ganadorEs,
  mostrarMensaje,
} from "./";
/**
 *Turno computadora
 * @param {Number} puntosMinimos puntos que necesita para ganar
 * @param {HTMLElement} puntosHTML elemento para mostar los puntos en el HTML
 * @param {HTMLElement} divCartasComputadora elemento para mostar las cartas de la computadora
 * @param {Array<String>} deck mazo de cartas
 */
export const turnoComputadora = async (
  puntosMinimos,
  deck,
  puntosHTML,
  divCartasComputadora
) => {
  if (!puntosMinimos) throw new Error("Obligatorio tener los puntosMinimos");
  if (!deck || deck === 0) throw new Error("Se necesita el deck de cartas");
  if (!puntosHTML) throw new Error("Se necesita el argumento puntosHTML");

  let puntosComputadora = 0;
  do {
    const [carta, nDeck] = pedirCarta(deck);
    deck = nDeck;

    puntosComputadora = puntosComputadora + valorCarta(carta);
    puntosHTML.innerText = puntosComputadora;

    // Llamamos a la función para agregar la carta en el documento html
    agregarCarta(carta, divCartasComputadora);
    await sleep(1000);
    if (puntosMinimos > 21) {
      break;
    }
  } while (puntosComputadora < puntosMinimos && puntosMinimos <= 21);

  setTimeout(() => {
    if (puntosComputadora === puntosMinimos) {
      //alert("Nadie gana :(");
      mostrarMensaje("Empate");
    } else if (puntosMinimos > 21) {
      //alert("Computadora gana");
      ganadorEs("pc");
    } else if (puntosComputadora > 21) {
      //alert("Jugador Gana");
      ganadorEs("jugador");
    } else {
      //alert("Computadora Gana");
      ganadorEs("pc");
    }
  }, 100);
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
