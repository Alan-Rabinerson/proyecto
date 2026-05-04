import { useEffect, useState } from 'react'
import { getClasificacion } from '../api/clasificacion'
import { getEquipos } from '../api/equipos'

export default function PrimeraFebDemo() {
  const [clasificacion, setClasificacion] = useState([])
  const [loadingClasificacion, setLoadingClasificacion] = useState(true)
  const [equipos, setEquipos] = useState([])
  const [loadingEquipos, setLoadingEquipos] = useState(true)

  useEffect(() => {
    getClasificacion().then((data) => {
      setClasificacion(data)
      setLoadingClasificacion(false)
    })
    getEquipos().then((data) => {
      setEquipos(data)
      setLoadingEquipos(false)
    })
  }, [])

  useEffect(() => {
    let score = 82
    const interval = setInterval(() => {
      const scoreEls = document.querySelectorAll('.score-box span:first-child')
      if (scoreEls.length > 0 && Math.random() > 0.7) {
        score += [1, 2, 3][Math.floor(Math.random() * 3)]
        scoreEls[0].textContent = String(score)
      }
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  return (
    <main>
      {/* HERO */}
      <div className="hero">
        <div className="hero-bg"></div>
        <div className="hero-accent"></div>
        <div className="hero-grid-lines"></div>

        <div className="hero-content">
          <div className="hero-badge">Temporada 2025/26 en directo</div>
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
            <a href="#partidos" className="btn-primary">Ver partidos</a>
            <a href="#clasificacion" className="btn-ghost">Clasificación</a>
          </div>
        </div>

        <div className="hero-panel">
          <div className="panel-label">🔴 En directo — J.30</div>

          <div className="live-card featured">
            <div className="live-jornada">
              Jornada 30
              <span className="live-badge">LIVE 4T · 3'</span>
            </div>
            <div className="match-row">
              <span className="team-name">Leyma Coruña</span>
              <div className="score-box">
                <span>82</span>
                <span className="score-sep">–</span>
                <span>74</span>
              </div>
              <span className="team-name away">Monbus Obradoiro</span>
            </div>
            <div className="match-time">Coliseum A Coruña · 18:30</div>
          </div>

          <div className="live-card">
            <div className="live-jornada">Jornada 29</div>
            <div className="match-row">
              <span className="team-name">Movistar Estudiantes</span>
              <div className="score-box score-box-dim">
                <span>89</span>
                <span className="score-sep">–</span>
                <span>82</span>
              </div>
              <span className="team-name away">HLA Alicante</span>
            </div>
            <div className="match-time">Finalizado</div>
          </div>

          <div className="live-card">
            <div className="live-jornada">Jornada 30</div>
            <div className="match-row">
              <span className="team-name">Flexicar Fuenlabrada</span>
              <div className="score-box score-box-muted">
                <span className="score-box-time">20:00</span>
              </div>
              <span className="team-name away">Caja Rural Zamora</span>
            </div>
            <div className="match-time">Mañana · Pab. Fernando Martín</div>
          </div>
        </div>
      </div>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-track">
          <span className="ticker-item">Leyma Coruña 82 – 74 Monbus Obradoiro · EN DIRECTO</span>
          <span className="ticker-item">Movistar Estudiantes 89 – 82 HLA Alicante · FINAL</span>
          <span className="ticker-item">Fuenlabrada 77 – 69 Hestia Menorca · FINAL</span>
          <span className="ticker-item">Coruña sigue líder con 27 victorias · J.30</span>
          <span className="ticker-item">S. Agropal Palencia 92 – 81 Inveready Gipuzkoa · FINAL</span>
          <span className="ticker-item">Leyma Coruña 82 – 74 Monbus Obradoiro · EN DIRECTO</span>
          <span className="ticker-item">Movistar Estudiantes 89 – 82 HLA Alicante · FINAL</span>
          <span className="ticker-item">Fuenlabrada 77 – 69 Hestia Menorca · FINAL</span>
          <span className="ticker-item">Coruña sigue líder con 27 victorias · J.30</span>
          <span className="ticker-item">S. Agropal Palencia 92 – 81 Inveready Gipuzkoa · FINAL</span>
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
              <p className="section-sub">Temporada 2025/26 · Actualizado tras J.29</p>
            </div>
            <a href="#" className="see-all">Ver tabla completa</a>
          </div>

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
                      <td>{equipo.nombre}</td>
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
        </div>
      </section>

      {/* PARTIDOS */}
      <section id="partidos">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Últimos <span>Partidos</span></h2>
              <p className="section-sub">Jornadas 29 – 30 · Temporada 2025/26</p>
            </div>
            <a href="#" className="see-all">Calendario completo</a>
          </div>

          <div className="partidos-grid">

            <div className="partido-card">
              <div className="partido-meta">
                <span className="partido-jornada">J.30</span>
                <span className="partido-estado estado-live">🔴 En directo</span>
              </div>
              <div className="partido-teams">
                <div className="partido-team">
                  <div className="team-shield shield-cor">COR</div>
                  <span className="partido-team-name">Leyma Coruña</span>
                  <span className="partido-score winner">82</span>
                </div>
                <div className="partido-team">
                  <div className="team-shield shield-obr">OBR</div>
                  <span className="partido-team-name">Monbus Obradoiro</span>
                  <span className="partido-score loser">74</span>
                </div>
              </div>
              <div className="partido-footer">
                <span>Coliseum · A Coruña</span>
                <span>4.º cuarto · 3'</span>
              </div>
            </div>

            <div className="partido-card">
              <div className="partido-meta">
                <span className="partido-jornada">J.29</span>
                <span className="partido-estado estado-finalizado">Final</span>
              </div>
              <div className="partido-teams">
                <div className="partido-team">
                  <div className="team-shield shield-est">EST</div>
                  <span className="partido-team-name">Movistar Estudiantes</span>
                  <span className="partido-score winner">89</span>
                </div>
                <div className="partido-team">
                  <div className="team-shield shield-ali">ALI</div>
                  <span className="partido-team-name">HLA Alicante</span>
                  <span className="partido-score loser">82</span>
                </div>
              </div>
              <div className="partido-footer">
                <span>WiZink Center · Madrid</span>
                <span>Dom 20/04 · 18:00</span>
              </div>
            </div>

            <div className="partido-card">
              <div className="partido-meta">
                <span className="partido-jornada">J.29</span>
                <span className="partido-estado estado-finalizado">Final</span>
              </div>
              <div className="partido-teams">
                <div className="partido-team">
                  <div className="team-shield shield-fue">FUE</div>
                  <span className="partido-team-name">Flexicar Fuenlabrada</span>
                  <span className="partido-score winner">77</span>
                </div>
                <div className="partido-team">
                  <div className="team-shield shield-men">MEN</div>
                  <span className="partido-team-name">Hestia Menorca</span>
                  <span className="partido-score loser">69</span>
                </div>
              </div>
              <div className="partido-footer">
                <span>Pab. Fernando Martín · Madrid</span>
                <span>Sáb 19/04 · 19:30</span>
              </div>
            </div>

            <div className="partido-card">
              <div className="partido-meta">
                <span className="partido-jornada">J.29</span>
                <span className="partido-estado estado-finalizado">Final</span>
              </div>
              <div className="partido-teams">
                <div className="partido-team">
                  <div className="team-shield shield-pal">PAL</div>
                  <span className="partido-team-name">S. Agropal Palencia</span>
                  <span className="partido-score winner">92</span>
                </div>
                <div className="partido-team">
                  <div className="team-shield shield-gip">GIP</div>
                  <span className="partido-team-name">Inveready Gipuzkoa</span>
                  <span className="partido-score loser">81</span>
                </div>
              </div>
              <div className="partido-footer">
                <span>Pab. Municipal · Palencia</span>
                <span>Sáb 19/04 · 17:00</span>
              </div>
            </div>

            <div className="partido-card">
              <div className="partido-meta">
                <span className="partido-jornada">J.30</span>
                <span className="partido-estado estado-proximo">Próximo</span>
              </div>
              <div className="partido-teams">
                <div className="partido-team">
                  <div className="team-shield shield-zam">ZAM</div>
                  <span className="partido-team-name">Caja Rural Zamora</span>
                  <span className="partido-score upcoming">–</span>
                </div>
                <div className="partido-team">
                  <div className="team-shield shield-ovi">OVI</div>
                  <span className="partido-team-name">Alimerka Oviedo</span>
                  <span className="partido-score upcoming">–</span>
                </div>
              </div>
              <div className="partido-footer">
                <span>Pab. Ángel Nieto · Zamora</span>
                <span>Dom 27/04 · 18:00</span>
              </div>
            </div>

            <div className="partido-card">
              <div className="partido-meta">
                <span className="partido-jornada">J.30</span>
                <span className="partido-estado estado-proximo">Próximo</span>
              </div>
              <div className="partido-teams">
                <div className="partido-team">
                  <div className="team-shield shield-bur">BUR</div>
                  <span className="partido-team-name">Tizona Burgos</span>
                  <span className="partido-score upcoming">–</span>
                </div>
                <div className="partido-team">
                  <div className="team-shield shield-our">OUR</div>
                  <span className="partido-team-name">Cloud.Gal Ourense</span>
                  <span className="partido-score upcoming">–</span>
                </div>
              </div>
              <div className="partido-footer">
                <span>Col. Marcelino Camacho · Burgos</span>
                <span>Dom 27/04 · 20:00</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EQUIPOS */}
      <section id="equipos" className="equipos-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Los <span>Equipos</span></h2>
              <p className="section-sub">17 equipos · Temporada 2025/26</p>
            </div>
            <a href="#" className="see-all">Todos los equipos</a>
          </div>
          <div className="equipos-scroll">
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-cor">COR</div>
              <span className="equipo-name">Leyma Coruña</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-obr">OBR</div>
              <span className="equipo-name">Monbus Obradoiro</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-pal">PAL</div>
              <span className="equipo-name">S. Agropal Palencia</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-est">EST</div>
              <span className="equipo-name">Movistar Estudiantes</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-gip">GIP</div>
              <span className="equipo-name">Inveready Gipuzkoa</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-ovi">OVI</div>
              <span className="equipo-name">Alimerka Oviedo</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-fue">FUE</div>
              <span className="equipo-name">Flexicar Fuenlabrada</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-men">MEN</div>
              <span className="equipo-name">Hestia Menorca</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-ali">ALI</div>
              <span className="equipo-name">HLA Alicante</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-zam">ZAM</div>
              <span className="equipo-name">Caja Rural Zamora</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-can">CAN</div>
              <span className="equipo-name">G. Alega Cantabria</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-our">OUR</div>
              <span className="equipo-name">Cloud.Gal Ourense</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-mal">MAL</div>
              <span className="equipo-name">Fibwi Mallorca</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-car">CAR</div>
              <span className="equipo-name">FC Cartagena</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-bur">BUR</div>
              <span className="equipo-name">Tizona Burgos</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-mel">MEL</div>
              <span className="equipo-name">Melilla Ciudad Dep.</span>
            </a>
            <a href="#" className="equipo-card">
              <div className="equipo-shield shield-pmr">PMR</div>
              <span className="equipo-name">Palmer Basket</span>
            </a>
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

            <div className="noticia-featured">
              <div className="noticia-img">
                <div className="noticia-img-placeholder">🏀</div>
                <div className="noticia-img-overlay"></div>
                <span className="noticia-cat">Jornada 30</span>
              </div>
              <div className="noticia-body">
                <h3 className="noticia-title">Leyma Coruña golpea en la cima y se acerca al ascenso directo ante un luchador Obradoiro</h3>
                <p className="noticia-excerpt">Los gallegos protagonizan el choque del liderato en una J.30 que deja a Coruña a solo dos victorias de sellar el billete directo a la ACB. La afición del Coliseum vivió un partido de máxima tensión en los últimos minutos.</p>
                <div className="noticia-meta">
                  <span>Por Redacción FEB</span>
                  <span>23 de abril de 2026</span>
                </div>
              </div>
            </div>

            <div className="noticias-list">
              <div className="noticia-small">
                <div className="noticia-small-img">📊</div>
                <div className="noticia-small-body">
                  <div className="noticia-small-cat">Estadísticas</div>
                  <div className="noticia-small-title">Granger firma 28 puntos en la victoria de Estudiantes ante HLA Alicante</div>
                  <div className="noticia-small-date">20 abr 2026</div>
                </div>
              </div>
              <div className="noticia-small">
                <div className="noticia-small-img">🏆</div>
                <div className="noticia-small-body">
                  <div className="noticia-small-cat">Competición</div>
                  <div className="noticia-small-title">La FEB confirma el formato del playoff de ascenso a la ACB para junio de 2026</div>
                  <div className="noticia-small-date">19 abr 2026</div>
                </div>
              </div>
              <div className="noticia-small">
                <div className="noticia-small-img">📝</div>
                <div className="noticia-small-body">
                  <div className="noticia-small-cat">Resultados</div>
                  <div className="noticia-small-title">Fuenlabrada suma su tercera victoria seguida y se afianza en puestos de playoff</div>
                  <div className="noticia-small-date">19 abr 2026</div>
                </div>
              </div>
              <div className="noticia-small">
                <div className="noticia-small-img">🎙️</div>
                <div className="noticia-small-body">
                  <div className="noticia-small-cat">Entrevista</div>
                  <div className="noticia-small-title">"Pelearemos hasta el final para mantenernos en Primera FEB" — técnico de Tizona Burgos</div>
                  <div className="noticia-small-date">18 abr 2026</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}
