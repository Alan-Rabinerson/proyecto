const _db = [
  {
    pos: 1, equipoId: 'obr',
    nombre: 'Monbus Obradoiro',
    tipo: 'promotion', badgeVariant: 'gold',
    pj: 32, pg: 28, pp: 4, pf: 2945, pc: 2420,
    forma: ['l', 'l', 'w', 'w', 'w'], pts: 60,
  },
  {
    pos: 2, equipoId: 'cor',
    nombre: 'Leyma Coruña',
    tipo: 'playoff', badgeVariant: 'silver',
    pj: 32, pg: 28, pp: 4, pf: 2896, pc: 2502,
    forma: ['l', 'l', 'w', 'w', 'w'], pts: 60,
  },
  {
    pos: 3, equipoId: 'pal',
    nombre: 'Súper Agropal Palencia',
    tipo: 'playoff', badgeVariant: 'silver',
    pj: 32, pg: 25, pp: 7, pf: 2675, pc: 2324,
    forma: ['w', 'w', 'w', 'w', 'w'], pts: 57,
  },
  {
    pos: 4, equipoId: 'est',
    nombre: 'Movistar Estudiantes',
    tipo: 'playoff', badgeVariant: null,
    pj: 32, pg: 20, pp: 12, pf: 2682, pc: 2561,
    forma: ['w', 'w', 'w', 'w', 'l'], pts: 52,
  },
  {
    pos: 5, equipoId: 'gip',
    nombre: 'Inveready Gipuzkoa',
    tipo: 'playoff', badgeVariant: null,
    pj: 32, pg: 19, pp: 13, pf: 2520, pc: 2386,
    forma: ['w', 'w', 'w', 'w', 'l'], pts: 51,
  },
  {
    pos: 6, equipoId: 'ovi',
    nombre: 'Alimerka Oviedo Baloncesto',
    tipo: 'playoff', badgeVariant: null,
    pj: 32, pg: 19, pp: 13, pf: 2626, pc: 2494,
    forma: ['l', 'l', 'w', 'w', 'w'], pts: 51,
  },
  {
    pos: 7, equipoId: 'fue',
    nombre: 'Flexicar Fuenlabrada',
    tipo: 'playoff', badgeVariant: null,
    pj: 32, pg: 19, pp: 13, pf: 2553, pc: 2582,
    forma: ['w', 'w', 'w', 'w', 'w'], pts: 51,
  },
  {
    pos: 8, equipoId: 'men',
    nombre: 'Hestia Menorca',
    tipo: 'playoff', badgeVariant: null,
    pj: 32, pg: 17, pp: 15, pf: 2574, pc: 2456,
    forma: ['l', 'l', 'l', 'l', 'w'], pts: 49,
  },
  {
    pos: 9, equipoId: 'ali',
    nombre: 'HLA Alicante',
    tipo: 'playoff', badgeVariant: null,
    pj: 32, pg: 15, pp: 17, pf: 2632, pc: 2628,
    forma: ['w', 'w', 'l', 'l', 'l'], pts: 47,
  },
  {
    pos: 10, equipoId: 'zam',
    nombre: 'Caja Rural CB Zamora',
    tipo: null, badgeVariant: null,
    pj: 32, pg: 15, pp: 17, pf: 2676, pc: 2748,
    forma: ['w', 'l', 'l', 'l', 'w'], pts: 47,
  },
  {
    pos: 11, equipoId: 'can',
    nombre: 'Grupo Alega Cantabria',
    tipo: null, badgeVariant: null,
    pj: 32, pg: 12, pp: 20, pf: 2481, pc: 2708,
    forma: ['w', 'w', 'w', 'l', 'l'], pts: 44,
  },
  {
    pos: 12, equipoId: 'our',
    nombre: 'Cloud.Gal Ourense Baloncesto',
    tipo: null, badgeVariant: null,
    pj: 32, pg: 12, pp: 20, pf: 2530, pc: 2604,
    forma: ['w', 'w', 'w', 'w', 'l'], pts: 44,
  },
  {
    pos: 13, equipoId: 'bur',
    nombre: 'Grupo Ureta Tizona Burgos',
    tipo: null, badgeVariant: null,
    pj: 32, pg: 10, pp: 22, pf: 2668, pc: 2847,
    forma: ['l', 'w', 'w', 'w', 'w'], pts: 42,
  },
  {
    pos: 14, equipoId: 'mal',
    nombre: 'Fibwi Mallorca Basquet Palma',
    tipo: null, badgeVariant: null,
    pj: 32, pg: 10, pp: 22, pf: 2437, pc: 2629,
    forma: ['l', 'l', 'l', 'l', 'w'], pts: 42,
  },
  {
    pos: 15, equipoId: 'pmr',
    nombre: 'Palmer Basket Mallorca',
    tipo: null, badgeVariant: null,
    pj: 32, pg: 8, pp: 24, pf: 2316, pc: 2653,
    forma: ['w', 'w', 'w', 'l', 'l'], pts: 40,
  },
  {
    pos: 16, equipoId: 'car',
    nombre: 'FC Cartagena',
    tipo: 'relegation', badgeVariant: null,
    pj: 32, pg: 8, pp: 24, pf: 2367, pc: 2712,
    forma: ['w', 'l', 'l', 'l', 'l'], pts: 40,
  },
  {
    pos: 17, equipoId: 'mel',
    nombre: 'Melilla Ciudad del Deporte',
    tipo: 'relegation', badgeVariant: null,
    pj: 32, pg: 7, pp: 25, pf: 2445, pc: 2769,
    forma: ['w', 'l', 'l', 'l', 'l'], pts: 39,
  },
]

export function getClasificacion() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([..._db]), 600)
  })
}
