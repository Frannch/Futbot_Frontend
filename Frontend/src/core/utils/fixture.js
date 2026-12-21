export function adaptarFixture(fixtureList) {
  if (!Array.isArray(fixtureList) || fixtureList.length === 0) return [];

  if (fixtureList[0]?.numero_fecha !== undefined) {
    return fixtureList;
  }

  const fechasMap = new Map();

  for (const partido of fixtureList) {
    const numeroFecha = partido.fecha ?? 1;
    if (!fechasMap.has(numeroFecha)) {
      fechasMap.set(numeroFecha, {
        id_fecha: numeroFecha,
        numero_fecha: numeroFecha,
        estado_fecha: 'proxima',
        partidos: [],
      });
    }

    const fecha = fechasMap.get(numeroFecha);
    const estadoRecibido = String(partido.estado ?? '').toUpperCase();
    let estadoPartido = 'Por jugar';

    if (estadoRecibido === 'FINALIZADO') {
      estadoPartido = 'finalizado';
    } else if (estadoRecibido === 'EN_VIVO') {
      estadoPartido = '1T';
    }

    fecha.partidos.push({
      id: partido.id_partido,
      local: partido.club_local_nombre,
      visitante: partido.club_visitante_nombre,
      localId: partido.club_local_id,
      visitanteId: partido.club_visitante_id,
      goles_local: partido.gol_club_local ?? 0,
      goles_visitante: partido.gol_club_visitante ?? 0,
      estado: estadoPartido,
    });
  }

  const fechas = Array.from(fechasMap.values()).sort(
    (a, b) => a.numero_fecha - b.numero_fecha,
  );

  let primeraPendienteEncontrada = false;
  for (const fecha of fechas) {
    const todosFinalizados = fecha.partidos.every(
      (partido) => partido.estado === 'finalizado',
    );
    const algunoEnVivo = fecha.partidos.some(
      (partido) => ['1T', '2T', 'Penales'].includes(partido.estado),
    );

    if (todosFinalizados) {
      fecha.estado_fecha = 'finalizada';
    } else if (algunoEnVivo) {
      fecha.estado_fecha = 'actual';
      primeraPendienteEncontrada = true;
    } else if (!primeraPendienteEncontrada) {
      fecha.estado_fecha = 'actual';
      primeraPendienteEncontrada = true;
    } else {
      fecha.estado_fecha = 'proxima';
    }
  }

  return fechas;
}