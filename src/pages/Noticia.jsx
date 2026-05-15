import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getNoticia } from '../api/noticias'

export default function Noticia() {
  const { slug } = useParams()
  const [noticia, setNoticia] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    getNoticia(slug)
      .then(setNoticia)
      .catch(() => setError('No se ha podido cargar la noticia.'))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center', opacity: 0.5 }}>
        Cargando noticia…
      </div>
    )
  }

  if (error || !noticia) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <p>{error ?? 'Noticia no encontrada.'}</p>
        <Link to="/" style={{ marginTop: '1rem', display: 'inline-block' }}>← Volver al inicio</Link>
      </div>
    )
  }

  const imagenPrincipal = noticia.imagenes?.[0] ?? null
  const imagenesExtra = noticia.imagenes?.slice(1) ?? []

  return (
    <article className="noticia-page">
      {imagenPrincipal && (
        <div className="noticia-page-hero">
          <img src={imagenPrincipal} alt={noticia.titulo} />
        </div>
      )}

      <div className="container noticia-page-body">
        <Link to="/" className="noticia-page-back">← Volver</Link>

        <header className="noticia-page-header">
          <span className="noticia-cat">Noticias</span>
          <h1>{noticia.titulo}</h1>
          {noticia.extracto && <p className="noticia-page-extracto">{noticia.extracto}</p>}
          <div className="noticia-meta">
            <span>{noticia.autor}</span>
            <span>{noticia.fecha}</span>
          </div>
        </header>

        <div
          className="noticia-page-content"
          dangerouslySetInnerHTML={{ __html: noticia.contenido }}
        />

        {imagenesExtra.length > 0 && (
          <div className="noticia-page-gallery">
            {imagenesExtra.map((src, i) => (
              <img key={i} src={src} alt={`Imagen ${i + 2}`} />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
