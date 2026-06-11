import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getClasificacion } from '../api/clasificacion'
import { getEquipos } from '../api/equipos'
import { getNoticias } from '../api/noticias'
import { getResultados, JORNADAS_RESULTADOS } from '../api/resultados'
import { getHorarios, JORNADAS_HORARIOS } from '../api/horarios'

const SEMIFINALES_SERIES = [
  {
    id: 'sf1',
    equipoA: { nombre: 'Movistar Estudiantes', siglas: 'EST', clase: 'shield-est', seed: 4 },
    equipoB: { nombre: 'Alimerka Oviedo',      siglas: 'OVI', clase: 'shield-ovi', seed: 6 },
    gA: 1, gB: 0, estado: 'clasificado', clasificado: 'Movistar Estudiantes',
  },
  {
    id: 'sf2',
    equipoA: { nombre: 'Leyma Coruña',           siglas: 'COR', clase: 'shield-cor', seed: 2 },
    equipoB: { nombre: 'Súper Agropal Palencia', siglas: 'PAL', clase: 'shield-pal', seed: 3 },
    gA: 1, gB: 0, estado: 'clasificado', clasificado: 'Leyma Coruña',
  },
]

const PLAYOFFS_SERIES = [
  {
    id: 'qf1',
    equipoA: { nombre: 'Movistar Estudiantes',   siglas: 'EST', clase: 'shield-est', seed: 2 },
    equipoB: { nombre: 'HLA Alicante',           siglas: 'ALI', clase: 'shield-ali', seed: 9 },
    gA: 3, gB: 0, estado: 'clasificado', clasificado: 'Movistar Estudiantes',
  },
  {
    id: 'qf2',
    equipoA: { nombre: 'Súper Agropal Palencia', siglas: 'PAL', clase: 'shield-pal', seed: 3 },
    equipoB: { nombre: 'Flexicar Fuenlabrada',   siglas: 'FUE', clase: 'shield-fue', seed: 7 },
    gA: 3, gB: 2, estado: 'clasificado', clasificado: 'Súper Agropal Palencia',
  },
  {
    id: 'qf3',
    equipoA: { nombre: 'Leyma Coruña',           siglas: 'COR', clase: 'shield-cor', seed: 2 },
    equipoB: { nombre: 'Hestia Menorca',         siglas: 'MEN', clase: 'shield-men', seed: 8 },
    gA: 3, gB: 1, estado: 'clasificado', clasificado: 'Leyma Coruña',
  },
  {
    id: 'qf4',
    equipoA: { nombre: 'Inveready Gipuzkoa',     siglas: 'GIP', clase: 'shield-gip', seed: 5 },
    equipoB: { nombre: 'Alimerka Oviedo',        siglas: 'OVI', clase: 'shield-ovi', seed: 6 },
    gA: 1, gB: 3, estado: 'clasificado', clasificado: 'Alimerka Oviedo',
  },
]

