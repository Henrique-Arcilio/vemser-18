import Image from "next/image";
import NavigationCard from "../components/CardNavegacao";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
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
          alt="Ilustração do guia React e Next.js"
          width={800}
          height={600}
          loading="eager"
          className="mx-auto"
        />

        <section className="grid gap-4 md:grid-cols-3">
          <NavigationCard
            titulo="TypeScript"
            descricao="Entenda como o TypeScript é convertido para JavaScript."
            href="/transpilacao"
          />

          <NavigationCard
            titulo="React + Vite"
            descricao="Conheça os fundamentos do React e o funcionamento do Vite."
            href="/vite"
          />

          <NavigationCard
            titulo="Next.js"
            descricao="Explore os recursos e as arquiteturas de roteamento do Next.js."
            href="/nextjs"
          />
        </section>
      </main>

      <Footer />
    </>
  );
}
