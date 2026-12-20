interface CardCodigoProps {
  titulo: string;
  descricao: string;
  codigo: string;
}

export default function CardCodigo({ titulo, descricao, codigo }: CardCodigoProps) {
  return (
    <article className="rounded-xl border border-[#3B3155] bg-[#211B35] p-6">
      <h3 className="mb-3 text-xl font-semibold text-violet-100">{titulo}</h3>

      <p className="mb-4 text-sm text-zinc-400">{descricao}</p>

      <pre className="overflow-x-auto rounded-lg bg-[#0F0D1A] p-4 text-sm text-violet-200">
        <code>{codigo}</code>
      </pre>
    </article>
  );
}
