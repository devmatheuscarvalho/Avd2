
exigirLogin();

// Categoria selecionada na barra de filtros.
let categoriaAtual = "todos";



// Mostra ou esconde jogos conforme categoria e busca.
function atualizarLista() {
  const jogos = document.querySelectorAll(".jogo");
  const aviso = document.getElementById("aviso-vazio");
  const contador = document.getElementById("contador");
  const busca = document.getElementById("campo-busca").value.trim().toLowerCase();
  
  
  let visiveis = 0;

  for (let i = 0; i < jogos.length; i++) {
    const categoriaDoJogo = jogos[i].getAttribute("data-categoria");

    
    
    const titulo = jogos[i].querySelector("h4").textContent;
    const alt = jogos[i].querySelector("img").alt;
    const texto = (titulo + " " + alt).toLowerCase();

    const combinaCategoria =
      categoriaAtual === "todos" || categoriaDoJogo === categoriaAtual;
    const combinaBusca = texto.includes(busca);

    if (combinaCategoria && combinaBusca) {
      jogos[i].classList.remove("escondido");
      visiveis++;
    } else {
      jogos[i].classList.add("escondido");
    }
  }

  
  contador.textContent =
    visiveis + (visiveis === 1 ? " jogo encontrado" : " jogos encontrados");

  
  if (visiveis === 0) {
    aviso.classList.remove("escondido");
  } else {
    aviso.classList.add("escondido");
  }
}



// Seleciona uma categoria e atualiza os cards exibidos.
function filtrarJogos(categoria, botao) {
  const botoes = document.querySelectorAll(".categorias button");

  categoriaAtual = categoria;

  
  for (let i = 0; i < botoes.length; i++) {
    botoes[i].classList.remove("ativa");
  }
  botao.classList.add("ativa");

  atualizarLista();
}



// Reorganiza os jogos por preço ou posição original.
function ordenarJogos() {
  const lista = document.querySelector(".lista-jogos");
  const jogos = Array.from(document.querySelectorAll(".jogo"));
  const ordem = document.getElementById("ordem").value;

  
  
  jogos.sort(function (a, b) {
    if (ordem === "menor") {
      return Number(a.dataset.preco) - Number(b.dataset.preco);
    }
    if (ordem === "maior") {
      return Number(b.dataset.preco) - Number(a.dataset.preco);
    }
    return Number(a.dataset.posicao) - Number(b.dataset.posicao);
  });

  for (let i = 0; i < jogos.length; i++) {
    lista.appendChild(jogos[i]);
  }
}


const botoesCategoria = document.querySelectorAll(".categorias button");
for (let i = 0; i < botoesCategoria.length; i++) {
  botoesCategoria[i].addEventListener("click", function () {
    filtrarJogos(this.getAttribute("data-categoria"), this);
  });
}


document.getElementById("campo-busca").addEventListener("input", atualizarLista);


document.getElementById("ordem").addEventListener("change", ordenarJogos);


document.getElementById("btn-filtros").addEventListener("click", function () {
  document.getElementById("lateral").classList.toggle("aberto");
});


atualizarLista();
