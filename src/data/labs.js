// "Base de datos" de laboratorios: un array en memoria.
// En una app real esto vendría de una base de datos o de otra API.
const labs = [
  {
    slug: "sqli-tienda",
    titulo: "SQLi en la tienda",
    equipo: "Red",
    nivel: "Básico",
    descripcion:
      "Una tienda online mal programada. Aprende a encontrar una inyección SQL en el buscador y a explicar cómo se arregla.",
  },
  {
    slug: "logs-sospechosos",
    titulo: "Logs sospechosos",
    equipo: "Blue",
    nivel: "Básico",
    descripcion:
      "Revisa los registros de un servidor y localiza el momento exacto en que alguien entró sin permiso.",
  },
  {
    slug: "phishing-simulado",
    titulo: "Phishing simulado",
    equipo: "Purple",
    nivel: "Intermedio",
    descripcion:
      "Prepara una campaña de phishing de prueba y, después, las reglas para detectarla.",
  },
  {
    slug: "fuerza-bruta-ssh",
    titulo: "Fuerza bruta contra SSH",
    equipo: "Red",
    nivel: "Intermedio",
    descripcion:
      "Ataca un servidor SSH de laboratorio con contraseñas débiles y comprueba cómo lo frena un límite de intentos.",
  },
];

// Devuelve todos los laboratorios.
// Es "async" para que se use igual que un fetch: con await.
export async function getLabs() {
  return labs;
}

// Devuelve un laboratorio por su slug, o undefined si no existe.
export async function getLab(slug) {
  return labs.find((lab) => lab.slug === slug);
}
