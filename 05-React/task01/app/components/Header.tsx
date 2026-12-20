import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex flex-col gap-6 bg-header p-4 sm:p-6 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <Image
          src="/logo.webp"
          alt=""
          width={1671}
          height={941}
          className="h-10 w-16 rounded-md object-cover"
        />
        <h1>Guia React/Next.js</h1>
      </div>
      <p>Um resumo dos estudos no VemSer</p>

      <nav
        aria-label="Navegação principal"
        className="flex flex-wrap gap-x-4 gap-y-2"
      >
        <Link href="/">Inicio</Link>

        <Link href="/transpilacao" className="whitespace-nowrap">
          Transpilação
        </Link>

        <Link href="/vite" className="whitespace-nowrap">
          React + Vite
        </Link>

        <Link href="/nextjs" className="whitespace-nowrap">
          Next.js
        </Link>
      </nav>
    </header>
  );
}
