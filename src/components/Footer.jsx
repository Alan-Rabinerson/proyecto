export default function Footer() {
  return (
    <footer className="bg-transparent text-gray-600">
      <div className="mx-auto max-w-5xl px-4 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-gray-900">Primera FEB</p>
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} — TFG</p>
        </div>

        <div className="text-sm text-gray-600">
          <p>Administración: <span className="text-gray-500">/admin</span></p>
          <p>Contacto: <a href="mailto:info@primerafeb.example" className="text-blue-600">info@primerafeb.example</a></p>
        </div>

        <div className="flex items-center gap-3">
          <a href="#" aria-label="twitter" className="text-blue-500 hover:underline">Twitter</a>
          <a href="#" aria-label="instagram" className="text-pink-500 hover:underline">Instagram</a>
        </div>
      </div>
    </footer>
  )
}

