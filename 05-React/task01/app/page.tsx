import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (

    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10">
     
      <section className="flex flex-col gap-4">
        
        <span className="text-sm font-semibold uppercase tracking-widest text-violet-300">
          Guia de estudos
        </span>

        <h2 className="text-4xl font-bold text-violet-50 md:text-5xl">
          Explorando o universo React
        </h2>

        <p className="max-w-2xl text-lg text-zinc-400">
          Um material de consulta sobre TypeScript, React, Vite e Next.js,
          reunindo os principais conceitos estudados.
        </p>
      </section>

      <Image
        src="/hero-guia.webp"
        alt="Ilustração de desenvolvimento web com React e Next.js"
        width={1671}
        height={941}
        className="h-auto w-full rounded-2xl border border-[#3B3155]"
      />

      <section className="grid gap-4 md:grid-cols-3">
        <Link
          href="/transpilacao"
          className="rounded-xl border border-[#3B3155] bg-[#211B35] p-6 transition-colors hover:bg-[#31264F]"
        >
          <h3 className="mb-2 text-xl font-semibold text-violet-100">
            TypeScript
          </h3>
          <p className="text-sm text-zinc-400">
            Entenda como o TypeScript é convertido para JavaScript.
          </p>
        </Link>

        <Link
          href="/vite"
          className="rounded-xl border border-[#3B3155] bg-[#211B35] p-6 transition-colors hover:bg-[#31264F]"
        >
          <h3 className="mb-2 text-xl font-semibold text-violet-100">
            React + Vite
          </h3>
          <p className="text-sm text-zinc-400">
            Conheça os fundamentos do React e o funcionamento do Vite.
          </p>
        </Link>

        <Link
          href="/nextjs"
          className="rounded-xl border border-[#3B3155] bg-[#211B35] p-6 transition-colors hover:bg-[#31264F]"
        >
          <h3 className="mb-2 text-xl font-semibold text-violet-100">
            Next.js
          </h3>
          <p className="text-sm text-zinc-400">
            Explore os recursos e as arquiteturas de roteamento do Next.js.
          </p>
        </Link>
      </section>
    </main>
  );
}
