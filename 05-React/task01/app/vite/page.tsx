import CardCodigo from "../../components/CardCodigo";
import Footer from "../../components/Footer";

export default function Vite() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <header className="flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-widest text-violet-300">
            Biblioteca e ferramentas
          </span>

          <h2 className="text-3xl font-bold text-violet-50 md:text-4xl">
            React + Vite
          </h2>

          <p className="text-zinc-400">
            React é uma biblioteca JavaScript utilizada para construir
            interfaces por meio de componentes reutilizáveis (Como os cards
            desta página). O Vite é uma ferramenta de desenvolvimento e build
            que facilita a criação dessas aplicações.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          <CardCodigo
            titulo="React DOM"
            descricao="É o pacote responsável por conectar os componentes React ao DOM do navegador. Ele permite que a interface seja renderizada e atualizada na página."
            codigo={`import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")!).render(
  <App />
);`}
          />

          <CardCodigo
            titulo="Vite"
            descricao="É uma ferramenta que oferece servidor de desenvolvimento rápido e processo de build para preparar a aplicação para produção."
            codigo={`npm create vite@latest meu-projeto
cd meu-projeto
npm install
npm run dev`}
          />
        </section>

        <section className="flex flex-col gap-4">
          <header className="flex flex-col gap-2">
            <h3 className="text-2xl font-semibold text-violet-100">
              React Router e SPA
            </h3>

            <p className="text-zinc-400">
              React Router é uma biblioteca de roteamento para aplicações React.
              Ele permite navegar entre diferentes páginas sem recarregar o
              documento HTML, característica comum em aplicações SPA (Single
              Page Application). Note que quando você navega entre as páginas
              desse site, em nenhum momento o navegador precisa recarregar a
              página em si.
            </p>
          </header>

          <CardCodigo
            titulo="Exemplo de roteamento"
            descricao="BrowserRouter habilita o roteamento, Routes agrupa as rotas, Route define os caminhos e Link permite navegar entre eles."
            codigo={`import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </BrowserRouter>
  );
}`}
          />

          <p className="text-sm text-zinc-500">
            Instalação: npm install react-router
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
