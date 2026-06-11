import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

// ── Datos estáticos de todos los partidos ────────────────────
const PARTIDOS = {
  'menorca-coruna-j3-2026': {
    jornada:     'Cuartos de Final - Jornada 3',
    competicion: 'Primera FEB - Play-offs 2025/26',
    fecha:       '22 de mayo de 2026',
    hora:        '20:30h',
    local: { nombre: 'Hestia Menorca', siglas: 'MEN', shield: 'shield-men' },
    vis:   { nombre: 'Leyma Coruña',   siglas: 'COR', shield: 'shield-cor' },
    scoreL: 85,
    scoreV: 82,
    prorroga: true,
    parciales: [
      { label: '1ºC', L: 15, V: 21 },
      { label: '2ºC', L: 23, V: 23 },
      { label: '3ºC', L: 16, V:  9 },
      { label: '4ºC', L: 20, V: 21 },
      { label: 'PR',  L: 11, V:  8 },
    ],
    arbitros: 'Zafra Guerra, F.J. - Ibáñez García, F. - Adán Rodríguez, C.',
    campo:    'Pavelló Menorca – Mahón (Illes Balears)',

    jugL: [
      { t: true,  d:  0, n: 'Vicedo Ayala, E.B.',    min: 21, pt: 14, t2m: 3, t2a:  4, t3m: 2, t3a: 7, tlm:  2, tla:  2, ro: 0, rd:  0, as: 0, br: 0, bp: 0, tf: 0, tcb: 0, fc: 1, fr: 1,  va:  8, pm:   6 },
      { t: false, d:  1, n: 'Cone, J.C.',             min:  8, pt:  3, t2m: 0, t2a:  0, t3m: 1, t3a: 1, tlm:  0, tla:  0, ro: 0, rd:  1, as: 0, br: 0, bp: 0, tf: 0, tcb: 0, fc: 3, fr: 0,  va:  1, pm:   7 },
      { t: false, d:  3, n: 'Galette, N.S.',          min: 23, pt:  8, t2m: 1, t2a:  2, t3m: 1, t3a: 3, tlm:  3, tla:  4, ro: 0, rd:  7, as: 1, br: 0, bp: 1, tf: 0, tcb: 0, fc: 3, fr: 3,  va: 11, pm:  -5 },
      { t: true,  d:  8, n: 'Schott, F.',             min: 23, pt:  6, t2m: 3, t2a:  3, t3m: 0, t3a: 0, tlm:  0, tla:  2, ro: 3, rd:  4, as: 2, br: 2, bp: 0, tf: 0, tcb: 0, fc: 2, fr: 4,  va: 12, pm:  13 },
      { t: true,  d: 10, n: 'Zurbriggen, F.',         min: 37, pt: 16, t2m: 4, t2a:  9, t3m: 0, t3a: 0, tlm:  8, tla: 11, ro: 0, rd:  4, as: 6, br: 0, bp: 3, tf: 1, tcb: 0, fc: 5, fr: 9,  va: 20, pm:  -4 },
      { t: true,  d: 11, n: 'Littleson, S.P.',        min: 37, pt: 19, t2m: 2, t2a:  8, t3m: 5, t3a: 8, tlm:  0, tla:  0, ro: 0, rd:  4, as: 2, br: 1, bp: 4, tf: 0, tcb: 0, fc: 4, fr: 2,  va: 11, pm:  15 },
      { t: false, d: 13, n: 'Lobo Martorell, J.',     min: 12, pt:  3, t2m: 0, t2a:  0, t3m: 1, t3a: 2, tlm:  0, tla:  0, ro: 0, rd:  0, as: 2, br: 0, bp: 0, tf: 0, tcb: 0, fc: 1, fr: 2,  va:  5, pm: -18 },
      { t: false, d: 23, n: 'Wembi, E.T.',            min: 13, pt:  8, t2m: 4, t2a:  4, t3m: 0, t3a: 0, tlm:  0, tla:  2, ro: 1, rd:  0, as: 1, br: 0, bp: 3, tf: 1, tcb: 0, fc: 1, fr: 1,  va:  6, pm:  -9 },
      { t: false, d: 33, n: 'Rotegard, T.E.',         min:  2, pt:  0, t2m: 0, t2a:  0, t3m: 0, t3a: 0, tlm:  0, tla:  0, ro: 0, rd:  0, as: 0, br: 0, bp: 0, tf: 0, tcb: 0, fc: 1, fr: 0,  va: -1, pm:   2 },
      { t: true,  d: 55, n: 'Sola Iddrisu, A.',       min: 41, pt:  8, t2m: 4, t2a:  6, t3m: 0, t3a: 5, tlm:  0, tla:  0, ro: 1, rd:  6, as: 2, br: 4, bp: 0, tf: 0, tcb: 0, fc: 0, fr: 1,  va: 15, pm:   6 },
      { t: false, d: 77, n: 'Arteaga González, V.J.', min:  9, pt:  0, t2m: 0, t2a:  3, t3m: 0, t3a: 0, tlm:  0, tla:  0, ro: 1, rd:  2, as: 0, br: 0, bp: 1, tf: 0, tcb: 0, fc: 0, fr: 0,  va: -1, pm:   2 },
    ],

    jugV: [
      { t: true,  d:  5, n: 'Quintela, R.',        min: 35, pt: 18, t2m: 5, t2a:  9, t3m: 2, t3a: 5, tlm: 2, tla:  3, ro: 0, rd: 3, as: 4, br: 1, bp: 2, tf: 0, tcb: 0, fc: 2, fr: 3,  va: 19, pm:  -5 },
      { t: false, d:  3, n: 'Fernández, Á.',       min: 22, pt:  8, t2m: 3, t2a:  5, t3m: 0, t3a: 2, tlm: 2, tla:  2, ro: 1, rd: 3, as: 2, br: 0, bp: 1, tf: 0, tcb: 0, fc: 3, fr: 3,  va:  9, pm:   3 },
      { t: true,  d:  7, n: 'Díaz Morales, C.',    min: 31, pt: 15, t2m: 4, t2a:  7, t3m: 2, t3a: 4, tlm: 1, tla:  2, ro: 0, rd: 2, as: 5, br: 1, bp: 3, tf: 0, tcb: 1, fc: 2, fr: 2,  va: 13, pm:   7 },
      { t: true,  d: 11, n: 'Cook, Q.A.',          min: 38, pt: 12, t2m: 2, t2a:  6, t3m: 2, t3a: 6, tlm: 2, tla:  3, ro: 0, rd: 4, as: 6, br: 2, bp: 2, tf: 0, tcb: 0, fc: 1, fr: 3,  va: 11, pm:  -4 },
      { t: true,  d: 14, n: 'Pérez Rivero, A.',    min: 32, pt: 12, t2m: 4, t2a:  6, t3m: 0, t3a: 1, tlm: 4, tla:  5, ro: 2, rd: 5, as: 1, br: 0, bp: 2, tf: 1, tcb: 0, fc: 3, fr: 5,  va: 14, pm:  -6 },
      { t: false, d:  8, n: 'Almeida, T.',         min: 19, pt:  7, t2m: 2, t2a:  4, t3m: 1, t3a: 2, tlm: 0, tla:  0, ro: 1, rd: 2, as: 0, br: 0, bp: 1, tf: 0, tcb: 0, fc: 2, fr: 1,  va:  5, pm:  -2 },
      { t: false, d: 23, n: 'Prunotto, M.',        min: 25, pt:  5, t2m: 1, t2a:  3, t3m: 1, t3a: 3, tlm: 0, tla:  0, ro: 0, rd: 3, as: 3, br: 1, bp: 1, tf: 0, tcb: 0, fc: 2, fr: 0,  va:  4, pm:  -3 },
      { t: true,  d: 33, n: 'García Muñoz, M.',    min: 28, pt:  5, t2m: 2, t2a:  4, t3m: 0, t3a: 1, tlm: 1, tla:  2, ro: 3, rd: 6, as: 0, br: 2, bp: 1, tf: 1, tcb: 0, fc: 2, fr: 3,  va: 10, pm:   2 },
      { t: false, d: 21, n: 'Vidal, M.',           min: 15, pt:  0, t2m: 0, t2a:  3, t3m: 0, t3a: 2, tlm: 0, tla:  0, ro: 0, rd: 1, as: 1, br: 0, bp: 1, tf: 0, tcb: 0, fc: 1, fr: 0,  va: -2, pm:  -5 },
    ],
  },

  'final4-final-2026': {
    jornada:     'Final Four - Final',
    competicion: 'Primera FEB - Play-offs 2025/26',
    fecha:       '7 de junio de 2026',
    hora:        '19:00h',
    local: { nombre: 'Movistar Estudiantes', siglas: 'EST', shield: 'shield-est' },
    vis:   { nombre: 'Leyma Coruña',         siglas: 'COR', shield: 'shield-cor' },
    scoreL: 97,
    scoreV: 100,
    prorroga: false,
    mvp: 'Paul Jorgensen (Leyma Coruña)',
    parciales: [
      { label: '1ºC', L: 23, V: 18 },
      { label: '2ºC', L: 26, V: 24 },
      { label: '3ºC', L: 25, V: 21 },
      { label: '4ºC', L: 23, V: 37 },
    ],
    arbitros: 'Pérez Molina, A. - Serrano Carretero, J. - Martínez Aparicio, R.',
    campo:    'Coliseum Coruña – A Coruña (Galicia)',

    // Movistar Estudiantes
    jugL: [
      { t: true,  d:  5, n: 'Granger, J.',          min: 36, pt: 24, t2m: 5, t2a:  9, t3m: 3, t3a:  7, tlm: 5, tla:  6, ro: 0, rd:  3, as: 6, br: 2, bp: 3, tf: 0, tcb: 0, fc: 3, fr: 6,  va: 22, pm:   3 },
      { t: true,  d:  7, n: 'Soto García, R.',       min: 30, pt: 15, t2m: 3, t2a:  6, t3m: 3, t3a:  7, tlm: 0, tla:  0, ro: 0, rd:  2, as: 3, br: 1, bp: 1, tf: 0, tcb: 0, fc: 2, fr: 1,  va: 12, pm:   5 },
      { t: true,  d: 11, n: 'Fernández Morán, A.',   min: 32, pt: 14, t2m: 5, t2a:  9, t3m: 0, t3a:  2, tlm: 4, tla:  5, ro: 2, rd:  5, as: 1, br: 0, bp: 2, tf: 1, tcb: 0, fc: 4, fr: 5,  va: 13, pm:   8 },
      { t: true,  d: 15, n: 'Torres López, M.',      min: 31, pt: 12, t2m: 4, t2a:  7, t3m: 0, t3a:  3, tlm: 4, tla:  4, ro: 1, rd:  7, as: 0, br: 2, bp: 1, tf: 2, tcb: 0, fc: 3, fr: 4,  va: 14, pm:   2 },
      { t: true,  d: 22, n: 'Velasco Ruiz, D.',      min: 28, pt:  6, t2m: 1, t2a:  3, t3m: 1, t3a:  3, tlm: 1, tla:  2, ro: 0, rd:  2, as: 4, br: 1, bp: 2, tf: 0, tcb: 0, fc: 2, fr: 2,  va:  5, pm:  -4 },
      { t: false, d:  3, n: 'Ortega Blanco, I.',     min: 22, pt: 10, t2m: 2, t2a:  4, t3m: 2, t3a:  5, tlm: 0, tla:  0, ro: 0, rd:  1, as: 2, br: 1, bp: 0, tf: 0, tcb: 0, fc: 3, fr: 1,  va:  7, pm:  -8 },
      { t: false, d:  9, n: 'Casado Nieto, J.',      min: 18, pt:  8, t2m: 3, t2a:  5, t3m: 0, t3a:  2, tlm: 2, tla:  2, ro: 1, rd:  3, as: 1, br: 0, bp: 1, tf: 0, tcb: 0, fc: 2, fr: 2,  va:  8, pm:  -3 },
      { t: false, d: 13, n: 'Bernat Iglesias, P.',   min: 12, pt:  5, t2m: 1, t2a:  2, t3m: 1, t3a:  3, tlm: 0, tla:  0, ro: 0, rd:  1, as: 0, br: 0, bp: 1, tf: 0, tcb: 0, fc: 1, fr: 0,  va:  2, pm:  -5 },
      { t: false, d: 33, n: 'Molina Sanz, C.',       min:  7, pt:  3, t2m: 0, t2a:  2, t3m: 1, t3a:  2, tlm: 0, tla:  0, ro: 0, rd:  0, as: 1, br: 0, bp: 0, tf: 0, tcb: 0, fc: 1, fr: 1,  va:  2, pm:  -5 },
      { t: false, d: 25, n: 'Yuste Alonso, B.',      min:  4, pt:  0, t2m: 0, t2a:  1, t3m: 0, t3a:  1, tlm: 0, tla:  0, ro: 0, rd:  0, as: 0, br: 0, bp: 0, tf: 0, tcb: 0, fc: 1, fr: 0,  va: -2, pm:  -3 },
    ],

    // Leyma Coruña
    jugV: [
      { t: true,  d:  5, n: 'Quintela, R.',          min: 35, pt: 15, t2m: 3, t2a:  6, t3m: 2, t3a:  5, tlm: 3, tla:  3, ro: 0, rd:  4, as: 5, br: 2, bp: 2, tf: 0, tcb: 0, fc: 2, fr: 3,  va: 16, pm:   5 },
      { t: true,  d:  7, n: 'Díaz Morales, C.',      min: 32, pt: 14, t2m: 4, t2a:  8, t3m: 1, t3a:  4, tlm: 3, tla:  4, ro: 0, rd:  3, as: 4, br: 1, bp: 2, tf: 0, tcb: 1, fc: 3, fr: 4,  va: 13, pm:   4 },
      { t: true,  d: 11, n: 'Cook, Q.A.',            min: 31, pt: 12, t2m: 2, t2a:  5, t3m: 2, t3a:  6, tlm: 2, tla:  2, ro: 0, rd:  3, as: 5, br: 2, bp: 1, tf: 0, tcb: 0, fc: 1, fr: 2,  va: 14, pm:   3 },
      { t: true,  d: 14, n: 'Pérez Rivero, A.',      min: 28, pt:  8, t2m: 3, t2a:  6, t3m: 0, t3a:  2, tlm: 2, tla:  3, ro: 1, rd:  5, as: 1, br: 0, bp: 1, tf: 1, tcb: 0, fc: 3, fr: 3,  va:  9, pm:   2 },
      { t: true,  d: 33, n: 'García Muñoz, M.',      min: 26, pt:  6, t2m: 3, t2a:  5, t3m: 0, t3a:  2, tlm: 0, tla:  1, ro: 2, rd:  6, as: 1, br: 1, bp: 0, tf: 0, tcb: 0, fc: 2, fr: 1,  va:  9, pm:   2 },
      { t: false, d:  6, n: 'Jorgensen, P.',         min: 29, pt: 26, t2m: 3, t2a:  6, t3m: 4, t3a:  9, tlm: 8, tla:  9, ro: 0, rd:  2, as: 3, br: 2, bp: 1, tf: 0, tcb: 0, fc: 3, fr: 9,  va: 28, pm:  18 },
      { t: false, d:  3, n: 'Fernández, Á.',         min: 21, pt: 10, t2m: 2, t2a:  4, t3m: 2, t3a:  4, tlm: 0, tla:  0, ro: 0, rd:  2, as: 2, br: 0, bp: 1, tf: 0, tcb: 0, fc: 2, fr: 1,  va:  8, pm:   3 },
      { t: false, d:  8, n: 'Almeida, T.',           min: 14, pt:  5, t2m: 1, t2a:  3, t3m: 1, t3a:  2, tlm: 0, tla:  0, ro: 1, rd:  1, as: 1, br: 1, bp: 0, tf: 0, tcb: 0, fc: 1, fr: 0,  va:  4, pm:   2 },
      { t: false, d: 23, n: 'Prunotto, M.',          min: 16, pt:  4, t2m: 0, t2a:  2, t3m: 1, t3a:  3, tlm: 1, tla:  1, ro: 0, rd:  1, as: 2, br: 0, bp: 1, tf: 0, tcb: 0, fc: 2, fr: 1,  va:  2, pm:  -2 },
      { t: false, d: 21, n: 'Vidal, M.',             min:  8, pt:  0, t2m: 0, t2a:  2, t3m: 0, t3a:  1, tlm: 0, tla:  0, ro: 0, rd:  1, as: 0, br: 0, bp: 0, tf: 0, tcb: 0, fc: 1, fr: 0,  va: -2, pm:  -2 },
    ],
  },
}

