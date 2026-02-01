export default function Home() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 grid md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold">Primera FEB — Portal renovado</h2>
          <p className="text-gray-600 mt-2">Centralizamos noticias, calendario, resultados y fichas de partido en una experiencia rápida y accesible para aficionados y clubes.</p>
          <div className="mt-4 flex gap-3">
            <a className="bg-blue-700 text-white px-4 py-2 rounded" href="/about">Leer proyecto</a>
            <a className="border px-4 py-2 rounded text-gray-700" href="/planificacion">Ver planificación</a>
          </div>

          <div className="mt-6 grid gap-4">
            <h3 className="text-xl font-semibold">Noticias recientes</h3>
            <article className="card">
              <h4 className="font-semibold">Comunicado oficial — Apertura de temporada</h4>
              <p className="text-gray-500">Resumen breve de la noticia para captar atención. <a href="#" className="text-blue-600">Leer más</a></p>
            </article>
            <article className="card">
              <h4 className="font-semibold">Resultados jornada 1</h4>
              <p className="text-gray-500">Resultados y actas destacadas. <a href="#" className="text-blue-600">Leer más</a></p>
            </article>
          </div>
        </div>

        <aside className="md:col-span-1 flex flex-col gap-4">
          <div className="card">
            <h4 className="font-semibold">Próximo partido</h4>
            <p className="text-gray-500">Dom, 18:00 — Club A vs Club B</p>
            <a className="mt-2 inline-block border px-3 py-1 rounded text-gray-700" href="#">Ver ficha</a>
          </div>

          <div className="card">
            <h4 className="font-semibold">Clasificación</h4>
            <p className="text-gray-500">Equipo A • 1º — Equipo B • 2º</p>
          </div>

          <div className="card">
            <h4 className="font-semibold">Calendario</h4>
            <p className="text-gray-500">Próximas fechas y eventos.</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
