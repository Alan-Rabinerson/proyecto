export default function Clasificacion() {
  return (
    <section className="mx-auto max-w-3xl px-4 bg-white p-6 rounded-lg">
      <header>
        <h2 className="text-2xl font-bold">Iniciación — Visión y objetivos</h2>
        <p className="text-gray-600 mt-2">Remodelar la presencia digital de la Primera FEB para ofrecer un portal moderno, accesible y fácilmente gestionable por el equipo técnico.</p>
      </header>

      <section className="mt-4">
        <h3 className="text-lg font-semibold">Objetivos principales</h3>
        <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
          <li>Portal de noticias y comunicación oficial.</li>
          <li>Gestor de contenidos (CMS) para el staff de la FEB.</li>
          <li>Información de competición: calendario, resultados, fichas y clasificación.</li>
        </ul>
      </section>

      <section className="mt-4">
        <h3 className="text-lg font-semibold">Audiencias</h3>
        <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
          <li>Aficionados y público general</li>
          <li>Clubes y jugadores</li>
          <li>Prensa y patrocinadores</li>
        </ul>
      </section>
    </section>
  )
}

