import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getEquipo } from '../api/equipos'
import { getClasificacion } from '../api/clasificacion'

const TIPO_META = {
  promotion: { label: 'Ascenso ACB', color: '#22a06b' },
  playoff:   { label: 'Play-offs',   color: '#f88b01' },
  relegation:{ label: 'Descenso',    color: '#c94040' },
}

export default function DetalleEquipo() {
  const { id } = useParams()
  const [equipo,  setEquipo]  = useState(null)
  const [clasi,   setClasi]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    setLoading(true)
    Promise.all([getEquipo(id), getClasificacion()])
      .then(([eq, tabla]) => {
        setEquipo(eq)
        setClasi(tabla.find(t => t.equipoId === id) ?? null)
        setLoading(false)
      })
      .catch(() => {
        setError('No se ha podido cargar el equipo.')
        setLoading(false)
      })
  }, [id])

  if (loading) return (
    <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center', opacity: 0.5 }}>
      Cargando equipo…
    </div>
  )

  if (error || !equipo) return (
    <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
      <p>{error ?? 'Equipo no encontrado.'}</p>
      <Link to="/equipos" style={{ marginTop: '1rem', display: 'inline-block' }}>← Volver a equipos</Link>
    </div>
  )

  const { siglas, nombre, ciudad, comunidad, pavellon, web, diaPartido, horaPartido, colores } = equipo
  const tipo    = clasi?.tipo ? TIPO_META[clasi.tipo] : null
  const diff    = clasi ? clasi.pf - clasi.pc : 0
  const mediaAnot = clasi && clasi.pj > 0 ? (clasi.pf / clasi.pj).toFixed(1) : '—'

  return (
    <main>
      {/* HERO */}
      <div
        className="equipo-page-hero"
        style={{ background: `linear-gradient(135deg, ${colores[0]} 0%, #0c0c0c 100%)` }}
      >
        <div
          className="equipo-page-hero-glow"
          style={{ background: `radial-gradient(ellipse at 75% 50%, ${colores[1]}55 0%, transparent 65%)` }}
        />
        <div className="container equipo-page-hero-inner">
          <Link to="/equipos" className="equipo-page-back">← Todos los equipos</Link>
          <div className="equipo-page-hero-body">
            <div className={`team-shield equipo-page-shield shield-${id}`}>{siglas}</div>
            <div>
              <h1 className="equipo-page-title">{nombre}</h1>
              <div className="equipo-page-location">
                <svg viewBox="0 0 16 16" fill="none" style={{ width: 14, height: 14, flexShrink: 0 }}>
                  <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6c0 3.75 4.5 8.5 4.5 8.5s4.5-4.75 4.5-8.5c0-2.485-2.015-4.5-4.5-4.5z" stroke="currentColor" strokeWidth="1.2"/>
                  <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
                </svg>
                {ciudad} · {comunidad}
              </div>
              {tipo && (
                <span
                  className="equipo-page-tipo-badge"
                  style={{ color: tipo.color, borderColor: `${tipo.color}50`, background: `${tipo.color}18` }}
                >
                  {tipo.label}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      {clasi && (
        <div className="equipo-page-stats-bar" style={{ background: colores[1] || 'var(--feb-orange)' }}>
          <div className="container equipo-page-stats-inner">
            {[
              { num: `${clasi.pos}º`, label: 'Posición'    },
              { num: clasi.pj,        label: 'Jugados'      },
              { num: clasi.pg,        label: 'Victorias'    },
              { num: clasi.pp,        label: 'Derrotas'     },
              { num: clasi.pts,       label: 'Puntos tabla' },
              { num: mediaAnot,       label: 'Pts/partido'  },
            ].map(({ num, label }) => (
              <div className="equipo-page-stat" key={label}>
                <span className="equipo-page-stat-num">{num}</span>
                <span className="equipo-page-stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BODY */}
      <section className="equipo-page-section">
        <div className="container equipo-page-grid">

          {/* INFO DEL CLUB */}
          <div>
            <div className="equipo-page-card">
              <div className="equipo-page-card-title">Información del club</div>
              <div className="equipo-detail-body">
                <div className="equipo-detail-row">
                  <svg viewBox="0 0 16 16" fill="none" className="equipo-detail-row-icon">
                    <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6c0 3.75 4.5 8.5 4.5 8.5s4.5-4.75 4.5-8.5c0-2.485-2.015-4.5-4.5-4.5z" stroke="currentColor" strokeWidth="1.2"/>
                    <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                  <span className="equipo-detail-row-label">Pabellón</span>
                  <span className="equipo-detail-row-value">{pavellon}</span>
                </div>
                <div className="equipo-detail-row">
                  <svg viewBox="0 0 16 16" fill="none" className="equipo-detail-row-icon">
                    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M8 4.5V8l2.5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="equipo-detail-row-label">Partido en casa</span>
                  <span className="equipo-detail-row-value">{diaPartido} · {horaPartido}</span>
                </div>
                <div className="equipo-detail-row">
                  <svg viewBox="0 0 16 16" fill="none" className="equipo-detail-row-icon">
                    <rect x="1.5" y="3" width="13" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M1.5 6.5h13M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  <span className="equipo-detail-row-label">Comunidad</span>
                  <span className="equipo-detail-row-value">{comunidad}</span>
                </div>
                {web && (
                  <div className="equipo-detail-row">
                    <svg viewBox="0 0 16 16" fill="none" className="equipo-detail-row-icon">
                      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M8 1.5c-1.7 2-2.5 4-2.5 6.5s.8 4.5 2.5 6.5M8 1.5c1.7 2 2.5 4 2.5 6.5S9.7 12.5 8 14.5M1.5 8h13" stroke="currentColor" strokeWidth="1.2"/>
                    </svg>
                    <span className="equipo-detail-row-label">Web oficial</span>
                    <a href={web} target="_blank" rel="noopener noreferrer" className="equipo-page-web-link">
                      {web.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* FORMA + STATS */}
          <div>
            {clasi && (
              <>
                <div className="equipo-page-card">
                  <div className="equipo-page-card-title">Últimos 5 partidos</div>
                  <div className="equipo-page-forma">
                    {clasi.forma.map((r, i) => (
                      <span key={i} className={`equipo-forma-dot equipo-forma-dot--${r}`}>
                        {r === 'w' ? 'V' : 'D'}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="equipo-page-card">
                  <div className="equipo-page-card-title">Estadísticas de temporada</div>
                  <div className="equipo-page-stat-rows">
                    <div className="equipo-page-stat-row">
                      <span className="equipo-page-stat-row-label">Puntos anotados</span>
                      <span className="equipo-page-stat-row-value">{clasi.pf}</span>
                    </div>
                    <div className="equipo-page-stat-row">
                      <span className="equipo-page-stat-row-label">Puntos recibidos</span>
                      <span className="equipo-page-stat-row-value">{clasi.pc}</span>
                    </div>
                    <div className="equipo-page-stat-row">
                      <span className="equipo-page-stat-row-label">Diferencia</span>
                      <span
                        className="equipo-page-stat-row-value"
                        style={{ color: diff >= 0 ? '#22a06b' : '#c94040' }}
                      >
                        {diff >= 0 ? '+' : ''}{diff}
                      </span>
                    </div>
                    <div className="equipo-page-stat-row">
                      <span className="equipo-page-stat-row-label">Clasificación</span>
                      <span className="equipo-page-stat-row-value">{clasi.pos}º de 17</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

        </div>
      </section>
    </main>
  )
}
