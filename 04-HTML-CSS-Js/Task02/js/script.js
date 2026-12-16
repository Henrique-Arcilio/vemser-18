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
    card.classList.add("card");

    const imagem = document.createElement("img");
    imagem.src = descoberta.hdurl;
    imagem.alt = descoberta.alt || descoberta.title;

    const conteudo = document.createElement("section");
    conteudo.classList.add("card-conteudo");

    const titulo = document.createElement("h3");
    titulo.textContent = descoberta.title;

    const descricao = document.createElement("p");
    descricao.classList.add("card-descricao");
    descricao.innerHTML = descoberta.explanation;

    const acoes = document.createElement("section");
    acoes.classList.add("card-acoes");

    const botaoFavorito = document.createElement("button");
    botaoFavorito.type = "button";
    botaoFavorito.textContent = "Adicionar aos favoritos";

    botaoFavorito.addEventListener("click", () => {
      adicionarFavorito(descoberta);
    });

    const linkWhatsApp = document.createElement("a");
    const mensagemWhatsApp = `${descoberta.title} ${descoberta.hdurl}`;

    linkWhatsApp.href = `https://wa.me/?text=${encodeURIComponent(mensagemWhatsApp)}`;
    linkWhatsApp.target = "_blank";
    linkWhatsApp.rel = "noopener noreferrer";
    linkWhatsApp.textContent = "Enviar para o WhatsApp";

    conteudo.append(titulo, descricao);
    acoes.append(botaoFavorito, linkWhatsApp);

    card.append(imagem, conteudo, acoes);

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

function adicionarFavorito(descoberta) {
  const favoritos = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS)) || [];

  const jaExiste = favoritos.some(
    (favorito) => favorito.date === descoberta.date
  );

  if (jaExiste) {
    return;
  }

  favoritos.push(descoberta);

  localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));

  renderizarFavoritos();
}

function renderizarFavoritos() {
  const favoritos = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS)) || [];

  favoritosContainer.innerHTML = "";

  mensagemFavoritosVazios.hidden = favoritos.length > 0;

  favoritos.forEach((favorito) => {
    const card = document.createElement("article");
    card.classList.add("card");

    const imagem = document.createElement("img");
    imagem.src = favorito.hdurl;
    imagem.alt = favorito.alt || favorito.title;

    const conteudo = document.createElement("section");
    conteudo.classList.add("card-conteudo");

    const titulo = document.createElement("h3");
    titulo.textContent = favorito.title;

    const descricao = document.createElement("p");
    descricao.classList.add("card-descricao");
    descricao.innerHTML = favorito.explanation;

    conteudo.append(titulo, descricao);
    card.append(imagem, conteudo);

    favoritosContainer.append(card);
  });
}

renderizarFavoritos();
