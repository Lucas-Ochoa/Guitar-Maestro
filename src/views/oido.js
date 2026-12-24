export const oido = {
  id: 'oido',
  nombre: 'Oído',
  crear() {
    const vista = document.createElement('p');
    vista.className = 'aviso';
    vista.textContent = 'Los ejercicios de oído llegarán en la fase 6.';
    return vista;
  },
};
