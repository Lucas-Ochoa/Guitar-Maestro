import { abrirVentana } from './ventana.js';
import { notas } from '../data/notas.js';

export function crearCabecera() {
  const elemento = document.createElement('header');
  elemento.className = 'cabecera';
  elemento.innerHTML = `
    <span class="marca">Guitar Maestro</span>
    <h1></h1>
    <div class="acciones">
      <button data-accion="afinador">Afinador</button>
      <button data-accion="notas">Notas</button>
    </div>`;

  elemento.querySelector('[data-accion="afinador"]').addEventListener('click', () => {
    abrirVentana('Afinador', '<p>El afinador llegará en la fase 7.</p>');
  });

  elemento.querySelector('[data-accion="notas"]').addEventListener('click', () => {
    const lista = notas
      .map((nota) => `<h3>${nota.titulo}</h3><p>${nota.texto}</p>`)
      .join('');
    abrirVentana('Notas y mensajes', lista);
  });

  return {
    elemento,
    cambiarTitulo(titulo) {
      elemento.querySelector('h1').textContent = titulo;
    },
  };
}
