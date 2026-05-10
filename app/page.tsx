export default function DarkingMenuSite() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-black"></div>

      <div className="relative z-10 max-w-3xl text-center">
        <img 
          src="/images/darking-logo.png" 
          alt="Darking Menu Logo" 
          className="mx-auto mb-6 w-32 h-32 object-contain"
        />
        <h1 className="text-6xl font-extrabold tracking-wide text-red-500 drop-shadow-lg">
          DARKING MENU
        </h1>

        <p className="mt-6 text-lg text-gray-300 leading-relaxed">
          Menu novo criado para superar o DZN e amassar nos campeonatos de Ilha Bela.
          Para adquirir, basta ir na aba de baixar ou vá no Discord.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button className="bg-red-600 hover:bg-red-700 transition-all px-8 py-3 rounded-2xl text-lg font-bold shadow-2xl">
            BAIXAR
          </button>

          <a 
            href="https://discord.gg/wJ6ZUUDzq" 
            target="_blank" 
            rel="noopener noreferrer"
            className="border border-red-500 hover:bg-red-500/10 transition-all px-8 py-3 rounded-2xl text-lg font-bold"
          >
            DISCORD
          </a>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 border border-red-500/20 rounded-3xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold text-red-400">Xit bib</h2>
          </div>

          <div className="bg-zinc-900 border border-red-500/20 rounded-3xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold text-red-400">Executor Mobile</h2>
          </div>

          <div className="bg-zinc-900 border border-red-500/20 rounded-3xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold text-red-400">Executor PC</h2>
          </div>
        </div>
      </div>

      <footer className="relative z-10 mt-20 text-gray-500 text-sm">
        © 2026 Darking Menu - Todos os direitos reservados.
      </footer>
    </div>
  );
}