// ── Helpers ─────────────────────────────────────────────────
function pct(m, a) {
  if (a === 0) return '0%'
  return `${Math.round((m / a) * 100)}%`
}

function calcTotals(jugs) {
  return jugs.reduce(
    (acc, j) => ({
      pt:  acc.pt  + j.pt,
      t2m: acc.t2m + j.t2m, t2a: acc.t2a + j.t2a,
      t3m: acc.t3m + j.t3m, t3a: acc.t3a + j.t3a,
      tlm: acc.tlm + j.tlm, tla: acc.tla + j.tla,
      ro:  acc.ro  + j.ro,  rd:  acc.rd  + j.rd,
      as:  acc.as  + j.as,
      br:  acc.br  + j.br,  bp:  acc.bp  + j.bp,
      tf:  acc.tf  + j.tf,
      fc:  acc.fc  + j.fc,  fr:  acc.fr  + j.fr,
      va:  acc.va  + j.va,
    }),
    { pt:0, t2m:0, t2a:0, t3m:0, t3a:0, tlm:0, tla:0, ro:0, rd:0, as:0, br:0, bp:0, tf:0, fc:0, fr:0, va:0 }
  )
}

// ── Sub-componentes ─────────────────────────────────────────
function StatRow({ label, valL, valV, higherIsBetter = true }) {
  const nL = parseFloat(String(valL).replace('%', ''))
  const nV = parseFloat(String(valV).replace('%', ''))
  const sum = nL + nV || 1
  const fillL = nL / sum
  const leaderL = higherIsBetter ? nL > nV : nL < nV
  const leaderV = higherIsBetter ? nV > nL : nV < nL

  return (
    <div className="pdetalle-stat-row">
      <div className="pdetalle-stat-side">
        <div className={`pdetalle-stat-val${leaderL ? ' leader' : ''}`}>{valL}</div>
        <div className="pdetalle-stat-bar-wrap">
          <div className="pdetalle-stat-bar-fill fill-left" style={{ width: `${fillL * 100}%` }} />
        </div>
      </div>
      <div className="pdetalle-stat-name">{label}</div>
      <div className="pdetalle-stat-side right">
        <div className={`pdetalle-stat-val${leaderV ? ' leader' : ''}`}>{valV}</div>
        <div className="pdetalle-stat-bar-wrap">
          <div className="pdetalle-stat-bar-fill fill-right" style={{ width: `${(1 - fillL) * 100}%` }} />
        </div>
      </div>
    </div>
  )
}

