const API_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";
const CHAVE_FAVORITOS = "cosmos-favoritos";

const botaoAumentarFonte = document.getElementById("aumentar-fonte");
const botaoDiminuirFonte = document.getElementById("diminuir-fonte");
const botaoContraste = document.getElementById("botao-contraste");
let tamanhoFonte = 100;
const MULTIPLICADOR_POR_CLIQUE = 10;
const TAMANHO_MIN_FONTE = 100;
const TAMANHO_MAX_FONTE = 200;

const DATA_MINIMA = "1995-06-16";

const cardsContainer = document.getElementById("cards-container");
const favoritosContainer = document.getElementById("favoritos-container");

const formBusca = document.getElementById("form-busca");
const campoData = document.getElementById("data-descoberta");
const botaoRecentes = document.getElementById("botao-recentes");

const mensagemCarregamento = document.getElementById("mensagem-carregamento");
const mensagemErro = document.getElementById("mensagem-erro");
const mensagemFavoritosVazios = document.getElementById("mensagem-favoritos-vazios",);

botaoAumentarFonte.addEventListener("click", () => {
  if (tamanhoFonte + MULTIPLICADOR_POR_CLIQUE < TAMANHO_MAX_FONTE) {
    tamanhoFonte = tamanhoFonte + MULTIPLICADOR_POR_CLIQUE;
    document.documentElement.style.fontSize = `${tamanhoFonte}%`;
  }
});


botaoDiminuirFonte.addEventListener("click", () => {
  if (tamanhoFonte - MULTIPLICADOR_POR_CLIQUE >= TAMANHO_MIN_FONTE) {
    tamanhoFonte = tamanhoFonte - MULTIPLICADOR_POR_CLIQUE;
    document.documentElement.style.fontSize = `${tamanhoFonte}%`;
  }
});

botaoContraste.addEventListener("click", () =>{
    document.body.classList.toggle("alto-contraste");
})