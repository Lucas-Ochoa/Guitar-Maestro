// Contenido temporal: en la fase 5 vendrá de los ejercicios reales
const ejemplo = { nombre: 'Nombre ejercicio', descripcion: 'Descripción del ejercicio' };
const modulos = [
  { nombre: '', ejercicios: Array(4).fill(ejemplo) },
  { nombre: 'Nombre módulo de aprendizaje', ejercicios: Array(4).fill(ejemplo) },
];

const crearTarjeta = ({ nombre, descripcion }) => `
  <article class="tarjeta">
    <h3>${nombre}</h3>
    <p>${descripcion}</p>
  </article>`;

export const practica = {
  id: 'practica',
  nombre: 'Práctica',
  crear() {
    const vista = document.createElement('div');
    vista.innerHTML = modulos
      .map(
        (modulo) => `
          ${modulo.nombre ? `<h2 class="titulo-modulo">${modulo.nombre}</h2>` : ''}
          <div class="rejilla">${modulo.ejercicios.map(crearTarjeta).join('')}</div>`,
      )
      .join('');
    return vista;
  },
};
