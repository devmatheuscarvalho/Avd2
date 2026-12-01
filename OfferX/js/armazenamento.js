









// Lê os usuários cadastrados ou cria uma conta de exemplo.
function lerUsuarios() {
  const texto = localStorage.getItem("usuarios");

  if (texto === null) {
    const lista = [
      { nome: "Jogador Demo", email: "demo@offerx.com", senha: "Offerx@123" },
    ];
    localStorage.setItem("usuarios", JSON.stringify(lista));
    return lista;
  }
  return JSON.parse(texto);
}

// Procura um usuário pelo endereço de e-mail.
function buscarUsuario(email) {
  const lista = lerUsuarios();
  return lista.find(function (usuario) {
    return usuario.email.toLowerCase() === email.toLowerCase();
  });
}

// Adiciona um novo usuário à lista salva no navegador.
function salvarUsuario(usuario) {
  const lista = lerUsuarios();
  lista.push(usuario);
  localStorage.setItem("usuarios", JSON.stringify(lista));
}



// Obtém os dados do usuário que está conectado.
function usuarioLogado() {
  const email = sessionStorage.getItem("logado");
  return email ? buscarUsuario(email) : undefined;
}

// Envia para o login quando não existe uma sessão ativa.
function exigirLogin() {
  if (!usuarioLogado()) {
    window.location.href = "login.html";
  }
}



// Monta a chave usada para salvar os desejos do usuário atual.
function chaveDesejos() {
  return "desejos-" + sessionStorage.getItem("logado");
}

// Lê a lista de jogos favoritos do usuário atual.
function lerDesejos() {
  const texto = localStorage.getItem(chaveDesejos());
  return texto === null ? [] : JSON.parse(texto);
}

// Salva a lista atual de jogos favoritos.
function salvarDesejos(lista) {
  localStorage.setItem(chaveDesejos(), JSON.stringify(lista));
}


const linkSair = document.getElementById("link-sair");
if (linkSair) {
  linkSair.addEventListener("click", function () {
    sessionStorage.removeItem("logado");
  });
}
