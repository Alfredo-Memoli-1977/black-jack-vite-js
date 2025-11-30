/**
 *Agreda la carta en el sitio del jugador de turno
 * @param {String} carta es el string que corresponde a la carta ej 5S
 * @param {HTMLElement} elementoHTML Sitio donde se pondrá la carta
 */
export const agregarCarta = (carta, elementoHTML) => {
  if (!carta) throw new Error("Se necesita la carta");
  if (!elementoHTML)
    throw new Error("Falta el elemento donde ingresar la carta");

  const divCartas = elementoHTML;
  const imgCarta = document.createElement("img");
  imgCarta.src = `assets/cartas/${carta}.png`; //3H, JD
  imgCarta.classList.add("carta");
  divCartas.append(imgCarta);
};
