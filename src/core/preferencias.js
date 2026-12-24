import { temas } from '../data/temas.js';

const CLAVE = 'guitar-maestro:preferencias';
const porDefecto = { tema: 'mar', notacion: 'latina', mano: 'diestro' };

export const opciones = {
  tema: temas,
  notacion: [
    { id: 'latina', nombre: 'Do, Re, Mi' },
    { id: 'anglosajona', nombre: 'C, D, E' },
  ],
  mano: [
    { id: 'diestro', nombre: 'Diestro' },
    { id: 'zurdo', nombre: 'Zurdo' },
  ],
};

function cargar() {
  const resultado = { ...porDefecto };
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE)) ?? {};
    for (const clave in porDefecto) {
      // Se ignoran valores que ya no existan
      if (opciones[clave].some((o) => o.id === guardado[clave])) {
        resultado[clave] = guardado[clave];
      }
    }
  } catch {
    // Sin acceso al almacenamiento o datos dañados: valores iniciales
  }
  return resultado;
}

let actuales = cargar();

export const obtenerPreferencias = () => ({ ...actuales });

export function aplicarPreferencias() {
  document.documentElement.dataset.tema = actuales.tema;
}

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(actuales));
  } catch {
    // La app sigue funcionando aunque no se pueda guardar
  }
  aplicarPreferencias();
}

export function cambiarPreferencia(clave, valor) {
  actuales = { ...actuales, [clave]: valor };
  guardar();
}

export function restablecerPreferencias() {
  actuales = { ...porDefecto };
  guardar();
}
