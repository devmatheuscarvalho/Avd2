

// Confere se o nome possui pelo menos três caracteres.
function validarNome() {
  const campo = document.getElementById("nome-cadastro");
  const mensagem = document.getElementById("erro-nome");

  if (campo.value.trim().length < 3) {
    mostrarAlerta(mensagem, "erro", "Digite seu nome completo.");
    marcarCampo(campo, false);
  } else {
    mostrarAlerta(mensagem, "sucesso", "Nome válido");
    marcarCampo(campo, true);
  }
}



// Coloca parênteses e hífen no telefone enquanto ele é digitado.
function aplicarMascaraTelefone(event) {
  const campo = event.target;
  
  
  
  let numeros = campo.value.replace(/\D/g, "").slice(0, 11);

  
  
  
  
  
  if (numeros.length > 10) {
    numeros = numeros.replace(/^(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
  } else if (numeros.length > 6) {
    numeros = numeros.replace(/^(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  } else if (numeros.length > 2) {
    numeros = numeros.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
  } else if (numeros.length > 0) {
    numeros = numeros.replace(/^(\d{0,2})/, "($1");
  }

  campo.value = numeros;
}

// Valida a quantidade de números informados no telefone.
function validarTelefone() {
  const campo = document.getElementById("telefone-cadastro");
  const mensagem = document.getElementById("erro-telefone");
  const numeros = campo.value.replace(/\D/g, "");

  if (numeros.length < 10 || numeros.length > 11) {
    mostrarAlerta(mensagem, "erro", "Telefone inválido. Ex: (24) 99999-9999");
    marcarCampo(campo, false);
  } else {
    mostrarAlerta(mensagem, "sucesso", "Telefone válido");
    marcarCampo(campo, true);
  }
}

// Verifica se o e-mail do cadastro está em formato válido.
function validarEmailCadastro() {
  const campo = document.getElementById("email-cadastro");
  const mensagem = document.getElementById("erro-email-cadastro");

  if (!regexEmail.test(campo.value)) {
    mostrarAlerta(mensagem, "erro", "E-mail inválido. Ex: usuario@dominio.com");
    marcarCampo(campo, false);
  } else {
    mostrarAlerta(mensagem, "sucesso", "E-mail válido");
    marcarCampo(campo, true);
  }
}

// Confere os requisitos da senha e valida sua confirmação.
function validarSenhaCadastro() {
  const campo = document.getElementById("senha-cadastro");
  const mensagem = document.getElementById("erro-senha-cadastro");

  if (!regexSenha.test(campo.value)) {
    mostrarAlerta(
      mensagem,
      "erro",
      "Mínimo 8 caracteres, com maiúscula, minúscula, número e símbolo (#?!@$%^&*-).",
    );
    marcarCampo(campo, false);
  } else {
    mostrarAlerta(mensagem, "sucesso", "Senha válida");
    marcarCampo(campo, true);
  }

  
  
  validarConfirmarSenha();
}



// Compara a confirmação da senha com o campo de senha.
function validarConfirmarSenha() {
  const senha = document.getElementById("senha-cadastro").value;
  const campo = document.getElementById("confirmar-senha-cadastro");
  const mensagem = document.getElementById("erro-confirmar-senha");

  if (campo.value.length === 0) {
    limparAlerta(mensagem);
    return;
  }

  if (campo.value !== senha) {
    mostrarAlerta(mensagem, "erro", "As senhas não coincidem.");
    marcarCampo(campo, false);
  } else {
    mostrarAlerta(mensagem, "sucesso", "As senhas coincidem");
    marcarCampo(campo, true);
  }
}




// Insere o hífen no CEP enquanto o usuário digita.
function aplicarMascaraCep(event) {
  const campo = event.target;
  const numeros = campo.value.replace(/\D/g, "").slice(0, 8);

  if (numeros.length > 5) {
    campo.value = numeros.slice(0, 5) + "-" + numeros.slice(5);
  } else {
    campo.value = numeros;
  }
}






// Busca o endereço completo usando o CEP informado.
async function buscarCep() {
  const campo = document.getElementById("cep-cadastro");
  const mensagem = document.getElementById("erro-cep");
  const cep = campo.value.replace(/\D/g, ""); 

  if (cep.length !== 8) {
    mostrarAlerta(mensagem, "erro", "O CEP tem 8 números. Ex: 12850-000");
    marcarCampo(campo, false);
    return;
  }

  mostrarAlerta(mensagem, "info", "Buscando endereço...");

  
  
  try {
    const resposta = await fetch("https://viacep.com.br/ws/" + cep + "/json/");
    const dados = await resposta.json();

    
    if (dados.erro) {
      mostrarAlerta(mensagem, "erro", "CEP não encontrado. Confira os números.");
      marcarCampo(campo, false);
      return;
    }

    
    document.getElementById("rua-cadastro").value = dados.logradouro;
    document.getElementById("bairro-cadastro").value = dados.bairro;
    document.getElementById("cidade-cadastro").value = dados.localidade;
    document.getElementById("uf-cadastro").value = dados.uf;

    mostrarAlerta(mensagem, "sucesso", "Endereço encontrado");
    marcarCampo(campo, true);
    document.getElementById("numero-cadastro").focus();
  } catch (erro) {
    mostrarAlerta(
      mensagem,
      "erro",
      "Não foi possível buscar o CEP agora. Preencha o endereço à mão.",
    );
    marcarCampo(campo, false);
  }
}



// Verifica se um campo obrigatório foi preenchido.
function validarObrigatorio(idCampo, idMensagem, textoErro) {
  const campo = document.getElementById(idCampo);
  const mensagem = document.getElementById(idMensagem);

  if (campo.value.trim() === "") {
    mostrarAlerta(mensagem, "erro", textoErro);
    marcarCampo(campo, false);
    return false;
  }
  limparAlerta(mensagem);
  marcarCampo(campo, true);
  return true;
}





// Valida todos os dados e conclui o cadastro do usuário.
function cadastrar(event) {
  event.preventDefault();

  const nomeValido =
    document.getElementById("nome-cadastro").value.trim().length >= 3;
  const emailValido = regexEmail.test(
    document.getElementById("email-cadastro").value,
  );
  const numerosTelefone = document
    .getElementById("telefone-cadastro")
    .value.replace(/\D/g, "");
  const telefoneValido =
    numerosTelefone.length >= 10 && numerosTelefone.length <= 11;
  const senha = document.getElementById("senha-cadastro").value;
  const senhaValida = regexSenha.test(senha);
  const senhasIguais =
    senha === document.getElementById("confirmar-senha-cadastro").value;

  validarNome();
  validarEmailCadastro();
  validarTelefone();
  validarSenhaCadastro();

  
  const cepValido = validarObrigatorio("cep-cadastro", "erro-cep", "Informe o CEP.");
  const ruaValida = validarObrigatorio("rua-cadastro", "erro-rua", "Informe a rua.");
  const numeroValido = validarObrigatorio("numero-cadastro", "erro-numero", "Informe o número.");
  const bairroValido = validarObrigatorio("bairro-cadastro", "erro-bairro", "Informe o bairro.");
  const cidadeValida = validarObrigatorio("cidade-cadastro", "erro-cidade", "Informe a cidade.");
  const ufValida = validarObrigatorio("uf-cadastro", "erro-uf", "Informe o estado.");

  const tudoValido =
    nomeValido && emailValido && telefoneValido && senhaValida && senhasIguais &&
    cepValido && ruaValida && numeroValido && bairroValido && cidadeValida && ufValida;

  if (!tudoValido) {
    return;
  }

  
  const email = document.getElementById("email-cadastro").value;
  if (buscarUsuario(email)) {
    mostrarAlerta(
      document.getElementById("erro-email-cadastro"),
      "erro",
      "Este e-mail já está cadastrado.",
    );
    marcarCampo(document.getElementById("email-cadastro"), false);
    return;
  }

  
  salvarUsuario({
    nome: document.getElementById("nome-cadastro").value.trim(),
    email: email,
    telefone: document.getElementById("telefone-cadastro").value,
    cep: document.getElementById("cep-cadastro").value,
    rua: document.getElementById("rua-cadastro").value,
    numero: document.getElementById("numero-cadastro").value,
    bairro: document.getElementById("bairro-cadastro").value,
    cidade: document.getElementById("cidade-cadastro").value,
    uf: document.getElementById("uf-cadastro").value,
    senha: senha,
  });

  
  document.getElementById("form-cadastro").classList.add("escondido");
  document.getElementById("confirmacao-cadastro").classList.remove("escondido");
}


document.getElementById("nome-cadastro").addEventListener("blur", validarNome);
document
  .getElementById("email-cadastro")
  .addEventListener("blur", validarEmailCadastro);
document
  .getElementById("telefone-cadastro")
  .addEventListener("input", aplicarMascaraTelefone);
document
  .getElementById("telefone-cadastro")
  .addEventListener("blur", validarTelefone);
document
  .getElementById("senha-cadastro")
  .addEventListener("blur", validarSenhaCadastro);
document
  .getElementById("confirmar-senha-cadastro")
  .addEventListener("blur", validarConfirmarSenha);


document.getElementById("cep-cadastro").addEventListener("input", function (event) {
  aplicarMascaraCep(event);
  if (event.target.value.length === 9) {
    buscarCep();
  }
});
document.getElementById("btn-buscar-cep").addEventListener("click", buscarCep);

document.getElementById("toggle-senha-cadastro").addEventListener("click", function () {
  alternarSenha("senha-cadastro", "toggle-senha-cadastro");
});
document.getElementById("toggle-confirmar-senha").addEventListener("click", function () {
  alternarSenha("confirmar-senha-cadastro", "toggle-confirmar-senha");
});

document.getElementById("form-cadastro").addEventListener("submit", cadastrar);
