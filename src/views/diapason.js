export const diapason = {
  id: 'diapason',
  nombre: 'Diapasón',
  crear() {
    const vista = document.createElement('p');
    vista.className = 'aviso';
    vista.textContent = 'El diapasón interactivo llegará en la fase 4.';
    return vista;
  },
};
