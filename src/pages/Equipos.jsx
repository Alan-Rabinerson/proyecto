import { useEffect, useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { getEquipos } from '../api/equipos'

const COMUNIDADES = [
  'Todas',
  'Castilla y León',
  'Galicia',
  'Islas Baleares',
  'Madrid',
  'Asturias',
  'País Vasco',
  'Cantabria',
  'Comunidad Valenciana',
  'Región de Murcia',
  'Melilla',
]

const DIA_ORDER = { 'Viernes': 0, 'Sábado': 1, 'Domingo': 2 }

export default function Equipos() {
  const [equipos, setEquipos]     = useState([])
  const [loading, setLoading]     = useState(true)
  const [filtro, setFiltro]       = useState('Todas')
  const [busqueda, setBusqueda]   = useState('')
  const [orden, setOrden]         = useState('nombre')

  useEffect(() => {
    getEquipos().then(data => { setEquipos(data); setLoading(false) })
  }, [])

  const filtered = useMemo(() => {
    let result = [...equipos]
    if (filtro !== 'Todas') result = result.filter(e => e.comunidad === filtro)
    if (busqueda.trim()) {
      const q = busqueda.toLowerCase()
      result = result.filter(e =>
        e.nombre.toLowerCase().includes(q) ||
        e.ciudad.toLowerCase().includes(q) ||
        e.comunidad.toLowerCase().includes(q)
      )
    }
    if (orden === 'nombre') result.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
    if (orden === 'ciudad') result.sort((a, b) => a.ciudad.localeCompare(b.ciudad, 'es'))
    if (orden === 'dia') result.sort((a, b) => (DIA_ORDER[a.diaPartido] ?? 9) - (DIA_ORDER[b.diaPartido] ?? 9))
    return result
  }, [equipos, filtro, busqueda, orden])

  const comunidadesDisponibles = useMemo(() => {
    const set = new Set(equipos.map(e => e.comunidad))
    return COMUNIDADES.filter(c => c === 'Todas' || set.has(c))
  }, [equipos])

  return (
    <main>
      {/* HERO */}
      <div className="equipos-hero">
        <div className="equipos-hero-bg" />
        <div className="container equipos-hero-inner">
          <div className="equipos-hero-badge">Temporada 2025/26 - 17 equipos</div>
          <h1 className="equipos-hero-title">
            Equipos <span>Primera FEB</span>
          </h1>
          <p className="equipos-hero-sub">
            Todos los clubes que compiten en la Segunda División del baloncesto español
          </p>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="equipos-stats-bar">
        <div className="container equipos-stats-inner">
          <div className="equipo-stat-item">
            <span className="equipo-stat-num">{equipos.length}</span>
            <span className="equipo-stat-label">Equipos</span>
          </div>
          <div className="equipo-stat-item">
            <span className="equipo-stat-num">
              {new Set(equipos.map(e => e.comunidad)).size}
            </span>
            <span className="equipo-stat-label">Comunidades</span>
          </div>
          <div className="equipo-stat-item">
            <span className="equipo-stat-num">34</span>
            <span className="equipo-stat-label">Jornadas</span>
          </div>
          <div className="equipo-stat-item">
            <span className="equipo-stat-num">2</span>
            <span className="equipo-stat-label">Ascensos ACB</span>
          </div>
        </div>
      </div>

      {/* MAIN SECTION */}
      <section className="equipos-main-section">
        <div className="container">

          {/* CONTROLS */}
          <div className="equipos-controls">
            <div className="equipos-controls-left">
              <div className="equipos-search-wrap">
                <svg className="equipos-search-icon" viewBox="0 0 20 20" fill="none">
                  <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M14 14l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <input
                  className="equipos-search"
                  type="text"
                  placeholder="Buscar equipo o ciudad…"
                  value={busqueda}
                  onChange={e => setBusqueda(e.target.value)}
                />
              </div>
            </div>
            <div className="equipos-controls-right">
              <span className="equipos-controls-label">Ordenar:</span>
              <div className="equipos-orden-btns">
                <button className={`filter-btn${orden === 'nombre' ? ' active' : ''}`} onClick={() => setOrden('nombre')}>Nombre</button>
                <button className={`filter-btn${orden === 'ciudad' ? ' active' : ''}`} onClick={() => setOrden('ciudad')}>Ciudad</button>
                <button className={`filter-btn${orden === 'dia' ? ' active' : ''}`} onClick={() => setOrden('dia')}>Día partido</button>
              </div>
            </div>
          </div>

          {/* COMUNIDAD FILTERS */}
          <div className="equipos-filtros">
            {comunidadesDisponibles.map(c => (
              <button
                key={c}
                className={`equipos-filtro-btn${filtro === c ? ' active' : ''}`}
                onClick={() => setFiltro(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* RESULTS COUNT */}
          {!loading && (
            <div className="equipos-count">
              {filtered.length === equipos.length
                ? `${equipos.length} equipos`
                : `${filtered.length} de ${equipos.length} equipos`}
            </div>
          )}

          {/* GRID */}
          {loading ? (
            <div className="equipos-loading">
              <div className="equipos-loading-dots">
                <span /><span /><span />
              </div>
              Cargando equipos…
            </div>
          ) : filtered.length === 0 ? (
            <div className="equipos-empty">
              No se encontraron equipos con ese filtro.
            </div>
          ) : (
            <div className="equipos-grid">
              {filtered.map(eq => (
                <EquipoCard key={eq.id} equipo={eq} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

function EquipoCard({ equipo }) {
  const { id, siglas, nombre, ciudad, comunidad, pavellon, web, diaPartido, horaPartido } = equipo

  return (
    <Link to={`/equipos/${id}`} className="equipo-detail-card" style={{ cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
      <div className="equipo-detail-top">
        <div className={`team-shield equipo-detail-shield shield-${id}`}>
          {siglas}
        </div>
        <div className="equipo-detail-info">
          <h2 className="equipo-detail-nombre">{nombre}</h2>
          <div className="equipo-detail-lugar">
            <svg viewBox="0 0 16 16" fill="none" className="equipo-detail-icon">
              <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6c0 3.75 4.5 8.5 4.5 8.5s4.5-4.75 4.5-8.5c0-2.485-2.015-4.5-4.5-4.5z" stroke="currentColor" strokeWidth="1.2"/>
              <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
            {ciudad}, {comunidad}
          </div>
        </div>
      </div>

      <div className="equipo-detail-body">
        <div className="equipo-detail-row">
          <svg viewBox="0 0 16 16" fill="none" className="equipo-detail-row-icon">
            <rect x="1.5" y="3" width="13" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M1.5 6.5h13" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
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
          <span className="equipo-detail-row-value">{diaPartido} - {horaPartido}</span>
        </div>
      </div>

      <div className="equipo-detail-footer">
        {web ? (
          <a
            href={web}
            target="_blank"
            rel="noopener noreferrer"
            className="equipo-web-btn"
          >
            <svg viewBox="0 0 16 16" fill="none" className="equipo-detail-row-icon">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M8 1.5c-1.7 2-2.5 4-2.5 6.5s.8 4.5 2.5 6.5M8 1.5c1.7 2 2.5 4 2.5 6.5S9.7 12.5 8 14.5M1.5 8h13" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
            Sitio web oficial
          </a>
        ) : (
          <span className="equipo-web-btn disabled">Sin web oficial</span>
        )}
      </div>
    </Link>
  )
}
