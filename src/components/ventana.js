// Ventana emergente reutilizable
export function abrirVentana(titulo, contenidoHTML) {
  const ventana = document.createElement('dialog');
  ventana.className = 'ventana';
  ventana.innerHTML = `
    <h2>${titulo}</h2>
    ${contenidoHTML}
    <form method="dialog"><button>Cerrar</button></form>`;
  ventana.addEventListener('close', () => ventana.remove());
  document.body.append(ventana);
  ventana.showModal();
}