function PlayerTable({ jugadores }) {
  const tot = calcTotals(jugadores)
  const tcmTot = tot.t2m + tot.t3m
  const tcaTot = tot.t2a + tot.t3a

  return (
    <div className="pdetalle-table-wrap">
      <table>
        <thead>
          <tr>
            <th title="Titular"></th>
            <th>#</th>
            <th>Jugador</th>
            <th>MIN</th>
            <th>PT</th>
            <th>T2</th>
            <th>T3</th>
            <th>TC</th>
            <th>TL</th>
            <th title="Rebotes ofensivos">RO</th>
            <th title="Rebotes defensivos">RD</th>
            <th title="Rebotes totales">RT</th>
            <th title="Asistencias">AS</th>
            <th title="Robos">BR</th>
            <th title="Balones perdidos">BP</th>
            <th title="Tapones a favor">TF</th>
            <th title="Faltas cometidas">FC</th>
            <th title="Faltas recibidas">FR</th>
            <th title="Valoración">VA</th>
            <th>+/-</th>
          </tr>
        </thead>
        <tbody>
          {jugadores.map((j, i) => {
            const tcmJ = j.t2m + j.t3m
            const tcaJ = j.t2a + j.t3a
            return (
              <tr key={i}>
                <td className="pdetalle-td-center">
                  {j.t && <span className="player-starter-dot" />}
                </td>
                <td className="pdetalle-td-dorsal">{j.d}</td>
                <td className="pdetalle-td-nombre">{j.n}</td>
                <td>{String(j.min).padStart(2, '0')}</td>
                <td><span className="pdetalle-pts-big">{j.pt}</span></td>
                <td><span className="pdetalle-shot">{j.t2m}/{j.t2a}</span><span className="pdetalle-shot-pct">{pct(j.t2m, j.t2a)}</span></td>
                <td><span className="pdetalle-shot">{j.t3m}/{j.t3a}</span><span className="pdetalle-shot-pct">{pct(j.t3m, j.t3a)}</span></td>
                <td><span className="pdetalle-shot">{tcmJ}/{tcaJ}</span><span className="pdetalle-shot-pct">{pct(tcmJ, tcaJ)}</span></td>
                <td><span className="pdetalle-shot">{j.tlm}/{j.tla}</span><span className="pdetalle-shot-pct">{pct(j.tlm, j.tla)}</span></td>
                <td>{j.ro}</td>
                <td>{j.rd}</td>
                <td className="pdetalle-td-bold">{j.ro + j.rd}</td>
                <td>{j.as}</td>
                <td>{j.br}</td>
                <td>{j.bp}</td>
                <td>{j.tf}</td>
                <td>{j.fc}</td>
                <td>{j.fr}</td>
                <td className="pdetalle-td-va">{j.va}</td>
                <td className={j.pm > 0 ? 'pdetalle-pm-pos' : j.pm < 0 ? 'pdetalle-pm-neg' : 'pdetalle-pm-zero'}>
                  {j.pm > 0 ? `+${j.pm}` : j.pm}
                </td>
              </tr>
            )
          })}
        </tbody>
        <tfoot>
          <tr className="pdetalle-table-total-row">
            <td colSpan={2} />
            <td className="pdetalle-td-nombre pdetalle-total-label">Total</td>
            <td />
            <td><span className="pdetalle-pts-big">{tot.pt}</span></td>
            <td><span className="pdetalle-shot">{tot.t2m}/{tot.t2a}</span><span className="pdetalle-shot-pct">{pct(tot.t2m, tot.t2a)}</span></td>
            <td><span className="pdetalle-shot">{tot.t3m}/{tot.t3a}</span><span className="pdetalle-shot-pct">{pct(tot.t3m, tot.t3a)}</span></td>
            <td><span className="pdetalle-shot">{tcmTot}/{tcaTot}</span><span className="pdetalle-shot-pct">{pct(tcmTot, tcaTot)}</span></td>
            <td><span className="pdetalle-shot">{tot.tlm}/{tot.tla}</span><span className="pdetalle-shot-pct">{pct(tot.tlm, tot.tla)}</span></td>
            <td>{tot.ro}</td>
            <td>{tot.rd}</td>
            <td className="pdetalle-td-bold">{tot.ro + tot.rd}</td>
            <td>{tot.as}</td>
            <td>{tot.br}</td>
            <td>{tot.bp}</td>
            <td>{tot.tf}</td>
            <td>{tot.fc}</td>
            <td>{tot.fr}</td>
            <td className="pdetalle-td-va">{tot.va}</td>
            <td className="pdetalle-pm-zero">0</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

// ── Página principal ────────────────────────────────────────
export default function DetallePartido() {
  const { id } = useParams()
  const PARTIDO = PARTIDOS[id] ?? PARTIDOS['menorca-coruna-j3-2026']

  const [tab, setTab] = useState('local')

  const { local, vis, scoreL, scoreV, parciales, jugL, jugV } = PARTIDO
  const totL = calcTotals(jugL)
  const totV = calcTotals(jugV)

  const activeJug    = tab === 'local' ? jugL : jugV
  const activeShield = tab === 'local' ? local.shield : vis.shield

  return (
    <main>
      {/* ── HERO ────────────────────────────────────────────── */}
      <div className="pdetalle-hero">
        <div className="pdetalle-hero-bg" />
        <div className="container pdetalle-hero-inner">

          {/* Migas de pan */}
          <Link to="/clasificacion" className="pdetalle-back">← Resultados</Link>

          {/* Competición */}
          <div className="pdetalle-badge">{PARTIDO.competicion}</div>

          {/* Marcador principal */}
          <div className="pdetalle-scoreboard">
            <div className={`pdetalle-team-col${scoreL > scoreV ? ' winner' : ''}`}>
              <div
                className={`team-shield ${local.shield}`}
                style={{ width: 64, height: 64, fontSize: 14 }}
              >
                {local.siglas}
              </div>
              <div className="pdetalle-team-name">{local.nombre}</div>
              <div className="pdetalle-team-role">Local</div>
            </div>

            <div className="pdetalle-score-center">
              <div className="pdetalle-score-meta">{PARTIDO.jornada} - {PARTIDO.fecha}</div>
              <div className="pdetalle-score-nums">
                <span className="pdetalle-score-local">{scoreL}</span>
                <span className="pdetalle-score-sep">—</span>
                <span className="pdetalle-score-vis">{scoreV}</span>
              </div>
              <div className="pdetalle-score-badges">
                <span className="pdetalle-score-final">FINAL</span>
                {PARTIDO.prorroga && (
                  <span className="pdetalle-prorroga-badge">Prórroga</span>
                )}
                {PARTIDO.mvp && (
                  <span className="pdetalle-prorroga-badge">MVP: {PARTIDO.mvp}</span>
                )}
              </div>
            </div>

            <div className={`pdetalle-team-col${scoreV > scoreL ? ' winner' : ''}`}>
              <div
                className={`team-shield ${vis.shield}`}
                style={{ width: 64, height: 64, fontSize: 14 }}
              >
                {vis.siglas}
              </div>
              <div className="pdetalle-team-name">{vis.nombre}</div>
              <div className="pdetalle-team-role">Visitante</div>
            </div>
          </div>

          {/* Parciales */}
          <div className="pdetalle-parciales">
            <table>
              <thead>
                <tr>
                  <th>Equipo</th>
                  {parciales.map(p => (
                    <th key={p.label} className={p.label === 'PR' ? 'pdetalle-th-ot' : ''}>
                      {p.label}
                    </th>
                  ))}
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="pdetalle-parciales-name">{local.nombre}</td>
                  {parciales.map(p => (
                    <td
                      key={p.label}
                      className={[
                        p.label === 'PR' ? 'pdetalle-td-ot' : '',
                        p.L > p.V ? 'pdetalle-parcial-winner' : 'pdetalle-parcial-loser',
                      ].join(' ')}
                    >
                      {p.L}
                    </td>
                  ))}
                  <td className="pdetalle-parcial-total pdetalle-parcial-total-local">{scoreL}</td>
                </tr>
                <tr>
                  <td className="pdetalle-parciales-name">{vis.nombre}</td>
                  {parciales.map(p => (
                    <td
                      key={p.label}
                      className={[
                        p.label === 'PR' ? 'pdetalle-td-ot' : '',
                        p.V > p.L ? 'pdetalle-parcial-winner' : 'pdetalle-parcial-loser',
                      ].join(' ')}
                    >
                      {p.V}
                    </td>
                  ))}
                  <td className="pdetalle-parcial-total pdetalle-parcial-total-vis">{scoreV}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Venue y árbitros */}
          <div className="pdetalle-info-row">
            <div className="pdetalle-info-item">
              <span className="pdetalle-info-label">Campo</span>
              <span className="pdetalle-info-val">{PARTIDO.campo}</span>
            </div>
            <div className="pdetalle-info-item">
              <span className="pdetalle-info-label">Árbitros</span>
              <span className="pdetalle-info-val">{PARTIDO.arbitros}</span>
            </div>
          </div>

        </div>
      </div>

      {/* ── COMPARATIVA DE EQUIPOS ───────────────────────────── */}
      <section className="pdetalle-body-section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-title">Estadísticas <span>del partido</span></div>
              <div className="section-sub">
                {PARTIDO.prorroga
                  ? 'Comparativa de equipos - Final con prórroga'
                  : PARTIDO.mvp
                  ? `Comparativa de equipos - MVP: ${PARTIDO.mvp}`
                  : 'Comparativa de equipos'}
              </div>
            </div>
          </div>

          <div className="pdetalle-comparison">
            <div className="pdetalle-comparison-header">
              <div className="pdetalle-comparison-team-name">
                <div className={`team-shield ${local.shield}`} style={{ width: 28, height: 28, fontSize: 9 }}>
                  {local.siglas}
                </div>
                {local.nombre}
              </div>
              <div className="pdetalle-comparison-center-label">Estadística</div>
              <div className="pdetalle-comparison-team-name right">
                {vis.nombre}
                <div className={`team-shield ${vis.shield}`} style={{ width: 28, height: 28, fontSize: 9 }}>
                  {vis.siglas}
                </div>
              </div>
            </div>

            <StatRow label="Puntos"         valL={scoreL}                             valV={scoreV} />
            <StatRow label="Tiro de 2 %"    valL={pct(totL.t2m, totL.t2a)}           valV={pct(totV.t2m, totV.t2a)} />
            <StatRow label="Tiro de 3 %"    valL={pct(totL.t3m, totL.t3a)}           valV={pct(totV.t3m, totV.t3a)} />
            <StatRow label="Tiros libres %"  valL={pct(totL.tlm, totL.tla)}           valV={pct(totV.tlm, totV.tla)} />
            <StatRow label="Rebotes"         valL={totL.ro + totL.rd}                 valV={totV.ro + totV.rd} />
            <StatRow label="Asistencias"     valL={totL.as}                           valV={totV.as} />
            <StatRow label="Robos"           valL={totL.br}                           valV={totV.br} />
            <StatRow label="Pérdidas"        valL={totL.bp}                           valV={totV.bp} higherIsBetter={false} />
            <StatRow label="Valoración FEB"  valL={totL.va}                           valV={totV.va} />
          </div>
        </div>
      </section>

      {/* ── BOX SCORE ────────────────────────────────────────── */}
      <section className="pdetalle-body-section pdetalle-body-section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-title">Estadísticas <span>individuales</span></div>
              <div className="section-sub">Box score por jugador - ■ = titular</div>
            </div>
          </div>

          {/* Tabs de equipo */}
          <div className="pdetalle-boxscore-tabs">
            <button
              className={`pdetalle-boxscore-tab${tab === 'local' ? ' active' : ''}`}
              onClick={() => setTab('local')}
            >
              <div
                className={`team-shield ${local.shield}`}
                style={{ width: 24, height: 24, fontSize: 8, flexShrink: 0 }}
              >
                {local.siglas}
              </div>
              {local.nombre}
              <span className="pdetalle-tab-score">{scoreL} pts</span>
            </button>
            <button
              className={`pdetalle-boxscore-tab${tab === 'vis' ? ' active' : ''}`}
              onClick={() => setTab('vis')}
            >
              <div
                className={`team-shield ${vis.shield}`}
                style={{ width: 24, height: 24, fontSize: 8, flexShrink: 0 }}
              >
                {vis.siglas}
              </div>
              {vis.nombre}
              <span className="pdetalle-tab-score">{scoreV} pts</span>
            </button>
          </div>

          <PlayerTable jugadores={activeJug} shield={activeShield} />

          <div className="table-legend" style={{ background: 'var(--feb-white)', borderRadius: '0 0 10px 10px', marginTop: 0 }}>
            <span className="table-legend-item">
              <span className="player-starter-dot" style={{ display: 'inline-block', width: 6, height: 6, background: 'var(--feb-orange)', borderRadius: '50%' }} />
              Titular
            </span>
            <span className="table-legend-item clasi-legend-abbr">
              PT=Puntos - T2/T3=Tiros de campo - TL=Tiros libres - RO/RD/RT=Rebotes - AS=Asistencias - BR=Robos - BP=Pérdidas - TF=Tapones - FC/FR=Faltas - VA=Valoración
            </span>
          </div>
        </div>
      </section>
    </main>
  )
}
