export default function Footer() {
  return (
    <footer className="border-t border-[#3B3155] bg-[#151124]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-sm text-zinc-400">
          Desenvolvido como material de apoio aos estudos.
        </p>

        <p className="text-xs text-zinc-500">
          © 2026 Guia React/Next.js.
        </p>

      </div>
    </footer>
  );
}