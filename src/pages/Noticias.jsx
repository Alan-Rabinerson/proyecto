import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getNoticias } from '../api/noticias'

export default function Noticias() {
  const [noticias, setNoticias] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getNoticias(20)
      .then(setNoticias)
      .catch(() => setError('No se han podido cargar las noticias.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="noticias-section" style={{ minHeight: '60vh' }}>
      <div className="container">
        <div className="section-header" style={{ paddingTop: '2.5rem' }}>
          <div>
            <h1 className="section-title">Últimas <span>Noticias</span></h1>
            <p className="section-sub">Actualidad de la Primera FEB</p>
          </div>
          <Link to="/" className="see-all">← Volver al inicio</Link>
        </div>

        {loading && (
          <p style={{ opacity: 0.5, padding: '2rem 0' }}>Cargando noticias…</p>
        )}

        {error && (
          <p style={{ padding: '2rem 0', color: 'var(--feb-orange)' }}>{error}</p>
        )}

        {!loading && !error && noticias.length === 0 && (
          <p style={{ opacity: 0.5, padding: '2rem 0' }}>No hay noticias publicadas.</p>
        )}

        {!loading && !error && noticias.length > 0 && (
          <div className="noticias-grid">
            <Link to={`/noticias/${noticias[0].slug}`} className="noticia-featured">
              <div className="noticia-img">
                {noticias[0].imagen
                  ? <img src={noticias[0].imagen} alt={noticias[0].titulo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <div className="noticia-img-placeholder">📰</div>
                }
                <div className="noticia-img-overlay"></div>
                <span className="noticia-cat">Noticias</span>
              </div>
              <div className="noticia-body">
                <h2 className="noticia-title">{noticias[0].titulo}</h2>
                {noticias[0].extracto && <p className="noticia-excerpt">{noticias[0].extracto}</p>}
                <div className="noticia-meta">
                  <span>{noticias[0].autor}</span>
                  <span>{noticias[0].fecha}</span>
                </div>
              </div>
            </Link>

            {noticias.length > 1 && (
              <div className="noticias-list">
                {noticias.slice(1).map((n) => (
                  <Link to={`/noticias/${n.slug}`} className="noticia-small" key={n.id}>
                    {n.imagen
                      ? <img src={n.imagen} className="noticia-small-img" alt={n.titulo} style={{ objectFit: 'cover' }} />
                      : <div className="noticia-small-img">📰</div>
                    }
                    <div className="noticia-small-body">
                      <div className="noticia-small-cat">Noticias</div>
                      <div className="noticia-small-title">{n.titulo}</div>
                      <div className="noticia-small-date">{n.fechaCorta}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
