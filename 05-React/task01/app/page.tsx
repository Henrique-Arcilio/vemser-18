
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col gap-8 p-6">
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-headline-lg">Bem-vindo ao guia!</h2>
        <p>
          Explore os principais conceitos de React, TypeScript e Next.js
          apresentados neste material.
        </p>
        <Image
          src="/hero-guia.webp"
          alt="Ilustração de desenvolvimento web com React e Next.js"
          width={1671}
          height={941}
          className="h-auto w-full rounded-xl"
          priority
        />
      </section>
    </main>
  );
}
