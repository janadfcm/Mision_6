import Link from "next/link";
import { getLabs } from "@/data/labs";

export const metadata = { title: "Laboratorios" };

// Lista de laboratorios ("/labs").
// Server Component "async": pide los datos en el servidor con await
// y el navegador recibe el HTML ya hecho.
export default async function LabsPage() {
  const labs = await getLabs();

  return (
    <section>
      <h1 className="text-4xl font-bold text-tinta-800">Laboratorios</h1>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {labs.map((lab) => (
          <li key={lab.slug} className="rounded-tarjeta bg-white p-5 shadow">
            <p className="font-mono text-sm text-slate-500">
              {lab.equipo} Team · {lab.nivel}
            </p>
            <h2 className="mt-1 text-xl font-bold">{lab.titulo}</h2>
            {/* Enlace a la ruta dinámica: /labs/sqli-tienda, etc. */}
            <Link href={`/labs/${lab.slug}`} className="mt-3 inline-block text-purpura-700 underline">
              Ver laboratorio
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
