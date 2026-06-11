const _horarios = {
}

export const JORNADAS_HORARIOS = [
  { key: 'J5-Playoffs', label: 'Jornada 5 - Final Four: Semifinales' },
  { key: 'J6-Playoffs', label: 'Jornada 6 - Final Four: Final' },
]

export function getHorarios(jornada = 'J6-Playoffs') {
  return new Promise((resolve) => {
    setTimeout(() => resolve(_horarios[jornada] ?? null), 400)
  })
}