import { notaEnTraste } from '../core/teoria.js';
import '../styles/diapason.css';

const TRASTES = 24;
const MARCADOS = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24];

// resaltadas: null muestra todas las notas; si no, solo las de la lista
export function crearDiapason({ cuerdas, nombres, zurdo, resaltadas, raiz, verTrastes }) {
  const trastes = Array.from({ length: TRASTES + 1 }, (_, i) => i);
  if (zurdo) trastes.reverse();

  // La cuerda más aguda va arriba
  const filas = [...cuerdas].reverse().map((alAire) =>
    trastes
      .map((traste) => {
        const nota = notaEnTraste(alAire, traste);
        const visible = !resaltadas || resaltadas.includes(nota);
        const clase = nota === raiz ? 'punto raiz' : 'punto';
        const texto = verTrastes ? traste : nombres[nota];
        const punto = visible ? `<span class="${clase}">${texto}</span>` : '';
        return `<div class="celda ${traste === 0 ? 'al-aire' : ''}">${punto}</div>`;
      })
      .join(''),
  );

  const numeros = trastes
    .map((t) => `<div class="numero ${MARCADOS.includes(t) ? 'marcado' : ''}">${t}</div>`)
    .join('');

  const elemento = document.createElement('div');
  elemento.className = 'diapason';
  elemento.innerHTML = `<div class="mastil">${filas.join('')}${numeros}</div>`;
  return elemento;
}
