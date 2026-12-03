// Portada provisional (parte 1): solo comprueba que el @theme y las fuentes
// funcionan. La portada de verdad llega en la parte 2.
export default function Home() {
  return (
    <main className="mx-auto max-w-3xl flex-1 px-6 py-seccion">
      <p className="font-mono text-sm text-purpura-700 dark:text-purpura-300">
        $ whoami
      </p>
      <h1 className="mt-2 text-5xl font-bold text-tinta-800 dark:text-white">
        we_are_root
      </h1>
      <p className="mt-4 text-lg">
        Academia de hacking ético. Próximamente: laboratorios.
      </p>
      <div className="mt-8 flex gap-3">
        <span className="rounded-tarjeta bg-ataque-600 px-4 py-2 text-white">Red</span>
        <span className="rounded-tarjeta bg-defensa-600 px-4 py-2 text-white">Blue</span>
        <span className="rounded-tarjeta bg-purpura-600 px-4 py-2 text-white">Purple</span>
      </div>
    </main>
  );
}
