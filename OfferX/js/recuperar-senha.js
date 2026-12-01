
// Verifica se o e-mail informado possui um formato válido.
function validarEmailRecuperacao() {
  const campo = document.getElementById("email-recuperar");
  const mensagem = document.getElementById("erro-email-recuperar");

  if (!regexEmail.test(campo.value)) {
    mostrarAlerta(mensagem, "erro", "E-mail inválido. Ex: usuario@dominio.com");
    marcarCampo(campo, false);
  } else {
    mostrarAlerta(mensagem, "sucesso", "E-mail válido");
    marcarCampo(campo, true);
  }
}




// Valida o e-mail e mostra a confirmação de envio.
function enviarRecuperacao(event) {
  event.preventDefault();

  const campo = document.getElementById("email-recuperar");
  const emailValido = regexEmail.test(campo.value);

  validarEmailRecuperacao();

  if (!emailValido) {
    return;
  }

  
  
  document.getElementById("email-enviado").textContent = campo.value;
  document.getElementById("form-recuperar").classList.add("escondido");
  document.getElementById("confirmacao-envio").classList.remove("escondido");
}


document
  .getElementById("email-recuperar")
  .addEventListener("blur", validarEmailRecuperacao);
document
  .getElementById("form-recuperar")
  .addEventListener("submit", enviarRecuperacao);
