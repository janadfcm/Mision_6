import Link from "next/link";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// next/font descarga las fuentes al compilar y las sirve desde nuestro
// dominio. "variable" es el nombre de la variable CSS que usa globals.css.
const grotesk = Space_Grotesk({
  variable: "--fuente-grotesk",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--fuente-mono",
  subsets: ["latin"],
});

// Título por defecto. "template" hace que cada página ponga su título delante.
export const metadata = {
  title: {
    default: "we_are_root · Academia de hacking ético",
    template: "%s · we_are_root",
  },
  description: "Academia de hacking ético: laboratorios propios y autorizados.",
};

// Layout raíz: envuelve TODAS las páginas (cabecera + contenido + pie).
// Es un Server Component: no lleva "use client".
export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${grotesk.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col bg-papel font-display text-slate-800">
        <header className="bg-tinta-800 text-white">
          <nav className="mx-auto flex max-w-4xl gap-6 px-6 py-4">
            <Link href="/" className="font-mono font-bold">
              we_are_root
            </Link>
            <Link href="/labs">Laboratorios</Link>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-10">
          {children}
        </main>

        <footer className="py-6 text-center text-sm text-slate-500">
          Solo en entornos propios o autorizados.
        </footer>
      </body>
    </html>
  );
}
