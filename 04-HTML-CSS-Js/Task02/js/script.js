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
const mensagemFavoritosVazios = document.getElementById(
  "mensagem-favoritos-vazios",
);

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

botaoContraste.addEventListener("click", () => {
  document.body.classList.toggle("alto-contraste");
});

async function buscarDescoberta(data) {
  const dataFormatada = data.replaceAll("-", "").slice(2);

  const url = `${API_URL}?date_from=${dataFormatada}&date_to=${dataFormatada}`;

  cardsContainer.innerHTML = "";

  mensagemCarregamento.hidden = false;
  mensagemErro.hidden = true;

  try {
    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error("Não foi possível buscar a descoberta.");
    }

    const dados = await resposta.json();

    if (!dados || dados.length === 0) {
      throw new Error("Nenhuma descoberta encontrada para essa data.");
    }

    const descoberta = dados[0];

    const card = document.createElement("article");
    const imagem = document.createElement("img");
    const titulo = document.createElement("h2");
    const descricao = document.createElement("p");

    imagem.src = descoberta.hdurl;
    imagem.alt = descoberta.alt || descoberta.title;

    titulo.textContent = descoberta.title;
    descricao.innerHTML = descoberta.explanation;

    card.append(imagem, titulo, descricao);

    cardsContainer.innerHTML = "";
    cardsContainer.append(card);

  } catch (erro) {
    console.error("Erro ao buscar descoberta:", erro);

    mensagemErro.textContent = erro.message;
    mensagemErro.hidden = false;

  } finally {
    mensagemCarregamento.hidden = true;
  }
}

formBusca.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const data = campoData.value;

  buscarDescoberta(data);
});
