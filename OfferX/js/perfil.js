
exigirLogin();

const usuario = usuarioLogado();

// Preenche o perfil com os dados cadastrados pelo usuário.
if (usuario) {
  
  document.getElementById("perfil-nome").textContent = usuario.nome;
  document.getElementById("perfil-email").textContent = usuario.email;

  
  const listaEndereco = document.getElementById("lista-endereco");

  if (usuario.rua) {
    
    const linhas = [
      "Rua: " + usuario.rua + ", " + usuario.numero,
      "Bairro: " + usuario.bairro,
      "Cidade: " + usuario.cidade + " - " + usuario.uf,
      "CEP: " + usuario.cep,
    ];
    for (let i = 0; i < linhas.length; i++) {
      const item = document.createElement("li");
      item.textContent = linhas[i];
      listaEndereco.append(item);
    }
  } else {
    document.getElementById("sem-endereco").classList.remove("escondido");
  }

  
  const listaDesejos = document.getElementById("lista-desejos");
  const desejos = lerDesejos();

  for (let i = 0; i < desejos.length; i++) {
    const item = document.createElement("li");
    item.textContent = desejos[i];
    listaDesejos.append(item);
  }

  if (desejos.length === 0) {
    document.getElementById("sem-desejos").classList.remove("escondido");
  }
}
