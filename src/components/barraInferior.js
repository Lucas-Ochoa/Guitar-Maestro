export function crearBarraInferior(vistas) {
  const elemento = document.createElement('nav');
  elemento.className = 'barra-inferior';
  elemento.innerHTML = vistas
    .map((vista) => `<a href="#${vista.id}">${vista.nombre}</a>`)
    .join('');

  return {
    elemento,
    marcarActiva(id) {
      elemento.querySelectorAll('a').forEach((enlace) => {
        if (enlace.hash === `#${id}`) enlace.setAttribute('aria-current', 'page');
        else enlace.removeAttribute('aria-current');
      });
    },
  };
}
