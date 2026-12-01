
exigirLogin();

const NOME_DO_JOGO = "Red Dead Redemption 2";



// Troca a imagem principal pela miniatura escolhida.
function trocarImagem(miniatura) {
  const imagemPrincipal = document.getElementById("imagem-principal");
  const miniaturas = document.querySelectorAll(".miniaturas-detalhe img");

  
  imagemPrincipal.src = miniatura.src;

  
  
  for (let i = 0; i < miniaturas.length; i++) {
    miniaturas[i].classList.remove("selecionada");
  }
  miniatura.classList.add("selecionada");
}


const botaoDesejo = document.getElementById("btn-desejo");


// Atualiza o botão conforme o jogo estar ou não nos favoritos.
function mostrarDesejo() {
  const naLista = lerDesejos().includes(NOME_DO_JOGO);

  botaoDesejo.classList.toggle("ativo", naLista);
  botaoDesejo.textContent = naLista ? "♥ Na lista de desejos" : "+ Lista de desejos";
}

// Adiciona ou remove o jogo da lista de desejos.
function alternarDesejo() {
  const lista = lerDesejos();
  const posicao = lista.indexOf(NOME_DO_JOGO);

  if (posicao === -1) {
    lista.push(NOME_DO_JOGO);
  } else {
    lista.splice(posicao, 1); 
  }

  salvarDesejos(lista);
  mostrarDesejo();
}


const CUPONS = { OFFERX10: 0.1, GAMER5: 0.05 }; 

let lojaEscolhida = document.querySelector(".item-preco.selecionada");
let desconto = 0; 


// Converte um número para o formato de dinheiro brasileiro.
function formatarReais(valor) {
  return "R$" + valor.toFixed(2).replace(".", ",");
}

// Marca uma loja como selecionada e atualiza o total.
function escolherLoja(item) {
  const itens = document.querySelectorAll(".item-preco");

  for (let i = 0; i < itens.length; i++) {
    itens[i].classList.remove("selecionada");
  }
  item.classList.add("selecionada");
  lojaEscolhida = item;
  mostrarTotal();
}

// Calcula e mostra o preço final da loja escolhida.
function mostrarTotal() {
  const preco = Number(lojaEscolhida.dataset.preco);
  const total = preco * (1 - desconto);
  const loja = lojaEscolhida.querySelector(".nome-loja").textContent;

  document.getElementById("mensagem-compra").textContent =
    "Total na " + loja + ": " + formatarReais(total);
}



// Confere o cupom digitado e aplica o desconto correspondente.
function conferirCupom() {
  const campo = document.getElementById("campo-cupom");
  const codigo = campo.value.trim().toUpperCase();

  campo.classList.remove("valido", "invalido");
  desconto = 0;

  if (codigo === "") {
    return true;
  }
  if (CUPONS[codigo] !== undefined) {
    desconto = CUPONS[codigo];
    campo.classList.add("valido");
    return true;
  }
  campo.classList.add("invalido");
  return false;
}

// Valida o cupom e simula a compra do jogo.
function comprar() {
  const mensagem = document.getElementById("mensagem-compra");

  if (!conferirCupom()) {
    mensagem.textContent = "Cupom inválido. Corrija ou apague o código.";
    return;
  }

  
  const preco = Number(lojaEscolhida.dataset.preco);
  mensagem.textContent =
    "Compra simulada! " + NOME_DO_JOGO + " por " + formatarReais(preco * (1 - desconto)) + ".";
}


const miniaturas = document.querySelectorAll(".miniaturas-detalhe img");
for (let i = 0; i < miniaturas.length; i++) {
  miniaturas[i].addEventListener("click", function () {
    trocarImagem(this);
  });
}

botaoDesejo.addEventListener("click", alternarDesejo);

const itensPreco = document.querySelectorAll(".item-preco");
for (let i = 0; i < itensPreco.length; i++) {
  itensPreco[i].addEventListener("click", function () {
    escolherLoja(this);
  });
}


document.getElementById("campo-cupom").addEventListener("input", function () {
  if (conferirCupom()) {
    mostrarTotal();
  } else {
    document.getElementById("mensagem-compra").textContent = "Cupom inválido.";
  }
});

document.getElementById("btn-comprar").addEventListener("click", comprar);


mostrarDesejo();
mostrarTotal();
