import CardCodigo from "../components/CardCodigo";
import Footer from "../components/Footer";

export default function Transpilacao() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-10">
        <header className="flex flex-col gap-3">
          <h2 className="text-3xl font-bold text-violet-50">
            Transpilação de TypeScript para JavaScript
          </h2>

          <p className="text-zinc-400">
            O TypeScript é um superset do JavaScript, ou seja, ele mantém os
            recursos do JavaScript e adiciona funcionalidades próprias, como a
            tipagem estática. Essa tipagem permite definir quais tipos de
            valores uma variável, parâmetro ou função deve receber. Como o
            navegador executa JavaScript e não TypeScript, o código precisa ser
            transpilado antes de ser utilizado.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          <CardCodigo
            titulo="TypeScript"
            descricao="Neste exemplo, os parâmetros x e y devem ser números. O TypeScript consegue identificar o erro antes da execução."
            codigo={`function somar(x: number, y: number) {
  return x + y;
}

somar(10, "a"); // Erro de tipagem`}
          />

          <CardCodigo
            titulo="JavaScript"
            descricao="Durante a transpilação, as anotações de tipo são removidas. O código resultante é JavaScript válido."
            codigo={`function somar(x, y) {
  return x + y;
}

const resultado = somar(10, 20);`}
          />
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="text-2xl font-bold text-violet-100">
            Tipagem estática x tempo de execução
          </h3>

          <p className="text-zinc-400">
            A tipagem estática funciona durante o desenvolvimento e na
            compilação. Ela permite que o TypeScript encontre erros antes que o
            programa seja executado, como quando uma string é passada para um
            parâmetro que espera receber um número (como no caso anterior)
          </p>

          <p className="text-zinc-400">
            Porém, a tipagem estática não consegue prever todos os problemas que
            podem acontecer durante a execução. Por exemplo, dividir por zero
            não gera um erro de tipagem, mas o JavaScript retorna{" "}
            <code>Infinity</code> quando o programa é executado. Esse tipo de
            situação precisa ser tratado pela lógica da aplicação ou, por
            exemplo, um try catch.
          </p>
        </section>

        <section className="rounded-xl border border-[#3B3155] bg-[#211B35] p-6">
          <h3 className="mb-3 text-xl font-semibold text-violet-100">
            Qual é o papel do compilador?
          </h3>

          <p className="text-zinc-400">
            O compilador do TypeScript verifica os tipos e transforma o código
            em JavaScript. Por isso, mesmo após a transpilação, o código
            continua seguindo as regras do JavaScript. Afinal ele é javascript
            no fim das contas =D
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
