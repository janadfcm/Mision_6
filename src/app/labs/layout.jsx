// Layout ANIDADO: solo envuelve las páginas que empiezan por /labs
// (la lista y cada ficha). Va dentro del layout raíz.
export default function LabsLayout({ children }) {
  return (
    <div>
      <p className="mb-6 font-mono text-sm text-purpura-700">~/labs</p>
      {children}
    </div>
  );
}
