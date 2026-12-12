import Link from "next/link";

// Página 404: se muestra cuando se llama a notFound()
// o cuando la URL no coincide con ninguna ruta.
export default function NotFound() {
  return (
    <section>
      <p className="font-mono text-sm text-ataque-600">404</p>
      <h1 className="mt-2 text-4xl font-bold text-tinta-800">
        Este laboratorio no existe
      </h1>
      <Link href="/labs" className="mt-6 inline-block text-purpura-700 underline">
        Volver a los laboratorios
      </Link>
    </section>
  );
}
