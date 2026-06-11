import { useEffect, useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { getClasificacion } from '../api/clasificacion'

const SHIELD_MAP = {
  'Monbus Obradoiro':             'shield-obr',
  'Leyma Coruña':                 'shield-cor',
  'Súper Agropal Palencia':       'shield-pal',
  'Movistar Estudiantes':         'shield-est',
  'Inveready Gipuzkoa':           'shield-gip',
  'Alimerka Oviedo Baloncesto':   'shield-ovi',
  'Flexicar Fuenlabrada':         'shield-fue',
  'Hestia Menorca':               'shield-men',
  'HLA Alicante':                 'shield-ali',
  'Caja Rural CB Zamora':         'shield-zam',
  'Grupo Alega Cantabria':        'shield-can',
  'Cloud.Gal Ourense Baloncesto': 'shield-our',
  'Grupo Ureta Tizona Burgos':    'shield-bur',
  'Fibwi Mallorca Basquet Palma': 'shield-mal',
  'Palmer Basket Mallorca':       'shield-pmr',
  'FC Cartagena':                 'shield-car',
  'Melilla Ciudad del Deporte':   'shield-mel',
}

const EXTRA = {
  'Monbus Obradoiro':             { pgL: 15, ppL: 1,  pgV: 13, ppV: 3  },
  'Leyma Coruña':                 { pgL: 14, ppL: 2,  pgV: 14, ppV: 2  },
  'Súper Agropal Palencia':       { pgL: 14, ppL: 2,  pgV: 11, ppV: 5  },
  'Movistar Estudiantes':         { pgL: 12, ppL: 4,  pgV: 8,  ppV: 8  },
  'Inveready Gipuzkoa':           { pgL: 11, ppL: 5,  pgV: 8,  ppV: 8  },
  'Alimerka Oviedo Baloncesto':   { pgL: 11, ppL: 5,  pgV: 8,  ppV: 8  },
  'Flexicar Fuenlabrada':         { pgL: 11, ppL: 5,  pgV: 8,  ppV: 8  },
  'Hestia Menorca':               { pgL: 11, ppL: 5,  pgV: 6,  ppV: 10 },
  'HLA Alicante':                 { pgL: 9,  ppL: 7,  pgV: 6,  ppV: 10 },
  'Caja Rural CB Zamora':         { pgL: 9,  ppL: 7,  pgV: 6,  ppV: 10 },
  'Grupo Alega Cantabria':        { pgL: 8,  ppL: 8,  pgV: 4,  ppV: 12 },
  'Cloud.Gal Ourense Baloncesto': { pgL: 8,  ppL: 8,  pgV: 4,  ppV: 12 },
  'Grupo Ureta Tizona Burgos':    { pgL: 7,  ppL: 9,  pgV: 3,  ppV: 13 },
  'Fibwi Mallorca Basquet Palma': { pgL: 7,  ppL: 9,  pgV: 3,  ppV: 13 },
  'Palmer Basket Mallorca':       { pgL: 6,  ppL: 10, pgV: 2,  ppV: 14 },
  'FC Cartagena':                 { pgL: 6,  ppL: 10, pgV: 2,  ppV: 14 },
  'Melilla Ciudad del Deporte':   { pgL: 5,  ppL: 11, pgV: 2,  ppV: 14 },
}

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

const HISTORIAL = [
  {
    jornada: 'Cuartos J1 - 14 May',
    resultados: [
      { local: 'EST', vis: 'ALI', pL: 92,  pV: 78  },
      { local: 'PAL', vis: 'FUE', pL: 91,  pV: 78  },
      { local: 'COR', vis: 'MEN', pL: 94,  pV: 71  },
      { local: 'GIP', vis: 'OVI', pL: 79,  pV: 93  },
    ],
  },
  {
    jornada: 'Cuartos J2 - 17 May',
    resultados: [
      { local: 'EST', vis: 'ALI', pL: 74,  pV: 67  },
      { local: 'PAL', vis: 'FUE', pL: 83,  pV: 79  },
      { local: 'COR', vis: 'MEN', pL: 81,  pV: 76  },
      { local: 'GIP', vis: 'OVI', pL: 75,  pV: 83  },
    ],
  },
  {
    jornada: 'Cuartos J3 - 22 May',
    resultados: [
      { local: 'ALI', vis: 'EST', pL: 72,  pV: 113, clasificado: 'EST' },
      { local: 'OVI', vis: 'GIP', pL: 82,  pV: 75  , clasificado: 'OVI' },
      { local: 'MEN', vis: 'COR', pL: 85,  pV: 82  },
      { local: 'FUE', vis: 'PAL', pL: 88,  pV: 81  },
    ],
  },
  {
    jornada: 'Cuartos J4 - 24 May',
    resultados: [
      { local: 'MEN', vis: 'COR', pL: 76,  pV: 87, clasificado: 'COR' },
      { local: 'FUE', vis: 'PAL', pL: 78,  pV: 72 },
    ],
  },
  {
    jornada: 'Cuartos J5 - 29 May',
    resultados: [
      { local: 'PAL', vis: 'FUE', pL: 76 , pV:51, clasificado: 'PAL' },
    ],
  },
  {
    jornada: 'Final-Four Semifinal - 6 Jun',
    resultados: [
      { local: 'COR', vis: 'PAL', pL: 92, pV: 81, clasificado: 'COR' },
      { local: 'EST', vis: 'OVI', pL: 79, pV: 71, clasificado: 'EST' }
    ],
  },
  {
    jornada: 'Final-Four Final - 7 Jun',
    resultados: [
      { local: 'EST', vis: 'COR', pL: 97, pV: 100, clasificado: 'COR', link: '/partidos/final4-final-2026' },
    ],
  }

]

function SortTh({ col, label, active, dir, onSort }) {
  const isActive = active === col
  return (
    <th
      className={`sortable-th${isActive ? ' sort-active' : ''}`}
      onClick={() => onSort(col)}
    >
      {label}
      {isActive && <span className="sort-icon">{dir === 'asc' ? ' ↑' : ' ↓'}</span>}
    </th>
  )
}

function BracketEquipo({ equipo, victorias, esLider }) {
  return (
    <div className={`bracket-equipo${esLider ? ' lider' : ''}`}>
      <div
        className={`team-shield ${equipo.clase}`}
        style={{ fontSize: '9px', width: '32px', height: '32px', flexShrink: 0 }}
      >
        {equipo.siglas}
      </div>
      <span className="bracket-equipo-nombre">{equipo.nombre}</span>
      <span className="bracket-seed">({equipo.seed}º)</span>
      <span className={`bracket-victorias${esLider ? ' lider' : ''}`}>{victorias}</span>
    </div>
  )
}

export default function Clasificacion() {
  const [clasificacion, setClasificacion] = useState([])
  const [loading, setLoading]             = useState(true)
  const [vista, setVista]                 = useState('tabla')
  const [sortCol, setSortCol]             = useState('pos')
  const [sortDir, setSortDir]             = useState('asc')
  const [verMas, setVerMas]               = useState(false)

  useEffect(() => {
    getClasificacion().then(data => { setClasificacion(data); setLoading(false) })
  }, [])

  const enriched = useMemo(() => clasificacion.map(eq => {
    const ex = EXTRA[eq.nombre] ?? {}
    return {
      ...eq,
      dif:    eq.pf - eq.pc,
      ppg:    (eq.pf / eq.pj).toFixed(1),
      pcpg:   (eq.pc / eq.pj).toFixed(1),
      pct:    Math.round((eq.pg / eq.pj) * 100),
      pgL: ex.pgL ?? '-', ppL: ex.ppL ?? '-',
      pgV: ex.pgV ?? '-', ppV: ex.ppV ?? '-',
      shield: SHIELD_MAP[eq.nombre] ?? '',
    }
  }), [clasificacion])

  const sorted = useMemo(() => {
    if (sortCol === 'pos')
      return sortDir === 'asc' ? [...enriched] : [...enriched].reverse()
    return [...enriched].sort((a, b) => {
      const va = parseFloat(a[sortCol])
      const vb = parseFloat(b[sortCol])
      return sortDir === 'asc' ? va - vb : vb - va
    })
  }, [enriched, sortCol, sortDir])

  function handleSort(col) {
    if (sortCol === col) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortCol(col)
      setSortDir(['pp', 'pc', 'pcpg'].includes(col) ? 'asc' : 'desc')
    }
  }

  const topAtaque = [...enriched].sort((a, b) => b.ppg - a.ppg)[0]
  const mejorDef  = [...enriched].sort((a, b) => a.pcpg - b.pcpg)[0]
  const mejorDif  = [...enriched].sort((a, b) => b.dif - a.dif)[0]

  return (
    <main>
      {/* PAGE HEADER */}
      <div className="clasi-hero">
        <div className="clasi-hero-bg" />
        <div className="container clasi-hero-inner">
          <div className="clasi-hero-badge">Temporada 2025/26 - Liga Regular finalizada</div>
          <h1 className="clasi-hero-title">Clasificación <span>Primera FEB</span></h1>
          <p className="clasi-hero-sub">17 equipos - 34 jornadas - Play-offs finalizados - ¡Leyma Coruña asciende a la ACB! - 07/06/2026</p>
          <div className="clasi-vista-tabs">
            <button
              className={`clasi-vista-tab${vista === 'tabla' ? ' active' : ''}`}
              onClick={() => setVista('tabla')}
            >
              Liga Regular
            </button>
            <button
              className={`clasi-vista-tab${vista === 'playoffs' ? ' active' : ''}`}
              onClick={() => setVista('playoffs')}
            >
              Play-offs
            </button>
          </div>
        </div>
      </div>

      {vista === 'tabla' ? (
        <section className="clasi-section">
          <div className="container">
            {/* Highlights */}
            <div className="clasi-highlights">
              <div className="highlight-card">
                <div className="highlight-icon">
                  <img src="/assets/icons/basketball-solid-full.svg" alt="Mejor Ataque" />
                </div>
                <div className="highlight-info">
                  <div className="highlight-label">Mejor Ataque</div>
                  <div className="highlight-value">{topAtaque?.ppg ?? '—'} ppp</div>
                  <div className="highlight-team">{topAtaque?.nombre ?? ''}</div>
                </div>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon">
                  <img src="/assets/icons/defensa.svg" alt="Mejor Defensa" />
                </div>
                <div className="highlight-info">
                  <div className="highlight-label">Mejor Defensa</div>
                  <div className="highlight-value">{mejorDef?.pcpg ?? '—'} ppp</div>
                  <div className="highlight-team">{mejorDef?.nombre ?? ''}</div>
                </div>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon">
                  <img src="/assets/icons/diferencial.svg" alt="Mayor Diferencial" />
                </div>
                <div className="highlight-info">
                  <div className="highlight-label">Mayor Diferencial</div>
                  <div className="highlight-value">+{mejorDif?.dif ?? '—'}</div>
                  <div className="highlight-team">{mejorDif?.nombre ?? ''}</div>
                </div>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon">
                  <img src="/assets/icons/calendario.svg" alt="Última Actualización" />
                </div>
                <div className="highlight-info">
                  <div className="highlight-label">Última Actualización</div>
                  <div className="highlight-value">J.34</div>
                  <div className="highlight-team">08 de mayo de 2026</div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="clasi-controls">
              <div className="clasi-controls-left">
                <span className="clasi-controls-label">Vista:</span>
                <button className={`filter-btn${!verMas ? ' active' : ''}`} onClick={() => setVerMas(false)}>Básica</button>
                <button className={`filter-btn${verMas ? ' active' : ''}`}  onClick={() => setVerMas(true)}>Ampliada</button>
              </div>
              <div className="clasi-controls-right">
                <span className="clasi-sort-hint">Haz clic en las columnas para ordenar</span>
              </div>
            </div>

            {/* Table */}
            <div className="tabla-wrapper">
              <div className="tabla-scroll">
              <table>
                <thead>
                  <tr>
                    <SortTh col="pos"  label="#"    active={sortCol} dir={sortDir} onSort={handleSort} />
                    <th style={{ textAlign: 'left' }}>Equipo</th>
                    <SortTh col="pj"   label="PJ"   active={sortCol} dir={sortDir} onSort={handleSort} />
                    <SortTh col="pg"   label="PG"   active={sortCol} dir={sortDir} onSort={handleSort} />
                    <SortTh col="pp"   label="PP"   active={sortCol} dir={sortDir} onSort={handleSort} />
                    {verMas && <>
                      <th title="Récord local">Local</th>
                      <th title="Récord visitante">Visit.</th>
                    </>}
                    <SortTh col="pf"   label="PF"   active={sortCol} dir={sortDir} onSort={handleSort} />
                    <SortTh col="pc"   label="PC"   active={sortCol} dir={sortDir} onSort={handleSort} />
                    <SortTh col="dif"  label="Dif"  active={sortCol} dir={sortDir} onSort={handleSort} />
                    {verMas && <>
                      <SortTh col="ppg" label="PPP" active={sortCol} dir={sortDir} onSort={handleSort} />
                      <th title="Porcentaje de victorias">%V</th>
                    </>}
                    <th>Forma</th>
                    <SortTh col="pts"  label="PTS"  active={sortCol} dir={sortDir} onSort={handleSort} />
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={16} className="clasi-loading">Cargando clasificación…</td>
                    </tr>
                  ) : sorted.map(eq => (
                    <tr key={eq.pos} className={eq.tipo ?? ''}>
                      <td>
                        <div className={['pos-badge', eq.badgeVariant].filter(Boolean).join(' ')}>{eq.pos}</div>
                      </td>
                      <td>
                        <Link to={`/equipos/${eq.equipoId}`} className="clasi-team-cell clasi-team-link">
                          <div
                            className={`team-shield ${eq.shield}`}
                            style={{ fontSize: '8px', width: '28px', height: '28px', flexShrink: 0 }}
                          >
                            {eq.nombre.substring(0, 3).toUpperCase()}
                          </div>
                          <span className="clasi-team-name">{eq.nombre}</span>
                        </Link>
                      </td>
                      <td>{eq.pj}</td>
                      <td>{eq.pg}</td>
                      <td>{eq.pp}</td>
                      {verMas && <>
                        <td className="clasi-record">{eq.pgL}-{eq.ppL}</td>
                        <td className="clasi-record">{eq.pgV}-{eq.ppV}</td>
                      </>}
                      <td>{eq.pf.toLocaleString('es-ES')}</td>
                      <td>{eq.pc.toLocaleString('es-ES')}</td>
                      <td className={`clasi-dif${eq.dif > 0 ? ' pos' : eq.dif < 0 ? ' neg' : ''}`}>
                        {eq.dif > 0 ? '+' : ''}{eq.dif.toLocaleString('es-ES')}
                      </td>
                      {verMas && <>
                        <td>{eq.ppg}</td>
                        <td>{eq.pct}%</td>
                      </>}
                      <td>
                        <div className="form-dots">
                          {eq.forma.map((r, i) => (
                            <div key={i} className={`dot ${r}`} />
                          ))}
                        </div>
                      </td>
                      <td className="pts-cell">{eq.pts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>{/* tabla-scroll */}

              <div className="table-legend">
                <span className="table-legend-item">
                  <span className="table-legend-dot legend-dot-promotion" /> Ascenso directo ACB
                </span>
                <span className="table-legend-item">
                  <span className="table-legend-dot legend-dot-playoff" /> Play-off ascenso (2º–9º)
                </span>
                <span className="table-legend-item">
                  <span className="table-legend-dot legend-dot-relegation" /> Descenso a Segunda FEB
                </span>
                {verMas && (
                  <span className="table-legend-item clasi-legend-abbr">
                    PPP: Puntos por partido - %V: % victorias - Local/Visit.: récord en casa/fuera
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* PLAYOFFS VIEW */
        <section className="clasi-section">
          <div className="container">
            <div className="clasi-brackets-wrap">
              {/* Cuartos de Final */}
              <div className="bracket-ronda">
                <div className="bracket-ronda-header">
                  <div className="bracket-ronda-titulo">Cuartos de Final</div>
                  <div className="bracket-ronda-sub">Al mejor de 5 partidos - 14–25 mayo 2026</div>
                </div>
                <div className="brackets-grid">
                  {PLAYOFFS_SERIES.map(serie => (
                    <div
                      key={serie.id}
                      className={`bracket-serie${serie.estado === 'clasificado' ? ' clasificado' : serie.estado === 'en_curso' ? ' en-curso' : ''}`}
                    >
                      <div className="bracket-serie-badges">
                        {serie.estado === 'clasificado' && <span className="bracket-badge clasificado-badge">Clasificado</span>}
                        {serie.estado === 'en_curso'    && <span className="bracket-badge en-curso-badge">En curso - J4</span>}
                      </div>
                      <BracketEquipo equipo={serie.equipoA} victorias={serie.gA} esLider={serie.gA > serie.gB} />
                      <div className="bracket-vs">vs</div>
                      <BracketEquipo equipo={serie.equipoB} victorias={serie.gB} esLider={serie.gB > serie.gA} />
                      {serie.clasificado && (
                        <div className="bracket-clasificado-label">✓ {serie.clasificado} pasa a semifinales</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Semifinales */}
              <div className="bracket-ronda">
                <div className="bracket-ronda-header">
                  <div className="bracket-ronda-titulo">Semifinales</div>
                  <div className="bracket-ronda-sub">Al mejor de 5 partidos - 6 jun 2026</div>
                </div>
                <div className="brackets-grid brackets-grid-2">
                  {SEMIFINALES_SERIES.map(serie => (
                    <div
                      key={serie.id}
                      className={`bracket-serie${serie.estado === 'clasificado' ? ' clasificado' : ' pendiente'}`}
                    >
                      <div className="bracket-serie-badges">
                        {serie.estado === 'clasificado'
                          ? <span className="bracket-badge clasificado-badge">Clasificado</span>
                          : <span className="bracket-badge en-curso-badge">En curso</span>
                        }
                      </div>
                      <BracketEquipo equipo={serie.equipoA} victorias={serie.gA} esLider={serie.gA > serie.gB} />
                      <div className="bracket-vs">vs</div>
                      <BracketEquipo equipo={serie.equipoB} victorias={serie.gB} esLider={serie.gB > serie.gA} />
                      {serie.clasificado && (
                        <div className="bracket-clasificado-label">✓ {serie.clasificado} pasa a la final</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Final */}
              <div className="bracket-ronda">
                <div className="bracket-ronda-header">
                  <div className="bracket-ronda-titulo">Final</div>
                  <div className="bracket-ronda-sub">Al mejor de 5 partidos - 7 jun 2026</div>
                </div>
                <div className="brackets-grid brackets-grid-1">
                  <Link to="/partidos/final4-final-2026" style={{ textDecoration: 'none' }}>
                    <div className="bracket-serie clasificado bracket-final" style={{ cursor: 'pointer' }}>
                      <div className="bracket-serie-badges">
                        <span className="bracket-badge clasificado-badge">¡Campeón! · Ver ficha</span>
                      </div>
                      <BracketEquipo equipo={{ nombre: 'Movistar Estudiantes', siglas: 'EST', clase: 'shield-est', seed: 4 }} victorias={0} esLider={false} />
                      <div className="bracket-vs">vs</div>
                      <BracketEquipo equipo={{ nombre: 'Leyma Coruña', siglas: 'COR', clase: 'shield-cor', seed: 2 }} victorias={1} esLider={true} />
                      <div className="bracket-clasificado-label">✓ Leyma Coruña · MVP: Paul Jorgensen</div>
                      <div className="bracket-premio">🏆 ¡Leyma Coruña asciende a la Liga ACB!</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Historial jornadas */}
            <div className="clasi-historial">
              <h3 className="clasi-historial-titulo">Resultados por Jornada - Cuartos de Final</h3>
              <div className="clasi-historial-grid">
                {HISTORIAL.map((j, i) => (
                  <div key={i} className={`historial-col${j.esCurrent ? ' current' : ''}`}>
                    <div className="historial-col-label">{j.jornada}</div>
                    {j.resultados.map((r, ri) => {
                      const cls = `historial-partido${r.clasificado ? ' clasificado' : ''}${r.hora ? ' proximo' : ''}${r.link ? ' historial-partido-link' : ''}`
                      const inner = (
                        <>
                          {r.hora && <span className="historial-hora">{r.hora}</span>}
                          <span className="historial-equipo">{r.local}</span>
                          {r.pL != null
                            ? <span className="historial-score">{r.pL}–{r.pV}</span>
                            : <span className="historial-score historial-score-vs">vs</span>
                          }
                          <span className="historial-equipo">{r.vis}</span>
                          {r.clasificado && <span className="historial-clasificado">✓</span>}
                        </>
                      )
                      return r.link
                        ? <Link key={ri} to={r.link} className={cls}>{inner}</Link>
                        : <div key={ri} className={cls}>{inner}</div>
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
