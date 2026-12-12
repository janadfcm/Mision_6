"use client"; // Client Component: usa estado (useState) y eventos (onSubmit).

import { useState } from "react";

// Formulario para apuntarse a un laboratorio.
// Envía los datos a NUESTRO Route Handler (/api/inscripciones) con fetch.
export default function FormularioInscripcion({ lab }) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  async function enviar(evento) {
    evento.preventDefault(); // que el navegador no recargue la página

    const respuesta = await fetch("/api/inscripciones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, lab }),
    });
    const datos = await respuesta.json();

    // respuesta.ok es true si el código es 2xx (aquí, 201).
    if (respuesta.ok) {
      setMensaje(`Inscripción n.º ${datos.id} hecha. ¡Nos vemos en el lab!`);
      setNombre("");
      setEmail("");
    } else {
      setMensaje(`Error: ${datos.error}`);
    }
  }

  return (
    <form onSubmit={enviar} className="mt-10 rounded-tarjeta bg-white p-6 shadow">
      <h2 className="text-xl font-bold">Apúntate a este laboratorio</h2>

      <label className="mt-4 block">
        Nombre
        <input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="mt-1 block w-full rounded border p-2"
        />
      </label>

      <label className="mt-4 block">
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 block w-full rounded border p-2"
        />
      </label>

      <button type="submit" className="mt-6 rounded-tarjeta bg-purpura-600 px-5 py-2 text-white">
        Inscribirme
      </button>

      {mensaje && <p className="mt-4 font-mono text-sm">{mensaje}</p>}
    </form>
  );
}
