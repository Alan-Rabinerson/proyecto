export default function Contact() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-2xl font-bold">Contacto</h2>
          <p className="mt-2 text-gray-600">Si necesitas más información o deseas colaborar, escríbenos.</p>
          <p className="mt-4 text-gray-500">Email: <a href="mailto:info@primerafeb.example" className="text-blue-600">info@primerafeb.example</a></p>
        </div>

        <form className="card" onSubmit={(e) => e.preventDefault()}>
          <label className="block mb-3">
            <div className="text-sm text-gray-700">Nombre</div>
            <input className="mt-1 w-full border rounded px-3 py-2" type="text" name="name" />
          </label>
          <label className="block mb-3">
            <div className="text-sm text-gray-700">Correo</div>
            <input className="mt-1 w-full border rounded px-3 py-2" type="email" name="email" />
          </label>
          <label className="block mb-3">
            <div className="text-sm text-gray-700">Mensaje</div>
            <textarea className="mt-1 w-full border rounded px-3 py-2" name="message" rows="4"></textarea>
          </label>
          <div className="text-right">
            <button className="bg-blue-700 text-white px-4 py-2 rounded" type="submit">Enviar</button>
          </div>
        </form>
      </div>
    </section>
  )
}
