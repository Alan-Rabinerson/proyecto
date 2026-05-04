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
              <a href="#" className="social-btn" aria-label="X / Twitter">
                <img src="/assets/icons/twitter.svg" alt="X / Twitter" />
              </a>
              <a href="#" className="social-btn" aria-label="Instagram">
                <img src="/assets/icons/instagram.svg" alt="Instagram" />
              </a>
              <a href="#" className="social-btn" aria-label="YouTube">
                <img src="/assets/icons/youtube.svg" alt="YouTube" />
              </a>
              <a href="#" className="social-btn" aria-label="TikTok">
                <img src="/assets/icons/tiktok.svg" alt="TikTok" />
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
