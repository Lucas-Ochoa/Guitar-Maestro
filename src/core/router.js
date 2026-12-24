// Muestra la vista indicada en la dirección (#practica, #diapason, etc.)
export function iniciarRouter(vistas, alCambiar) {
  const mostrar = () => {
    const id = location.hash.slice(1);
    // Si la dirección no existe, se muestra la primera vista
    alCambiar(vistas.find((vista) => vista.id === id) ?? vistas[0]);
  };

  window.addEventListener('hashchange', mostrar);
  mostrar();
}
