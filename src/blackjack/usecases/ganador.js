import { mostrarMensaje } from "./mostrar-mensaje";

/**
 * Muestra el ganador en una sola condición ternaria
 * @param {String} ganador se le pasa un string con el ganador
 */
export const ganadorEs = (ganador) => {
  ganador === "jugador"
    ? (mostrarMensaje("Gana Jugador"),
      confetti({
        particleCount: 200,
        spread: 90,
        origin: { y: 0.6 },
      }),
      aplauso.play())
    : (mostrarMensaje("Gana PC"),
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.5 },
        colors: ["#666666", "#333333", "#999999"], // tonos grises
        scalar: 0.6, // partículas más pequeñas
      }),
      perdi.play());
};

const perdi = new Howl({
  src: ["assets/sounds/fail-trumpet.mp3"],
});

const aplauso = new Howl({
  src: ["assets/sounds/aplausos.mp3"],
});
