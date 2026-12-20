interface CardProps {
  titulo: string;
  descricao: string;
}

export default function Card({ titulo, descricao }: CardProps) {
  return (
    <article className="rounded-xl border border-[#3B3155] bg-[#211B35] p-6">
      <h3 className="mb-2 text-xl font-semibold text-violet-100">{titulo}</h3>

      <p className="leading-relaxed text-zinc-400">{descricao}</p>
    </article>
  );
}
