const _horarios = {
   'J5-Playoffs': {
    label: 'Semifinales - Play-offs',
    fecha: '06/06/2026',
    partidos: [
      { local: 'Movistar Estudiantes', visitante: 'Flexicar Fuenlabrada', hora: '20:15', pista: 'Coliseum - A Coruña', serie: 'SF1' },
      { local: 'Leyma Coruña', visitante: 'Ganador QF4', hora: '17:30', pista: 'Coliseum - A Coruña', serie: 'SF2' },
    ],
  },
   'J6-Playoffs': {
    label: 'Final - Play-offs',
    fecha: '07/06/2026',
    partidos: [
      { local: 'Ganador SF1', visitante: 'Ganador SF2', hora: '19:00', pista: 'Coliseum - A Coruña', serie: 'Final' }
    ],
  }
}

export const JORNADAS_HORARIOS = [
  { key: 'J5-Playoffs', label: 'Jornada 5 - Final Four: Semifinales' },
  { key: 'J6-Playoffs', label: 'Jornada 6 - Final Four: Final' },
]

export function getHorarios(jornada = 'J4-Playoffs') {
  return new Promise((resolve) => {
    setTimeout(() => resolve(_horarios[jornada] ?? null), 400)
  })
}
