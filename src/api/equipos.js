const _db = [
  {
    id: 'cor', siglas: 'COR', nombre: 'Leyma Coruña',
    ciudad: 'A Coruña', comunidad: 'Galicia',
    pavellon: 'Coliseum Coruña',
    web: 'https://www.basquetcoruna.com',
    diaPartido: 'Viernes', horaPartido: '20:45',
    colores: ['#1a3a5c', '#f88b01'],
  },
  {
    id: 'obr', siglas: 'OBR', nombre: 'Monbus Obradoiro',
    ciudad: 'Santiago de Compostela', comunidad: 'Galicia',
    pavellon: 'Multiusos Fontes do Sar',
    web: 'https://www.obradoirocab.com',
    diaPartido: 'Sábado', horaPartido: '18:30',
    colores: ['#1e3a1e', '#6ac06a'],
  },
  {
    id: 'pal', siglas: 'PAL', nombre: 'Súper Agropal Palencia',
    ciudad: 'Palencia', comunidad: 'Castilla y León',
    pavellon: 'Pabellón Municipal de Deportes',
    web: 'https://www.palenciabaloncesto.com',
    diaPartido: 'Viernes', horaPartido: '21:00',
    colores: ['#3a1a0a', '#e8b030'],
  },
  {
    id: 'est', siglas: 'EST', nombre: 'Movistar Estudiantes',
    ciudad: 'Madrid', comunidad: 'Madrid',
    pavellon: 'Movistar Arena',
    web: 'https://www.movistarestudiantes.com',
    diaPartido: 'Domingo', horaPartido: '18:30',
    colores: ['#3a1a1a', '#c06060'],
  },
  {
    id: 'gip', siglas: 'GIP', nombre: 'Inveready Gipuzkoa',
    ciudad: 'San Sebastián', comunidad: 'País Vasco',
    pavellon: 'Amenabar Arena',
    web: 'https://www.gipuzkoabasket.com',
    diaPartido: 'Domingo', horaPartido: '18:00',
    colores: ['#1a1a3a', '#8080d0'],
  },
  {
    id: 'ovi', siglas: 'OVI', nombre: 'Alimerka Oviedo',
    ciudad: 'Oviedo', comunidad: 'Asturias',
    pavellon: 'Palacio de los Deportes de Oviedo',
    web: 'https://www.oviedobaloncesto.com',
    diaPartido: 'Domingo', horaPartido: '17:00',
    colores: ['#1a2a3a', '#80a0c0'],
  },
  {
    id: 'fue', siglas: 'FUE', nombre: 'Flexicar Fuenlabrada',
    ciudad: 'Fuenlabrada', comunidad: 'Madrid',
    pavellon: 'Pabellón Fernando Martín',
    web: 'https://www.baloncestofuenlabrada.com',
    diaPartido: 'Sábado', horaPartido: '18:30',
    colores: ['#2a0a0a', '#d04040'],
  },
  {
    id: 'men', siglas: 'MEN', nombre: 'Hestia Menorca',
    ciudad: 'Mahón', comunidad: 'Islas Baleares',
    pavellon: 'Pavelló Menorca',
    web: 'https://basquetmenorca.com/',
    diaPartido: 'Sábado', horaPartido: '19:30',
    colores: ['#1a3a5c', '#70a8d8'],
  },
  {
    id: 'ali', siglas: 'ALI', nombre: 'HLA Alicante',
    ciudad: 'Alicante', comunidad: 'Comunidad Valenciana',
    pavellon: 'Centre de Tecnificació Esportiva d\'Alacant',
    web: 'https://www.fundacionlucentum.com',
    diaPartido: 'Sábado', horaPartido: '19:00',
    colores: ['#2a1a0a', '#d4a060'],
  },
  {
    id: 'zam', siglas: 'ZAM', nombre: 'Caja Rural Zamora',
    ciudad: 'Zamora', comunidad: 'Castilla y León',
    pavellon: 'Pabellón Ángel Nieto',
    web: 'https://www.cbzamora.com',
    diaPartido: 'Sábado', horaPartido: '19:30',
    colores: ['#1a2a0a', '#a0c040'],
  },
  {
    id: 'can', siglas: 'CAN', nombre: 'Grupo Alega Cantabria',
    ciudad: 'Torrelavega', comunidad: 'Cantabria',
    pavellon: 'Pabellón Vicente Trueba',
    web: 'https://www.grupoalegacantabria.es',
    diaPartido: 'Sábado', horaPartido: '19:00',
    colores: ['#3a1a1a', '#e07070'],
  },
  {
    id: 'our', siglas: 'OUR', nombre: 'Cloud.Gal Ourense',
    ciudad: 'Ourense', comunidad: 'Galicia',
    pavellon: 'Pazo dos Deportes Paco Paz',
    web: 'https://www.clubourensebaloncesto.com',
    diaPartido: 'Sábado', horaPartido: '19:00',
    colores: ['#1a2a3a', '#d4c060'],
  },
  {
    id: 'mal', siglas: 'MAL', nombre: 'Fibwi Mallorca',
    ciudad: 'Palma de Mallorca', comunidad: 'Islas Baleares',
    pavellon: 'Polideportivo de Son Moix',
    web: 'https://www.bahiasanagustin.es',
    diaPartido: 'Domingo', horaPartido: '18:00',
    colores: ['#3a1a0a', '#d46040'],
  },
  {
    id: 'car', siglas: 'CAR', nombre: 'FC Cartagena',
    ciudad: 'Cartagena', comunidad: 'Región de Murcia',
    pavellon: 'Palacio de los Deportes de Cartagena',
    web: 'https://www.cbcartagena.com',
    diaPartido: 'Sábado', horaPartido: '19:00',
    colores: ['#0a1a3a', '#6080d0'],
  },
  {
    id: 'bur', siglas: 'BUR', nombre: 'Grupo Ureta Tizona Burgos',
    ciudad: 'Burgos', comunidad: 'Castilla y León',
    pavellon: 'Polideportivo Municipal El Plantío',
    web: 'https://www.cbtizona.es',
    diaPartido: 'Viernes', horaPartido: '20:45',
    colores: ['#2a0a3a', '#a070e0'],
  },
  {
    id: 'mel', siglas: 'MEL', nombre: 'Melilla Ciudad del Deporte',
    ciudad: 'Melilla', comunidad: 'Melilla',
    pavellon: 'Pabellón de Deportes Javier Imbroda',
    web: 'https://www.clubmelillabaloncesto.com',
    diaPartido: 'Domingo', horaPartido: '18:00',
    colores: ['#0a2a2a', '#50c0a0'],
  },
  {
    id: 'pmr', siglas: 'PMR', nombre: 'Palmer Basket',
    ciudad: 'Palma de Mallorca', comunidad: 'Islas Baleares',
    pavellon: 'Poliesportiu Son Moix',
    web: 'https://www.palmerbasket.com',
    diaPartido: 'Domingo', horaPartido: '18:00',
    colores: ['#2a1a0a', '#e09050'],
  },
]

export function getEquipos() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([..._db]), 600)
  })
}

export function getEquipo(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const eq = _db.find(e => e.id === id)
      if (eq) resolve({ ...eq })
      else reject(new Error('Equipo no encontrado'))
    }, 300)
  })
}
