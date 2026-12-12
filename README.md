# we_are_root · Laboratorios (Misión 6, Next.js)

## Descripción

Web de **we_are_root**, la academia de hacking ético de la M5, hecha con **Next.js 16 (App Router)** y **Tailwind v4**.
Tiene una lista de laboratorios, una ficha para cada uno y un formulario para apuntarse que envía los datos a un API propio.

La idea fue hacerlo **sencillo**: pocas piezas, y cada una cubre un punto del enunciado.

### Estructura

```
src/
├── data/labs.js                      → los datos (array en memoria) y getLabs() / getLab(slug)
├── components/
│   └── FormularioInscripcion.jsx     → formulario ("use client"), hace fetch al API
└── app/
    ├── layout.jsx                    → layout raíz: cabecera, <main> y pie para todas las páginas
    ├── page.jsx                      → portada ( / )
    ├── not-found.jsx                 → página 404
    ├── globals.css                   → Tailwind + @theme con los colores de la M5
    ├── labs/
    │   ├── layout.jsx                → layout anidado: solo para /labs y sus fichas
    │   ├── page.jsx                  → lista de laboratorios ( /labs )
    │   ├── error.jsx                 → si falla la carga de /labs ("use client")
    │   └── [slug]/page.jsx           → ficha de un laboratorio ( /labs/sqli-tienda ) → RUTA DINÁMICA
    └── api/inscripciones/route.js    → ROUTE HANDLER: GET y POST /api/inscripciones
```

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Abrir http://localhost:3000.

## Qué pide el enunciado y dónde está

| Requisito | Dónde |
|---|---|
| App Router con layouts anidados | `app/layout.jsx` (raíz) y `app/labs/layout.jsx` (anidado) |
| Ruta dinámica | `app/labs/[slug]/page.jsx`, con `await params` |
| Server Components por defecto | todas las páginas y layouts; ninguna lleva `"use client"` |
| `"use client"` solo donde hay interactividad | `FormularioInscripcion.jsx` (usa `useState` y `onSubmit`) y `error.jsx` (Next obliga a que sea de cliente) |
| Route Handler propio | `app/api/inscripciones/route.js` |
| Route Handler consumido desde la app | el formulario hace `fetch("/api/inscripciones", { method: "POST" })` |
| Data fetching en el servidor | `labs/page.jsx` y `[slug]/page.jsx` son `async` y hacen `await getLabs()` / `await getLab(slug)` |
| Errores | `notFound()` si el laboratorio no existe → `not-found.jsx` (404); `labs/error.jsx` si falla la carga |

## El API: `/api/inscripciones`

| Método | Qué hace | Código |
|---|---|---|
| `GET` | Devuelve todas las inscripciones | 200 |
| `POST` | Crea una inscripción con `{ nombre, email, lab }` | **201** si se crea |
| `POST` | Si falta algún dato | **400** |
| `POST` | Si el laboratorio no existe | **404** |

Las inscripciones se guardan en memoria, en `globalThis`, porque no hay base de datos. Si se reinicia el servidor, se pierden.

## Uso de IA

**Herramienta:** Claude Code, un agente de código que trabaja en la terminal sobre el repositorio.

**Qué delegué:** la IA escribió el código y este README. Yo elegí el tema (el mismo de la M5) y le marqué cómo tenía que ser el código. Después repasé cada fichero con una explicación por partes.

**Instrucciones que le di:**
- Que el código fuera **lo más sencillo posible y fácil de defender**, porque el profesor nos dijo que no hiciéramos «castillos». Que tuviera solo los comentarios justos para que me sirvieran de explicación.
- Que reutilizara el tema y los colores de we_are_root de la M5.

**Supervisión: dónde se equivocó o habría fallado y cómo lo vi:**
- **`error.jsx` con `reset` → `retry`.** En los apuntes de la U6, `error.jsx` recibe `reset`. La documentación de esta versión (`node_modules/next/dist/docs`) dice que en Next 16 se usa `retry()`, que vuelve a pedir los datos. `reset()` solo vuelve a pintar el componente. Lo comprobamos leyendo la documentación de la versión instalada, como pide el `AGENTS.md` del proyecto.
- **Simplificar la parte 1.** La primera versión (parte 1) traía modo oscuro manual, colores que no se usaban y una animación. Como no había botón de tema, las clases `dark:` no hacían nada, así que se quitaron.

**Cómo lo verifiqué:**
- `npm run build` sin errores y `npx eslint src` sin avisos.
- Con la app arrancada, probé cada ruta y cada código del API con `curl`:
  - `/`, `/labs` y `/labs/sqli-tienda` → 200;
  - `/labs/no-existe` → 404;
  - `POST` vacío → 400;
  - `POST` con un laboratorio que no existe → 404;
  - `POST` correcto → 201;
  - después del `POST`, `GET` devuelve la inscripción creada.

## Autopsia

1. **Datos en un fichero en vez de una base de datos o un API externo.** `getLabs()` y `getLab()` leen un array, pero son `async` y se usan con `await`, igual que un `fetch`. Si mañana los datos vinieran de una base de datos, solo cambiaría `data/labs.js`; las páginas seguirían igual. *Alternativa descartada:* pedir los datos a mi propio API (`fetch("/api/labs")`) desde el Server Component. Es una petición HTTP a mí misma que no hace falta: el servidor ya tiene los datos a mano.
2. **Inscripciones en memoria (`globalThis`).** Es lo más simple que funciona, pero los datos se pierden al reiniciar el servidor. Con varios servidores, como en Vercel, cada uno tendría su propia lista. *Alternativa descartada:* una base de datos (SQLite, Postgres). Para la misión era un castillo: más dependencias y más cosas que explicar.
