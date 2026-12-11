const anoAtual = document.getElementById("ano-atual");

anoAtual.textContent = new Date().getFullYear();



const botaoAumentar = document.getElementById("aumentar-fonte");
const botaoDiminuir = document.getElementById("diminuir-fonte");

let tamanhoFonte = 100;
const TAMANHO_MAX_FONTE = 200
const TAMANHO_MIN_FONTE = 100

botaoAumentar.addEventListener("click", () => {
  if (tamanhoFonte < TAMANHO_MAX_FONTE) {
    tamanhoFonte += 10;
    document.documentElement.style.fontSize = `${tamanhoFonte}%`;
  }
});

botaoDiminuir.addEventListener("click", () => {
  if (tamanhoFonte > TAMANHO_MIN_FONTE) {
    tamanhoFonte -= 10;
    document.documentElement.style.fontSize = `${tamanhoFonte}%`;
  }
});