export default function PrimeraFebDemo() {
  const [clasificacion, setClasificacion] = useState([])
  const [loadingClasificacion, setLoadingClasificacion] = useState(true)
  const [vistaClasificacion, setVistaClasificacion] = useState('tabla')

  const [equipos, setEquipos] = useState([])
  const [loadingEquipos, setLoadingEquipos] = useState(true)

  const [noticias, setNoticias] = useState([])
  const [loadingNoticias, setLoadingNoticias] = useState(true)

  const [jornadaResultados, setJornadaResultados] = useState('J4-Playoffs')
  const [resultados, setResultados] = useState(null)
  const [loadingResultados, setLoadingResultados] = useState(true)

  const [jornadaHorarios, setJornadaHorarios] = useState('J5-Playoffs')
  const [horarios, setHorarios] = useState(null)
  const [loadingHorarios, setLoadingHorarios] = useState(true)

  useEffect(() => {
    getClasificacion().then((data) => { setClasificacion(data); setLoadingClasificacion(false) })
    getEquipos().then((data) => { setEquipos(data); setLoadingEquipos(false) })
    getNoticias().then((data) => { setNoticias(data); setLoadingNoticias(false) })
  }, [])

  useEffect(() => {
    setLoadingResultados(true)
    getResultados(jornadaResultados).then((data) => { setResultados(data); setLoadingResultados(false) })
  }, [jornadaResultados])

  useEffect(() => {
    setLoadingHorarios(true)
    getHorarios(jornadaHorarios).then((data) => { setHorarios(data); setLoadingHorarios(false) })
  }, [jornadaHorarios])


  return (
    <main>
      {/* HERO */}
      <div className="hero">
        <div className="hero-bg"></div>
        <div className="hero-accent"></div>
        <div className="hero-grid-lines"></div>

        <div className="hero-content">
          <div className="hero-badge">Play-offs 2025/26 - Final Four</div>
          <h1 className="hero-title">
            La segunda<br />
            <em>gran liga</em><br />
            del baloncesto
          </h1>
          <p className="hero-subtitle">
            Toda la información de la Primera FEB en un solo lugar.
            Clasificaciones, resultados, estadísticas y noticias
            de los 17 equipos de la competición.
          </p>
          <div className="hero-actions">
            <a href="#resultados" className="btn-primary">Ver resultados</a>
            <a href="#clasificacion" className="btn-ghost">Clasificación</a>
            <a href="#noticias" className="btn-ghost">Noticias</a>
          </div>
        </div>

        <div className="hero-panel">
          <div className="panel-label">FINAL FOUR - Play-offs - 06-07/06/2026</div>

          <div className="live-card">
            <div className="live-jornada flex flex-row-reverse">
              <span className="live-badge">CLASIFICADO</span>
              <span className="live-jornada-text">Final Four · Semifinal · 06/06/2026</span>
            </div>
            <div className="match-row">
              <span className="team-name">Leyma Coruña</span>
              <div className="score-box score-box-dim">
                <span>92</span>
                <span className="score-sep">–</span>
                <span>81</span>
              </div>
              <span className="team-name away">S. Agropal Palencia</span>
            </div>
            <div className="match-time">Coruña pasa a la Final</div>
          </div>

          <div className="live-card">
            <div className="live-jornada flex flex-row-reverse">
              <span className="live-badge">CLASIFICADO</span>
              <span className="live-jornada-text">Final Four · Semifinal · 06/06/2026</span>
            </div>
            <div className="match-row">
              <span className="team-name">Movistar Estudiantes</span>
              <div className="score-box score-box-dim">
                <span>79</span>
                <span className="score-sep">–</span>
                <span>71</span>
              </div>
              <span className="team-name away">Alimerka Oviedo</span>
            </div>
            <div className="match-time">Estudiantes pasa a la Final</div>
          </div>

          <Link to="/partidos/final4-final-2026" className="live-card featured">
            <div className="live-jornada flex flex-row-reverse">
              <span className="live-badge">CAMPEÓN</span>
              <span className="live-jornada-text">Final Four · Final · 07/06/2026</span>
            </div>
            <div className="match-row">
              <span className="team-name">Movistar Estudiantes</span>
              <div className="score-box score-box-dim">
                <span>97</span>
                <span className="score-sep">–</span>
                <span>100</span>
              </div>
              <span className="team-name away">Leyma Coruña</span>
            </div>
            <div className="match-time">¡Leyma Coruña asciende a la ACB! · MVP: Jorgensen</div>
          </Link>
        </div>
      </div>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-track">
          <span className="ticker-item">FINAL FOUR Semifinal 06/06 - Leyma Coruña 92 – 81 Súper Agropal Palencia - CORUÑA PASA A LA FINAL</span>
          <span className="ticker-item">FINAL FOUR Semifinal 06/06 - Movistar Estudiantes 79 – 71 Alimerka Oviedo - ESTUDIANTES PASA A LA FINAL</span>
          <span className="ticker-item">FINAL FOUR Final 07/06 - Movistar Estudiantes 97 – 100 Leyma Coruña - ¡¡LEYMA CORUÑA CAMPEÓN!! ASCIENDE A LA ACB</span>
          <span className="ticker-item">MVP Final Four - Paul Jorgensen (Leyma Coruña) - 26 puntos en la final con remontada épica</span>
          <span className="ticker-item">FINAL FOUR Semifinal 06/06 - Leyma Coruña 92 – 81 Súper Agropal Palencia - CORUÑA PASA A LA FINAL</span>
          <span className="ticker-item">FINAL FOUR Semifinal 06/06 - Movistar Estudiantes 79 – 71 Alimerka Oviedo - ESTUDIANTES PASA A LA FINAL</span>
          <span className="ticker-item">FINAL FOUR Final 07/06 - Movistar Estudiantes 97 – 100 Leyma Coruña - ¡¡LEYMA CORUÑA CAMPEÓN!! ASCIENDE A LA ACB</span>
          <span className="ticker-item">MVP Final Four - Paul Jorgensen (Leyma Coruña) - 26 puntos en la final con remontada épica</span>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="stats-bar">
        <div className="stats-bar-inner">
          <div className="stat-item">
            <div className="stat-num">17</div>
            <div className="stat-label">Equipos</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">272</div>
            <div className="stat-label">Partidos</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">306</div>
            <div className="stat-label">Jugadores registrados</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">34</div>
            <div className="stat-label">Jornadas</div>
          </div>
        </div>
      </div>

      {/* CLASIFICACION */}
      <section className="clasificacion-section" id="clasificacion">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Clasifi<span>cación</span></h2>
              <p className="section-sub">Temporada 2025/26 - Actualizado tras J.34</p>
            </div>
            <div className="clasificacion-tabs">
              <button
                className={`clasificacion-tab${vistaClasificacion === 'tabla' ? ' active' : ''}`}
                onClick={() => setVistaClasificacion('tabla')}
              >
                Tabla
              </button>
              <button
                className={`clasificacion-tab${vistaClasificacion === 'playoffs' ? ' active' : ''}`}
                onClick={() => setVistaClasificacion('playoffs')}
              >
                Play-offs
              </button>
            </div>
          </div>
          {/* añadir link*/}
          {vistaClasificacion === 'tabla' ? (
            <div className="tabla-wrapper">
              <table>
                <thead>
                  <tr>
                    <th className="w-12">#</th>
                    <th>Equipo</th>
                    <th>PJ</th>
                    <th>PG</th>
                    <th>PP</th>
                    <th>PF</th>
                    <th>PC</th>
                    <th>Forma</th>
                    <th>PTS</th>
                  </tr>
                </thead>
                <tbody>
                  {loadingClasificacion ? (
                    <tr>
                      <td colSpan={9} style={{ textAlign: 'center', padding: '1.5rem', opacity: 0.5 }}>
                        Cargando clasificación…
                      </td>
                    </tr>
                  ) : (
                    clasificacion.map((equipo) => (
                      <tr key={equipo.pos} className={equipo.tipo ?? ''}>
                        <td>
                          <div className={['pos-badge', equipo.badgeVariant].filter(Boolean).join(' ')}>
                            {equipo.pos}
                          </div>
                        </td>
                        <td>
                          <Link to={`/equipos/${equipo.equipoId}`} className="clasi-team-link">
                            {equipo.nombre}
                          </Link>
                        </td>
                        <td>{equipo.pj}</td>
                        <td>{equipo.pg}</td>
                        <td>{equipo.pp}</td>
                        <td>{equipo.pf.toLocaleString('es-ES')}</td>
                        <td>{equipo.pc.toLocaleString('es-ES')}</td>
                        <td>
                          <div className="form-dots">
                            {equipo.forma.map((r, i) => (
                              <div key={i} className={`dot ${r}`}></div>
                            ))}
                          </div>
                        </td>
                        <td className="pts-cell">{equipo.pts}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <div className="table-legend">
                <span className="table-legend-item">
                  <span className="table-legend-dot legend-dot-promotion"></span> Ascenso ACB
                </span>
                <span className="table-legend-item">
                  <span className="table-legend-dot legend-dot-playoff"></span> Playoff ascenso
                </span>
                <span className="table-legend-item">
                  <span className="table-legend-dot legend-dot-relegation"></span> Descenso
                </span>
              </div>
            </div>
          ) : (
            <div className="playoffs-bracket">
              <div className="playoffs-ronda-titulo">Cuartos de Final - Al mejor de 5</div>
              <div className="playoffs-grid">
                {PLAYOFFS_SERIES.map((serie) => (
                  <div key={serie.id} className={`playoff-serie${serie.estado === 'clasificado' ? ' clasificado' : ''}`}>
                    {serie.estado === 'clasificado' && (
                      <div className="playoff-serie-badge">Clasificado</div>
                    )}
                    {serie.estado === 'en_curso' && (
                      <div className="playoff-serie-badge en-curso">En curso</div>
                    )}
                    <div className={`playoff-equipo${serie.gA > serie.gB ? ' ganando' : ''}`}>
                      <div className={`team-shield ${serie.equipoA.clase}`}>{serie.equipoA.siglas}</div>
                      <span className="playoff-equipo-nombre">{serie.equipoA.nombre}</span>
                      <span className="playoff-seed">({serie.equipoA.seed}º)</span>
                      <span className={`playoff-victorias${serie.gA > serie.gB ? ' lider' : ''}`}>{serie.gA}</span>
                    </div>
                    <div className={`playoff-equipo${serie.gB > serie.gA ? ' ganando' : ''}`}>
                      <div className={`team-shield ${serie.equipoB.clase}`}>{serie.equipoB.siglas}</div>
                      <span className="playoff-equipo-nombre">{serie.equipoB.nombre}</span>
                      <span className="playoff-seed">({serie.equipoB.seed}º)</span>
                      <span className={`playoff-victorias${serie.gB > serie.gA ? ' lider' : ''}`}>{serie.gB}</span>
                    </div>
                    {serie.clasificado && (
                      <div className="playoff-clasificado-label">✓ {serie.clasificado} pasa a semis</div>
                    )}
                  </div>
                ))}
              </div>
              <div className="playoffs-proximas-rondas">
                <div>
                  <div className="playoffs-ronda-titulo" style={{ marginBottom: '12px' }}>Semifinales · 6 jun</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {SEMIFINALES_SERIES.map(serie => (
                      <div key={serie.id} className="playoff-serie">
                        <div className={`playoff-equipo${serie.gA > serie.gB ? ' ganando' : ''}`}>
                          <div className={`team-shield ${serie.equipoA.clase}`} style={{ fontSize: '9px', width: '28px', height: '28px', flexShrink: 0 }}>{serie.equipoA.siglas}</div>
                          <span className="playoff-equipo-nombre">{serie.equipoA.nombre}</span>
                          <span className="playoff-seed">({serie.equipoA.seed}º)</span>
                          <span className={`playoff-victorias${serie.gA > serie.gB ? ' lider' : ''}`}>{serie.gA}</span>
                        </div>
                        <div className={`playoff-equipo${serie.gB > serie.gA ? ' ganando' : ''}`}>
                          <div className={`team-shield ${serie.equipoB.clase}`} style={{ fontSize: '9px', width: '28px', height: '28px', flexShrink: 0 }}>{serie.equipoB.siglas}</div>
                          <span className="playoff-equipo-nombre">{serie.equipoB.nombre}</span>
                          <span className="playoff-seed">({serie.equipoB.seed}º)</span>
                          <span className={`playoff-victorias${serie.gB > serie.gA ? ' lider' : ''}`}>{serie.gB}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="playoffs-ronda-titulo" style={{ marginBottom: '12px' }}>Final · 7 jun</div>
                  <Link to="/partidos/final4-final-2026" style={{ textDecoration: 'none' }}>
                    <div className="playoff-serie clasificado" style={{ cursor: 'pointer' }}>
                      <div className="playoff-serie-badge">¡Campeón!</div>
                      <div className="playoff-equipo">
                        <div className="team-shield shield-est" style={{ fontSize: '9px', width: '28px', height: '28px', flexShrink: 0 }}>EST</div>
                        <span className="playoff-equipo-nombre">Movistar Estudiantes</span>
                        <span className="playoff-victorias">0</span>
                      </div>
                      <div className="playoff-equipo ganando">
                        <div className="team-shield shield-cor" style={{ fontSize: '9px', width: '28px', height: '28px', flexShrink: 0 }}>COR</div>
                        <span className="playoff-equipo-nombre">Leyma Coruña</span>
                        <span className="playoff-victorias lider">1</span>
                      </div>
                      <div className="playoff-clasificado-label">🏆 Leyma Coruña asciende a la ACB</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* RESULTADOS */}
      <section id="resultados">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Resul<span>tados</span></h2>
              <p className="section-sub">
                {resultados ? resultados.fecha : ''}
              </p>
            </div>
            <div className="jornada-selector-wrap">
              <label className="jornada-selector-label" htmlFor="sel-resultados">Jornada</label>
              <select
                id="sel-resultados"
                className="jornada-selector"
                value={jornadaResultados}
                onChange={(e) => setJornadaResultados(e.target.value)}
              >
                {JORNADAS_RESULTADOS.map((j) => (
                  <option key={j.key} value={j.key}>{j.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="partidos-grid">
            {loadingResultados ? (
              <div className="partidos-loading">Cargando resultados…</div>
            ) : !resultados ? (
              <div className="partidos-loading">No hay datos disponibles.</div>
            ) : (
              resultados.partidos.map((p, i) => {
                const localGana = p.ptsL > p.ptsV
                return (
                  <Link to="/partidos/menorca-coruna-j3-2026" className="partido-card" key={i}>
                    <div className="partido-meta">
                      <span className="partido-jornada">{resultados.label}</span>
                      <span className="partido-estado estado-finalizado">Final</span>
                    </div>
                    <div className="partido-teams">
                      <div className="partido-team">
                        <div className="team-shield shield-cor" style={{ fontSize: '9px' }}>
                          {p.local.substring(0, 3).toUpperCase()}
                        </div>
                        <span className="partido-team-name">{p.local}</span>
                        <span className={`partido-score ${localGana ? 'winner' : 'loser'}`}>{p.ptsL}</span>
                      </div>
                      <div className="partido-team">
                        <div className="team-shield shield-gip" style={{ fontSize: '9px' }}>
                          {p.visitante.substring(0, 3).toUpperCase()}
                        </div>
                        <span className="partido-team-name">{p.visitante}</span>
                        <span className={`partido-score ${!localGana ? 'winner' : 'loser'}`}>{p.ptsV}</span>
                      </div>
                    </div>
                    <div className="partido-footer">
                      <span>{p.pista}</span>
                      <span>{p.hora}</span>
                    </div>
                  </Link>
                )
              })
            )}
          </div>
        </div>
      </section>

      {/* HORARIOS */}
      <section id="horarios" className="horarios-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Hora<span>rios</span></h2>
              <p className="section-sub">
                {horarios ? horarios.fecha : ''}
              </p>
            </div>
            <div className="jornada-selector-wrap">
              <label className="jornada-selector-label" htmlFor="sel-horarios">Jornada</label>
              <select
                id="sel-horarios"
                className="jornada-selector"
                value={jornadaHorarios}
                onChange={(e) => setJornadaHorarios(e.target.value)}
              >
                {JORNADAS_HORARIOS.map((j) => (
                  <option key={j.key} value={j.key}>{j.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="partidos-grid">
            {loadingHorarios ? (
              <div className="partidos-loading">Cargando horarios…</div>
            ) : !horarios ? (
              <div className="partidos-loading">No hay datos disponibles.</div>
            ) : (
              horarios.partidos.map((p, i) => (
                <div className="partido-card" key={i}>
                  <div className="partido-meta">
                    <span className="partido-jornada">{horarios.label}</span>
                    <span className="partido-estado estado-proximo">Próximo</span>
                  </div>
                  {p.serie && (
                    <div className="partido-serie-estado">Serie - {p.serie}</div>
                  )}
                  <div className="partido-teams">
                    <div className="partido-team">
                      <div className="team-shield shield-cor" style={{ fontSize: '9px' }}>
                        {p.local.substring(0, 3).toUpperCase()}
                      </div>
                      <span className="partido-team-name">{p.local}</span>
                      <span className="partido-score upcoming">–</span>
                    </div>
                    <div className="partido-team">
                      <div className="team-shield shield-gip" style={{ fontSize: '9px' }}>
                        {p.visitante.substring(0, 3).toUpperCase()}
                      </div>
                      <span className="partido-team-name">{p.visitante}</span>
                      <span className="partido-score upcoming">–</span>
                    </div>
                  </div>
                  <div className="partido-footer">
                    <span>{p.pista}</span>
                    <span>{p.hora}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* NOTICIAS */}
      <section id="noticias" className="noticias-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Últimas <span>Noticias</span></h2>
              <p className="section-sub">Actualidad de la Primera FEB</p>
            </div>
            <a href="#" className="see-all">Todas las noticias</a>
          </div>

          <div className="noticias-grid">
            {loadingNoticias ? (
              <p style={{ opacity: 0.5 }}>Cargando noticias…</p>
            ) : noticias.length === 0 ? (
              <p style={{ opacity: 0.5 }}>No hay noticias publicadas.</p>
            ) : (
              <>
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
                    <h3 className="noticia-title">{noticias[0].titulo}</h3>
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
              </>
            )}
          </div>
        </div>
      </section>

      {/* EQUIPOS */}
      <section id="equipos" className="equipos-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Los <span>Equipos</span></h2>
              <p className="section-sub">17 equipos - Temporada 2025/26</p>
            </div>
            <a href="#" className="see-all">Todos los equipos</a>
          </div>
          <div className="equipos-scroll">
            {loadingEquipos ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '1.5rem', opacity: 0.5 }}>
                Cargando equipos…
              </div>
            ) : (
              equipos.map((equipo) => (
                <a href="#" key={equipo.id} className="equipo-card">
                  <div className={`equipo-shield shield-${equipo.id}`}>{equipo.siglas}</div>
                  <span className="equipo-name">{equipo.nombre}</span>
                </a>
              ))
            )}
          </div>
        </div>
      </section>

    </main>
  )
}
