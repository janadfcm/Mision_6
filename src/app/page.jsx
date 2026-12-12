import Link from "next/link";

// Portada ("/"). Server Component.
export default function Home() {
  return (
    <section>
      <p className="font-mono text-sm text-purpura-700">$ whoami</p>
      <h1 className="mt-2 text-5xl font-bold text-tinta-800">we_are_root</h1>
      <p className="mt-4 text-lg">
        Academia de hacking ético. Aprende a atacar y a defender en laboratorios
        preparados para ello.
      </p>

      <Link
        href="/labs"
        className="mt-8 inline-block rounded-tarjeta bg-purpura-600 px-5 py-3 text-white"
      >
        Ver laboratorios
      </Link>
    </section>
  );
}
