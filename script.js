function trocarCor() {
  const cor = document.getElementById("cor").value;

  document.getElementById("foto-produto").src =
    "camiseta-" + cor + ".jpg";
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
}
function trocarCor() {
  const cor = document.getElementById("cor").value;

  document.getElementById("foto-produto").src =
    "camiseta-" + cor + ".jpg";
}
