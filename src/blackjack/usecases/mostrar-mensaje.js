/**
 * Mensaje de Resultado
 * @param {String} texto Texto del resultado a mostrar
 */
export const mostrarMensaje = (texto) => {
  const msg = document.createElement("div");

  msg.textContent = texto;
  msg.style.position = "fixed";
  msg.style.top = "50%";
  msg.style.left = "50%";
  msg.style.transform = "translate(-50%, -50%)";
  msg.style.background = "rgba(0, 0, 0, 1)";
  msg.style.color = "red";
  msg.style.padding = "20px 30px";
  msg.style.borderRadius = "10px";
  msg.style.fontSize = "50px";
  msg.style.fontWeight = "bold";
  msg.style.zIndex = "99999";
  msg.style.textAlign = "center";
  msg.style.boxShadow = "0 0 20px rgba(0,0,0,0.5)";
  msg.style.transition = "opacity 0.5s";

  document.body.appendChild(msg);

  // esperar 2 segundos y desaparecer
  setTimeout(() => {
    msg.style.opacity = "0";

    // eliminar del DOM después de la animación
    setTimeout(() => msg.remove(), 500);
  }, 2000);
};
