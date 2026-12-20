import Link from "next/link";

interface CardNavegacaoProps {
  titulo: string;
  descricao: string;
  href: string;
}

export default function CardNavegacao({
  titulo,
  descricao,
  href,
}: CardNavegacaoProps) {
  return (
    <article className="rounded-xl border border-[#3B3155] bg-[#211B35] p-6">
      <Link href={href}>
        <h2 className="mb-1 text-xl font-semibold text-violet-100">{titulo}</h2>
        <p className="text-sm text-zinc-400">{descricao}</p>
      </Link>
    </article>
  );
}
