// Las notas se representan con números del 0 (Do) al 11 (Si)
export const NOMBRES = {
  latina: ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'],
  anglosajona: ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'],
};

export const notaEnTraste = (notaAlAire, traste) => (notaAlAire + traste) % 12;

export const notasDeEscala = (raiz, intervalos) => intervalos.map((i) => (raiz + i) % 12);
