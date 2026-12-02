
const preco = 79.90;
const carrinho = [];

const imagens = {
  preta: "camiseta-preta.png",
  branca: "camiseta-branca.png",
  marrom: "camiseta-marrom.png",
  bege: "camiseta-bege.png"
};

function trocarCor() {
  const cor = document.getElementById("cor").value;
  document.getElementById("foto-produto").src = imagens[cor];
}

function adicionarCarrinho() {
  const cor = document.getElementById("cor").value;
  const tamanho = document.getElementById("tamanho").value;
  const quantidade = Number(
    document.getElementById("quantidade").value
  );

  if (!tamanho) {
    alert("Selecione um tamanho.");
    return;
  }

  if (!Number.isInteger(quantidade) ||
      quantidade < 1 || quantidade > 20) {
    alert("Escolha uma quantidade entre 1 e 20.");
    return;
  }

  const existente = carrinho.find(item =>
    item.cor === cor && item.tamanho === tamanho
  );

  if (existente) {
    if (existente.quantidade + quantidade > 20) {
      alert("Limite de 20 unidades por combinação.");
      return;
    }
    existente.quantidade += quantidade;
  } else {
    carrinho.push({
      cor,
      tamanho,
      quantidade
    });
  }

  atualizarCarrinho();
  alert("Produto adicionado ao carrinho!");
}

function atualizarCarrinho() {
  const area = document.getElementById("itens-carrinho");
  const subtotal = document.getElementById("subtotal");

  area.innerHTML = "";
  let total = 0;

  if (carrinho.length === 0) {
    area.innerHTML = '<p class="vazio">Seu carrinho está vazio.</p>';
  }

  carrinho.forEach((item, indice) => {
    const valor = preco * item.quantidade;
    total += valor;

    const div = document.createElement("div");
    div.className = "item-carrinho";

    const detalhes = document.createElement("div");
    detalhes.textContent =
      `Oversized ${item.cor} | Tamanho ${item.tamanho} | ${item.quantidade} un.`;

    const acoes = document.createElement("div");
    const valorItem = document.createElement("strong");
    valorItem.textContent = valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

    const remover = document.createElement("button");
    remover.textContent = "REMOVER";
    remover.onclick = () => {
      carrinho.splice(indice, 1);
      atualizarCarrinho();
    };

    acoes.append(valorItem, remover);
    div.append(detalhes, acoes);
    area.appendChild(div);
  });

  subtotal.textContent = total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function finalizarCompra() {
  if (carrinho.length === 0) {
    alert("Adicione algum produto ao carrinho.");
    return;
  }

  const telefone = "SEU_NUMERO_AQUI";

  if (telefone === "SEU_NUMERO_AQUI") {
    alert("O WhatsApp da loja ainda precisa ser configurado.");
    return;
  }

  let mensagem = "Olá! Quero fazer um pedido na SWZY SHOP:\n\n";
  let total = 0;

  carrinho.forEach(item => {
    mensagem +=
      `Camiseta Oversized - ${item.cor} - ${item.tamanho} - ${item.quantidade} unidade(s)\n`;

    total += preco * item.quantidade;
  });

  mensagem +=
    "\nSubtotal: " +
    total.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

  mensagem += "\nGostaria de finalizar meu pedido!";

  window.open(
    "https://wa.me/" + telefone +
    "?text=" + encodeURIComponent(mensagem),
    "_blank"
  );
}
