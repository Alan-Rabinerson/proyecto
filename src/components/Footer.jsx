import { NavLink } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">

          {/* Brand */}
          <div>
            <NavLink to="/" className="footer-logo">
              <img
                src="/assets/logo_primera_FEB.png"
                alt="Primera FEB"
                className="footer-logo-icon"
              />
              <span className="footer-logo-text">
                PRIMERA <span>FEB</span>
              </span>
            </NavLink>
            <p className="footer-desc">
              Portal de referencia de la Primera FEB, la segunda liga de baloncesto de España. Clasificaciones, resultados y estadísticas de los 17 equipos de la competición.
            </p>
            <div className="footer-social">
              <a href="#" className="social-btn" aria-label="X / Twitter">𝕏</a>
              <a href="#" className="social-btn" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="TikTok">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* La Competición */}
          <div>
            <div className="footer-col-title">La Competición</div>
            <ul className="footer-links">
              <li><a href="/#clasificacion">Clasificación</a></li>
              <li><a href="/#partidos">Resultados</a></li>
              <li><a href="/#partidos">Calendario</a></li>
              <li><a href="/#equipos">Equipos</a></li>
              <li>
                <a href="/#noticias">
                  Noticias <span className="footer-badge">New</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Información */}
          <div>
            <div className="footer-col-title">Información</div>
            <ul className="footer-links">
              <li><NavLink to="/planificacion">Planificación</NavLink></li>
              <li><NavLink to="/primera-feb">Temporada 2025/26</NavLink></li>
              <li><NavLink to="/bibliografia">Bibliografía</NavLink></li>
              <li><a href="#">Formato de competición</a></li>
              <li><a href="#">Estadísticas avanzadas</a></li>
            </ul>
          </div>

          {/* Proyecto */}
          <div>
            <div className="footer-col-title">Proyecto</div>
            <ul className="footer-links">
              <li><NavLink to="/contact">Contacto</NavLink></li>
              <li><a href="#">Sobre este portal</a></li>
              <li><a href="https://www.feb.es" target="_blank" rel="noreferrer">FEB Oficial ↗</a></li>
              <li><a href="https://www.feb.es/primerafeb/inicio.aspx" target="_blank" rel="noreferrer">Primera FEB ↗</a></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© {year} Portal Primera FEB — Proyecto académico. No afiliado a la Federación Española de Baloncesto.</span>
          <div className="footer-bottom-links">
            <a href="#">Privacidad</a>
            <a href="#">Aviso legal</a>
            <NavLink to="/contact">Contacto</NavLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
