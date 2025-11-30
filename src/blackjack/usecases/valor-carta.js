/**
 * La función le da un valor a l a carta
 * @param {String} carta
 * @returns {Number} el valor de la carta
 */
export const valorCarta = (carta) => {
  if (!carta || carta === "")
    throw new Error("No se ha recibido ninguna carta");

  const valor = carta.substring(0, carta.length - 1);
  return isNaN(valor) ? (valor === "A" ? 11 : 10) : valor * 1;
};
