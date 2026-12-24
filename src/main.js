import './styles/base.css';
import { crearCabecera } from './components/cabecera.js';
import { crearBarraInferior } from './components/barraInferior.js';
import { iniciarRouter } from './core/router.js';
import { vistas } from './views/index.js';
import { aplicarPreferencias } from './core/preferencias.js';

aplicarPreferencias();

const app = document.querySelector('#app');
const cabecera = crearCabecera();
const contenido = document.createElement('section');
contenido.className = 'contenido';
const barra = crearBarraInferior(vistas);

app.append(cabecera.elemento, contenido, barra.elemento);

iniciarRouter(vistas, (vista) => {
  cabecera.cambiarTitulo(vista.nombre);
  barra.marcarActiva(vista.id);
  contenido.replaceChildren(vista.crear());
  window.scrollTo(0, 0);
});
