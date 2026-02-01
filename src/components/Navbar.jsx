import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="bg-white border-b">
      <div className="mx-auto max-w-5xl px-4 flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/assets/Primera_FEB.png" alt="Primera FEB logo" className="h-8 w-auto" />
          <span className="font-semibold text-gray-900">Primera FEB</span>
        </Link>

        <nav>
          <ul className="flex items-center gap-4 text-gray-700">
            <li><Link to="/" className="hover:text-blue-700">Inicio</Link></li>
            <li><Link to="/about" className="hover:text-blue-700">Iniciación</Link></li>
            <li><Link to="/planificacion" className="hover:text-blue-700">Planificación</Link></li>
            <li><Link to="/bibliografia" className="hover:text-blue-700">Bibliografía</Link></li>
            <li><Link to="/contact" className="hover:text-blue-700">Contacto</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}