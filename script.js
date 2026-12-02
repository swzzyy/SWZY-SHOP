
const imagens = {
  preta: "camiseta-preta.png",
  branca: "camiseta-branca.png",
  marrom: "camiseta-marrom.png",
  bege: "camiseta-bege.png"
};

function trocarCor() {
  const cor = document.getElementById("cor").value;
  const foto = document.getElementById("foto-produto");

  if (imagens[cor]) {
    foto.src = imagens[cor];
    foto.alt = "Camiseta oversized na cor " + cor;
  }
}

function comprar() {
  const cor = document.getElementById("cor").value;
  const tamanho = document.getElementById("tamanho").value;

  if (!tamanho) {
    alert("Por favor, selecione o tamanho.");
    return;
  }

  const telefone = "SEU_NUMERO_AQUI";

  if (telefone === "SEU_NUMERO_AQUI") {
    alert("O WhatsApp da loja ainda precisa ser configurado.");
    return;
  }

  const mensagem =
    "Olá! Quero comprar na SWZY SHOP.\n" +
    "Produto: Camiseta Oversized\n" +
    "Cor: " + cor + "\n" +
    "Tamanho: " + tamanho + "\n" +
    "Preço: R$ 79,90";

  const url =
    "https://wa.me/" +
    telefone +
    "?text=" +
    encodeURIComponent(mensagem);

  window.open(url, "_blank");
}
