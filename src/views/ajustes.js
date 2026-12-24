import {
  opciones,
  obtenerPreferencias,
  cambiarPreferencia,
  restablecerPreferencias,
} from '../core/preferencias.js';

// Para añadir una preferencia: defínela en preferencias.js y aquí su título
const titulos = { tema: 'Tema', notacion: 'Notación', mano: 'Mano dominante' };

export const ajustes = {
  id: 'ajustes',
  nombre: 'Ajustes',
  crear() {
    const vista = document.createElement('div');
    vista.className = 'ajustes';

    const dibujar = () => {
      const actuales = obtenerPreferencias();
      const campos = Object.entries(titulos).map(([clave, titulo]) => {
        const lista = opciones[clave]
          .map(
            (o) =>
              `<option value="${o.id}" ${o.id === actuales[clave] ? 'selected' : ''}>${o.nombre}</option>`,
          )
          .join('');
        return `<label>${titulo}<select name="${clave}">${lista}</select></label>`;
      });
      vista.innerHTML = `${campos.join('')}<button type="button">Restablecer</button>`;
    };

    vista.addEventListener('change', (e) => cambiarPreferencia(e.target.name, e.target.value));
    vista.addEventListener('click', (e) => {
      if (!e.target.matches('button')) return;
      restablecerPreferencias();
      dibujar();
    });

    dibujar();
    return vista;
  },
};
