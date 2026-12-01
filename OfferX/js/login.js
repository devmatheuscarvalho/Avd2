



// Verifica se o e-mail digitado está em um formato válido.
function validarEmail() {
  const campo = document.getElementById("resemail");
  const mensagem = document.getElementById("erro-email");

  if (!regexEmail.test(campo.value)) {
    mostrarAlerta(mensagem, "erro", "E-mail inválido. Ex: usuario@dominio.com");
    marcarCampo(campo, false);
  } else {
    mostrarAlerta(mensagem, "sucesso", "E-mail válido");
    marcarCampo(campo, true);
  }
}

// Confere se a senha segue os critérios exigidos.
function validarSenha() {
  const campo = document.getElementById("ressenha");
  const mensagem = document.getElementById("erro-senha");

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
}





// Valida os campos e entra no sistema quando os dados existem.
function acessar(event) {
  event.preventDefault();

  const email = document.getElementById("resemail").value;
  const senha = document.getElementById("ressenha").value;
  const erroLogin = document.getElementById("erro-login");

  validarEmail();
  validarSenha();

  if (!regexEmail.test(email) || !regexSenha.test(senha)) {
    return;
  }

  
  
  
  const usuario = buscarUsuario(email);

  if (!usuario || usuario.senha !== senha) {
    mostrarAlerta(erroLogin, "erro", "E-mail ou senha incorretos.");
    return;
  }

  
  sessionStorage.setItem("logado", usuario.email);
  window.location.href = "home.html";
}


document.getElementById("resemail").addEventListener("blur", validarEmail);
document.getElementById("ressenha").addEventListener("blur", validarSenha);
document.getElementById("form-login").addEventListener("submit", acessar);
document.getElementById("toggle-senha").addEventListener("click", function () {
  alternarSenha("ressenha", "toggle-senha");
});
