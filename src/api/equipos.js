const _db = [
  { id: 'cor', siglas: 'COR', nombre: 'Leyma Coruña' },
  { id: 'obr', siglas: 'OBR', nombre: 'Monbus Obradoiro' },
  { id: 'pal', siglas: 'PAL', nombre: 'S. Agropal Palencia' },
  { id: 'est', siglas: 'EST', nombre: 'Movistar Estudiantes' },
  { id: 'gip', siglas: 'GIP', nombre: 'Inveready Gipuzkoa' },
  { id: 'ovi', siglas: 'OVI', nombre: 'Alimerka Oviedo' },
  { id: 'fue', siglas: 'FUE', nombre: 'Flexicar Fuenlabrada' },
  { id: 'men', siglas: 'MEN', nombre: 'Hestia Menorca' },
  { id: 'ali', siglas: 'ALI', nombre: 'HLA Alicante' },
  { id: 'zam', siglas: 'ZAM', nombre: 'Caja Rural Zamora' },
  { id: 'can', siglas: 'CAN', nombre: 'G. Alega Cantabria' },
  { id: 'our', siglas: 'OUR', nombre: 'Cloud.Gal Ourense' },
  { id: 'mal', siglas: 'MAL', nombre: 'Fibwi Mallorca' },
  { id: 'car', siglas: 'CAR', nombre: 'FC Cartagena' },
  { id: 'bur', siglas: 'BUR', nombre: 'Tizona Burgos' },
  { id: 'mel', siglas: 'MEL', nombre: 'Melilla Ciudad Dep.' },
  { id: 'pmr', siglas: 'PMR', nombre: 'Palmer Basket' },
]

export function getEquipos() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([..._db]), 600)
  })
}
