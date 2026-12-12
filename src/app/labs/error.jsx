"use client"; // error.jsx tiene que ser un Client Component (lo exige Next).

// Se muestra si algo falla al cargar /labs o una ficha (por ejemplo,
// si getLabs() lanzara un error). El resto de la página sigue funcionando.
// "retry" vuelve a intentar cargar esa parte de la página.
export default function Error({ retry }) {
  return (
    <section>
      <h1 className="text-2xl font-bold text-ataque-600">
        No se han podido cargar los laboratorios
      </h1>
      <button
        onClick={() => retry()}
        className="mt-4 rounded-tarjeta bg-tinta-800 px-4 py-2 text-white"
      >
        Reintentar
      </button>
    </section>
  );
}
