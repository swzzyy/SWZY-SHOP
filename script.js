
function trocarCor() {
  const cor = document.getElementById("cor").value;
  const foto = document.getElementById("foto-produto");

  const imagens = {
    preta: "camiseta-preta.png",
    branca: "camiseta-branca.png",
    marrom: "camiseta-marrom.png",
    bege: "camiseta-bege.png"
  };

  foto.src = imagens[cor];

  foto.onerror = function() {
    alert("Não foi possível encontrar a imagem: " + imagens[cor]);
  };
}

}
}
function comprar() {
  const cor = document.getElementById("cor").value;
  const tamanho = document.getElementById("tamanho").value;

  if (!tamanho) {
    alert("Por favor, selecione o tamanho da camiseta.");
    return;
  }

  const mensagem =
    "Olá! Quero comprar na SWZY SHOP.%0A" +
    "Produto: Camiseta Oversized%0A" +
    "Cor: " + encodeURIComponent(cor) + "%0A" +
    "Tamanho: " + encodeURIComponent(tamanho) + "%0A" +
    "Preço: R$ 79,90";

  const telefone = "+5521997878729";

  window.open(
    "https://wa.me/" + telefone + "?text=" + mensagem,
    "_blank"
  );
  
