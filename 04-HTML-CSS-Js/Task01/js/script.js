const anoAtual = document.getElementById("ano-atual");

anoAtual?.textContent = new Date().getFullYear();

const botaoAumentar = document.getElementById("aumentar-fonte");
const botaoDiminuir = document.getElementById("diminuir-fonte");
const botaoFiltro = document.getElementById("botao-filtro");

let tamanhoFonte = 100;
let contrasteAtivo = false;
const TAMANHO_MAX_FONTE = 200;
const TAMANHO_MIN_FONTE = 100;

botaoAumentar?.addEventListener("click", () => {
  if (tamanhoFonte < TAMANHO_MAX_FONTE) {
    tamanhoFonte += 10;
    document.documentElement.style.fontSize = `${tamanhoFonte}%`;
  }
});

botaoDiminuir?.addEventListener("click", () => {
  if (tamanhoFonte > TAMANHO_MIN_FONTE) {
    tamanhoFonte -= 10;
    document.documentElement.style.fontSize = `${tamanhoFonte}%`;
  }
});

botaoFiltro?.addEventListener("click", () => {
  contrasteAtivo = !contrasteAtivo; 

  botaoFiltro.textContent = contrasteAtivo? "Desativar alto contraste" : "Ativar alto contraste";
  document.body.classList.toggle("alto-contraste", contrasteAtivo);

  botaoFiltro.setAttribute("aria-pressed", contrasteAtivo);
});