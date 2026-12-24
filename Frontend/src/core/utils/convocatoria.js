const CANTIDAD_TITULARES = 3;
const CANTIDAD_SUPLENTES = 3;

export function generarConvocatoriaAleatoria(jugadores, comportamientos, formaciones) {
  if (
    jugadores.length < CANTIDAD_TITULARES + CANTIDAD_SUPLENTES
    || comportamientos.length === 0
    || formaciones.length === 0
  ) {
    return null;
  }

  const jugadoresMezclados = [...jugadores];
  for (let indice = jugadoresMezclados.length - 1; indice > 0; indice -= 1) {
    const indiceAleatorio = Math.floor(Math.random() * (indice + 1));
    [jugadoresMezclados[indice], jugadoresMezclados[indiceAleatorio]] = [
      jugadoresMezclados[indiceAleatorio],
      jugadoresMezclados[indice],
    ];
  }

  const elegirAleatorio = (opciones) => (
    opciones[Math.floor(Math.random() * opciones.length)]
  );

  return {
    formacion: elegirAleatorio(formaciones).valor,
    titulares: jugadoresMezclados.slice(0, CANTIDAD_TITULARES).map((jugador) => ({
      id_jugador: String(jugador.id_jugador),
      comportamiento: elegirAleatorio(comportamientos).nombre,
    })),
    suplentes: jugadoresMezclados
      .slice(CANTIDAD_TITULARES, CANTIDAD_TITULARES + CANTIDAD_SUPLENTES)
      .map((jugador) => String(jugador.id_jugador)),
  };
}
