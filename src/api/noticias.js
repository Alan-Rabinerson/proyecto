const API_URL = (import.meta.env.VITE_ADMIN_URL
  ? import.meta.env.VITE_ADMIN_URL.replace(/\/index\.php$/, '')
  : 'http://localhost/admin') + '/api/noticias.php'

export async function getNoticias(limit = 5) {
  const res = await fetch(`${API_URL}?limit=${limit}`)
  if (!res.ok) throw new Error('Error al cargar noticias')
  return res.json()
}

const NOTICIA_URL = (import.meta.env.VITE_ADMIN_URL
  ? import.meta.env.VITE_ADMIN_URL.replace(/\/index\.php$/, '')
  : 'http://localhost/admin') + '/api/noticia.php'

export async function getNoticia(slug) {
  const res = await fetch(`${NOTICIA_URL}?slug=${encodeURIComponent(slug)}`)
  if (!res.ok) throw new Error('Noticia no encontrada')
  return res.json()
}
