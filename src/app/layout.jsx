import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// next/font descarga las fuentes al compilar y las sirve desde nuestro
// dominio. "variable" es el nombre de la variable CSS que usa @theme inline
// en globals.css (font-display, font-mono).
const grotesk = Space_Grotesk({
  variable: "--fuente-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--fuente-mono",
  subsets: ["latin"],
  display: "swap",
});

// Metadatos por defecto. "template" hace que cada página ponga su título
// delante: "SQLi en la tienda · we_are_root".
export const metadata = {
  title: {
    default: "we_are_root · Academia de hacking ético",
    template: "%s · we_are_root",
  },
  description:
    "we_are_root, academia de hacking ético: aprende a atacar y a defender en laboratorios propios y autorizados.",
};

// Layout raíz: envuelve TODAS las páginas. Server Component (sin "use client").
export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${grotesk.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-papel font-display text-slate-800 dark:bg-tinta-950 dark:text-slate-300">
        {children}
      </body>
    </html>
  );
}
