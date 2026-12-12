import { getLab } from "@/data/labs";

// ROUTE HANDLER: nuestro propio mini-API en /api/inscripciones.
// No es una página: devuelve JSON. Cada función exportada es un método HTTP.

// Las inscripciones se guardan en memoria, en globalThis, para que no se
// borren cada vez que Next recarga este fichero en desarrollo.
// (Al reiniciar el servidor sí se pierden: no hay base de datos.)
globalThis.inscripciones ??= [];

// GET /api/inscripciones → lista de inscripciones (200 OK).
export async function GET() {
  return Response.json(globalThis.inscripciones);
}

// POST /api/inscripciones → crea una inscripción.
// Recibe un JSON: { "nombre": "...", "email": "...", "lab": "sqli-tienda" }
export async function POST(request) {
  const datos = await request.json();

  // 400 Bad Request: faltan datos.
  if (!datos.nombre || !datos.email || !datos.lab) {
    return Response.json(
      { error: "Faltan el nombre, el email o el laboratorio" },
      { status: 400 }
    );
  }

  // 404 Not Found: el laboratorio no existe.
  const lab = await getLab(datos.lab);
  if (!lab) {
    return Response.json({ error: "Ese laboratorio no existe" }, { status: 404 });
  }

  const inscripcion = {
    id: globalThis.inscripciones.length + 1,
    nombre: datos.nombre,
    email: datos.email,
    lab: datos.lab,
  };
  globalThis.inscripciones.push(inscripcion);

  // 201 Created: se ha creado algo nuevo.
  return Response.json(inscripcion, { status: 201 });
}
