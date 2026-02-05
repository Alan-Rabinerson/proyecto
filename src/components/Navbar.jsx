import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="bg-blue-900 text-primary sticky top-0 z-50 shadow">
      <div className="mx-auto max-w-5xl px-4 flex items-center justify-between py-3">
        <NavLink to="/" className="flex items-center gap-3">
          <img src="/assets/Primera_FEB.png" alt="Primera FEB logo" className="h-8 w-auto" />
          <span className="font-semibold">Primera FEB</span>
        </NavLink>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-6 text-blue-100">
            <li><NavLink to="/" className="hover:text-white">Inicio</NavLink></li>
            <li><NavLink to="/about" className="hover:text-white">Noticias</NavLink></li>
            <li><NavLink to="/planificacion" className="hover:text-white">Resultados</NavLink></li>
            <li><NavLink to="/bibliografia" className="hover:text-white">Equipos</NavLink></li>
            <li><NavLink to="/contact" className="hover:text-white">Contacto</NavLink></li>
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <button aria-label="buscar" className="p-2 rounded-full bg-blue-800/60 hover:bg-blue-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7 7 0 1112.65 6.65a7 7 0 013.99 9.99z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}