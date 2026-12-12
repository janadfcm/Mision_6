import { notFound } from "next/navigation";
import { getLab } from "@/data/labs";
import FormularioInscripcion from "@/components/FormularioInscripcion";

// Ficha de un laboratorio ("/labs/[slug]"): RUTA DINÁMICA.
// La carpeta [slug] captura el trozo de la URL: en /labs/sqli-tienda, slug = "sqli-tienda".
// En Next 16, "params" es una promesa, por eso se usa await.
export default async function LabPage({ params }) {
  const { slug } = await params;
  const lab = await getLab(slug);

  // Si el laboratorio no existe, notFound() corta aquí
  // y Next muestra not-found.jsx con el código 404.
  if (!lab) {
    notFound();
  }

  return (
    <article>
      <p className="font-mono text-sm text-slate-500">
        {lab.equipo} Team · {lab.nivel}
      </p>
      <h1 className="mt-1 text-4xl font-bold text-tinta-800">{lab.titulo}</h1>
      <p className="mt-4 text-lg">{lab.descripcion}</p>

      {/* Único Client Component: el formulario necesita estado y eventos. */}
      <FormularioInscripcion lab={lab.slug} />
    </article>
  );
}
