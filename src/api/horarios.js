const _horarios = {
  'J4-Playoffs': {
    label: 'Jornada 4 · Play-offs',
    fecha: '24/05/2026',
    partidos: [
      { local: 'Hestia Menorca', visitante: 'Leyma Coruña', hora: '19:00', pista: 'Pavelló Menorca · Mahón', serie: '2-1 Coruña' },
      { local: 'Flexicar Fuenlabrada', visitante: 'Súper Agropal Palencia', hora: '19:00', pista: 'Pab. Fernando Martín · Madrid', serie: '2-1 Fuenlabrada' },
      { local: 'Inveready Gipuzkoa', visitante: 'Alimerka Oviedo', hora: '20:00', pista: 'Illunbe · San Sebastián', serie: '2-1 Oviedo' },
    ],
  },
  'J5-Playoffs': {
    label: 'Jornada 5 · Play-offs',
    fecha: '29/05/2026',
    partidos: [
      { local: 'Leyma Coruña', visitante: 'Hestia Menorca', hora: 'TBD', pista: 'Por confirmar', serie: null },
      { local: 'Por determinar', visitante: 'Por determinar', hora: 'TBD', pista: 'Por confirmar', serie: null },
    ],
  },
  'J33': {
    label: 'Jornada 33 · Liga Regular',
    fecha: '27/04/2026',
    partidos: [
      { local: 'Monbus Obradoiro', visitante: 'Movistar Estudiantes', hora: '18:00', pista: 'Multiusos · Santiago de Compostela', serie: null },
      { local: 'Inveready Gipuzkoa', visitante: 'Hestia Menorca', hora: '18:00', pista: 'Illunbe · San Sebastián', serie: null },
      { local: 'Súper Agropal Palencia', visitante: 'Leyma Coruña', hora: '18:00', pista: 'Pab. Municipal · Palencia', serie: null },
      { local: 'Alimerka Oviedo', visitante: 'Flexicar Fuenlabrada', hora: '20:00', pista: 'Palacio de los Deportes · Oviedo', serie: null },
      { local: 'Cloud.Gal Ourense', visitante: 'Grupo Alega Cantabria', hora: '20:00', pista: 'Pab. Municipal · Ourense', serie: null },
      { local: 'Palmer Basket Mallorca', visitante: 'Fibwi Mallorca', hora: '20:00', pista: 'Pab. Son Moix · Palma', serie: null },
    ],
  },
  'J34': {
    label: 'Jornada 34 · Liga Regular',
    fecha: '04/05/2026',
    partidos: [
      { local: 'HLA Alicante', visitante: 'Monbus Obradoiro', hora: '18:00', pista: 'Pab. Deportivo · Alicante', serie: null },
      { local: 'Leyma Coruña', visitante: 'Alimerka Oviedo', hora: '18:30', pista: 'Coliseum · A Coruña', serie: null },
      { local: 'Flexicar Fuenlabrada', visitante: 'Movistar Estudiantes', hora: '18:00', pista: 'Pab. Fernando Martín · Madrid', serie: null },
      { local: 'Inveready Gipuzkoa', visitante: 'Súper Agropal Palencia', hora: '20:00', pista: 'Illunbe · San Sebastián', serie: null },
      { local: 'FC Cartagena', visitante: 'Melilla Ciudad del Deporte', hora: '20:00', pista: 'Pab. Municipal · Cartagena', serie: null },
    ],
  },
}

export const JORNADAS_HORARIOS = [
  { key: 'J4-Playoffs', label: 'Jornada 4 · Play-offs' },
  { key: 'J5-Playoffs', label: 'Jornada 5 · Play-offs' },
  { key: 'J33', label: 'Jornada 33 · Liga Regular' },
  { key: 'J34', label: 'Jornada 34 · Liga Regular' },
]

export function getHorarios(jornada = 'J4-Playoffs') {
  return new Promise((resolve) => {
    setTimeout(() => resolve(_horarios[jornada] ?? null), 400)
  })
}
