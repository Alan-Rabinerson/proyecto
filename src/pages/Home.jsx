export default function Home() {
  return (
    <main>
      <section className=" relative text-primary bg-accent">
        <div className="mx-auto max-w-5xl px-4 py-16 flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <p className="uppercase text-sm mb-2">El Partido de la Jornada</p>
            <div className="bg-white/10 rounded-lg p-6 flex items-center gap-6">
              <div className="text-center">
                <div className="text-6xl font-extrabold hero-score">85</div>
                <div className="text-sm ">Equipo Local</div>
              </div>
              <div className="text-2xl font-semibold text-blue-100/70">-</div>
              <div className="text-center">
                <div className="text-6xl font-extrabold hero-score">83</div>
                <div className="text-sm ">Visitante</div>
              </div>
            </div>

            <div className="mt-4">
              <a style={{backgroundColor: 'var(--color-primary)'}} className="inline-block text-white px-5 py-3 rounded font-semibold shadow" href="#">Seguir en directo</a>
            </div>
          </div>

          <div className="md:w-1/2">
            <div className="bg-white/8 rounded-lg p-4">
              <h4 className="text-white font-semibold">Widget de Resultados y Calendario</h4>
              <div className="mt-3 grid grid-cols-3 gap-3">
                <div className="card-widget bg-white/10 p-3 rounded">
                  <div className="text-sm text-blue-100">Equipo A</div>
                  <div className="font-bold text-lg">78-75</div>
                </div>
                <div className="card-widget bg-white/10 p-3 rounded">
                  <div className="text-sm text-blue-100">Equipo B</div>
                  <div className="font-bold text-lg">78-75</div>
                </div>
                <div className="card-widget bg-white/10 p-3 rounded">
                  <div className="text-sm text-blue-100">EN VIVO</div>
                  <div className="font-bold text-lg">—</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-gray-50">
        <div className="mx-auto max-w-5xl px-4">
          <h3 className="text-2xl font-bold mb-6">Sección de Noticias y Actualidad</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <article className="angled-card relative overflow-hidden rounded-lg">
              <div className="p-6 bg-white/90 text-gray-900">
                <h4 className="font-semibold">Nsea Estrella impulsa al Liderato</h4>
                <p className="text-sm text-gray-600 mt-2">Breve entradilla de la noticia para captar la atención del lector.</p>
              </div>
            </article>

            <article className="angled-card relative overflow-hidden rounded-lg">
              <div className="p-6 bg-white/90 text-gray-900">
                <h4 className="font-semibold">Fichaje Bomba: Pelc firma con los Lobos</h4>
                <p className="text-sm text-gray-600 mt-2">Detalles del fichaje y reacciones.</p>
              </div>
            </article>

            <article className="angled-card relative overflow-hidden rounded-lg">
              <div className="p-6 bg-white/90 text-gray-900">
                <h4 className="font-semibold">Fichaje Bámica: Pólis firma con los Lotres</h4>
                <p className="text-sm text-gray-600 mt-2">Resumen breve y enlaces a la ficha.</p>
              </div>
            </article>
          </div>

          <div className="mt-8">
            <h4 className="text-lg font-semibold mb-4">Bloque de Datos: "Líderes de Liga"</h4>
            <div className="flex gap-4">
              <div className="card p-4 text-center">
                <img src="/assets/Primera_FEB.png" alt="avatar" className="h-12 w-12 mx-auto rounded-full" />
                <p className="font-semibold mt-2">Val Arañón</p>
                <p className="text-sm text-gray-500">Puntos</p>
              </div>
              <div className="card p-4 text-center">
                <img src="/assets/Primera_FEB.png" alt="avatar" className="h-12 w-12 mx-auto rounded-full" />
                <p className="font-semibold mt-2">Puntíos</p>
                <p className="text-sm text-gray-500">Asistencias</p>
              </div>
              <div className="card p-4 text-center">
                <img src="/assets/Primera_FEB.png" alt="avatar" className="h-12 w-12 mx-auto rounded-full" />
                <p className="font-semibold mt-2">Redientes</p>
                <p className="text-sm text-gray-500">Rebotes</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
