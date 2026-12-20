import Card from "../../components/Card";
import CardCodigo from "../../components/CardCodigo";
import Footer from "../../components/Footer";

export default function Nextjs() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <header className="flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-widest text-violet-300">
            Framework React
          </span>

          <h2 className="text-3xl font-bold text-violet-50 md:text-4xl">
            Conhecendo o Next.js
          </h2>

          <p className="text-zinc-400">
            Next.js é um framework construído sobre React que oferece recursos
            para criação de aplicações web. Ele já possui ferramentas próprias
            para roteamento, renderização no servidor, otimização de imagens e
            outras funcionalidades, facilitando o desenvolvimento sem precisar
            configurar tudo manualmente.
          </p>
        </header>

        <section className="flex flex-col gap-4">
          <header className="flex flex-col gap-2">
            <h3 className="text-2xl font-semibold text-violet-100">
              Sistemas de roteamento
            </h3>

            <p className="text-zinc-400">
              O Next.js possui dois sistemas de roteamento. Ambos utilizam a
              estrutura de pastas e arquivos para definir as rotas da aplicação,
              mas possuem algumas diferenças na forma de organizar as páginas.
            </p>
          </header>

          <section className="grid gap-4 md:grid-cols-2">
            <CardCodigo
              titulo="App Router"
              descricao="É o sistema mais moderno do Next.js. Utiliza a pasta app e permite trabalhar com layouts compartilhados, Server Components e recursos de carregamento."
              codigo={`app/
├── page.tsx
├── layout.tsx
├── sobre/
│   └── page.tsx
└── contato/
    └── page.tsx`}
            />

            <CardCodigo
              titulo="Pages Router"
              descricao="É o sistema tradicional de roteamento. Utiliza a pasta pages e continua sendo suportado pelo Next.js, principalmente em aplicações existentes."
              codigo={`pages/
├── index.tsx
├── sobre.tsx
├── contato.tsx
├── _app.tsx
└── _document.tsx`}
            />
          </section>

          <Card
            titulo="Como funciona?"
            descricao="No App Router, cada pasta representa um segmento da URL e o arquivo page.tsx define o conteúdo daquela rota. Por exemplo, app/sobre/page.tsx corresponde à rota /sobre. No Pages Router, os próprios arquivos dentro de pages definem as rotas."
          />
        </section>

        <section className="flex flex-col gap-4">
          <header className="flex flex-col gap-2">
            <h3 className="text-2xl font-semibold text-violet-100">
              Server Components e Client Components
            </h3>

            <p className="text-zinc-400">
              No App Router, os componentes são Server Components por padrão.
              Porém, também podemos criar Client Components quando precisamos de
              interações no navegador. Cada um possui uma responsabilidade
              diferente.
            </p>
          </header>

          <section className="grid gap-4 md:grid-cols-2">
            <CardCodigo
              titulo="Server Components"
              descricao="São renderizados no servidor. São úteis para buscar dados, acessar recursos do backend e manter determinadas operações fora do navegador. Seu código não precisa ser enviado como JavaScript para o cliente."
              codigo={`export default async function Page() {
  return (
    <main>
      <h1>Conteúdo do servidor</h1>
    </main>
  );
}`}
            />

            <CardCodigo
              titulo="Client Components"
              descricao='São utilizados quando precisamos de recursos do navegador, como eventos, estados e efeitos. Para definir um componente como Client Component, utilizamos a diretiva "use client".'
              codigo={`"use client";

import { useState } from "react";

export default function Contador() {
  const [x, setX] = useState(0);

  return (
    <button onClick={() => setX(x + 1)}>
      Cliques: {x}
    </button>
  );
}`}
            />
          </section>

          <Card
            titulo="Qual a diferença?"
            descricao='Server Components executam sua lógica no servidor, enquanto Client Components permitem criar partes interativas da aplicação. Isso não significa que precisamos transformar a página inteira em Client Component: podemos manter a maior parte no servidor e utilizar "use client" somente onde for necessário.'
          />
        </section>

        <section className="flex flex-col gap-4">
          <header className="flex flex-col gap-2">
            <h3 className="text-2xl font-semibold text-violet-100">
              O componente Link
            </h3>

            <p className="text-zinc-400">
              Assim como o React Router possui o componente Link, o Next.js
              também disponibiliza sua própria versão para navegação entre
              páginas. Ele permite trocar de rota sem precisar recarregar o
              documento inteiro, além de oferecer recursos como o
              pré-carregamento de páginas.
            </p>
          </header>

          <CardCodigo
            titulo="Exemplo de navegação"
            descricao="Importamos Link de next/link e utilizamos a propriedade href para indicar o destino da navegação."
            codigo={`import Link from "next/link";

export default function Menu() {
  return (
    <nav>
      <Link href="/">Início</Link>
      <Link href="/vite">React + Vite</Link>
      <Link href="/nextjs">Next.js</Link>
    </nav>
  );
}`}
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
