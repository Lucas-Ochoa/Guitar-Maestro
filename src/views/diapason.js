import { crearDiapason } from '../components/diapason.js';
import { NOMBRES, notasDeEscala } from '../core/teoria.js';
import { obtenerPreferencias } from '../core/preferencias.js';
import { escalas } from '../data/escalas.js';
import { afinaciones } from '../data/afinaciones.js';

// Se conserva la selección al cambiar de sección
const estado = {
  afinacion: 'estandar',
  modo: 'todas',
  raiz: '0',
  escala: 'mayor',
  etiqueta: 'notas',
};

const modos = [
  { id: 'todas', nombre: 'Todas las notas' },
  { id: 'nota', nombre: 'Una nota y sus octavas' },
  { id: 'escala', nombre: 'Escala' },
];

const etiquetas = [
  { id: 'notas', nombre: 'Nombre de nota' },
  { id: 'trastes', nombre: 'Número de traste' },
];

function selector(clave, titulo, opciones) {
  const lista = opciones
    .map((o) => `<option value="${o.id}" ${o.id === estado[clave] ? 'selected' : ''}>${o.nombre}</option>`)
    .join('');
  return `<label>${titulo}<select name="${clave}">${lista}</select></label>`;
}

export const diapason = {
  id: 'diapason',
  nombre: 'Diapasón',
  crear() {
    const { notacion, mano } = obtenerPreferencias();
    const nombres = NOMBRES[notacion];
    const zurdo = mano === 'zurdo';

    const vista = document.createElement('div');
    vista.className = 'vista-diapason';
    vista.innerHTML = `
      <a class="salir" href="#practica">← Volver</a>
      <div class="controles"></div>
      <div class="lienzo"></div>`;
    const controles = vista.querySelector('.controles');
    const lienzo = vista.querySelector('.lienzo');

    const dibujar = () => {
      const raices = nombres.map((nombre, i) => ({ id: String(i), nombre }));
      controles.innerHTML = [
        selector('afinacion', 'Afinación', afinaciones),
        selector('modo', 'Mostrar', modos),
        estado.modo !== 'todas' ? selector('raiz', 'Nota', raices) : '',
        estado.modo === 'escala' ? selector('escala', 'Escala', escalas) : '',
        selector('etiqueta', 'Etiquetas', etiquetas),
      ].join('');

      const raiz = estado.modo === 'todas' ? null : Number(estado.raiz);
      let resaltadas = null;
      if (estado.modo === 'nota') resaltadas = [raiz];
      if (estado.modo === 'escala') {
        const { intervalos } = escalas.find((e) => e.id === estado.escala);
        resaltadas = notasDeEscala(raiz, intervalos);
      }

      const anterior = lienzo.firstElementChild?.scrollLeft;
      const mastil = crearDiapason({
        cuerdas: afinaciones.find((a) => a.id === estado.afinacion).cuerdas,
        nombres,
        zurdo,
        resaltadas,
        raiz,
        verTrastes: estado.etiqueta === 'trastes',
      });
      lienzo.replaceChildren(mastil);

      // Para zurdos se empieza por la derecha, donde está la cejuela
      requestAnimationFrame(() => {
        mastil.scrollLeft = anterior ?? (zurdo ? mastil.scrollWidth : 0);
      });
    };

    controles.addEventListener('change', (e) => {
      estado[e.target.name] = e.target.value;
      dibujar();
    });

    dibujar();
    return vista;
  },
};
