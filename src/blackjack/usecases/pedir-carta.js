/**
 *
 * @param {Array<String>} deck El mazo de cartas desordenado
 * @returns {String, Array<String>} Devuelve una carta
 */
export const pedirCarta = (deck) => {
  if (!deck || deck.length === 0)
    throw new Error("No hay cartas en el deck o no existe");

  // const carta = deck.pop();
  return [deck.pop(), deck];
};
