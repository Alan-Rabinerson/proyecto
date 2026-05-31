import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/clasificacion', label: 'Clasificación' },
  { to: '/equipos', label: 'Equipos' },
  { to: '/noticias', label: 'Noticias' },
  { to: '/contact', label: 'Contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="site-nav">
        <div className="nav-inner">
          <NavLink to="/" className="nav-logo">
            <img src="/assets/logo_primera_FEB.png"  alt="Primera FEB" className="nav-logo-icon" />
            <span className="nav-logo-text">
              PRIMERA <span>FEB</span>
            </span>
          </NavLink>

          <ul className="nav-links">
            {navItems.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className={({ isActive }) => isActive ? 'active' : ''} >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button className="nav-cta" aria-label="Buscar">
            <img src="/assets/icons/search-icon.svg" alt="" className="nav-cta-icon"/>
            Buscar
          </button>

          <button className="nav-mobile-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(o => !o)}>
            {open ? (
              <img src="/assets/icons/close-icon.svg" alt="Cerrar menú" className="nav-mobile-toggle-icon" />
            ) : (
              <img src="/assets/icons/menu-icon.svg" alt="Abrir menú" className="nav-mobile-toggle-icon" />
            )}
          </button>
        </div>
      </nav>

      <div className={`nav-mobile-menu${open ? ' open' : ''}`}>
        <ul className="nav-mobile-links">
          {navItems.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setOpen(false)} >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
