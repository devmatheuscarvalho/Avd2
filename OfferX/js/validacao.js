








const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;






const regexSenha = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#?!@$%^&*-]).{8,}$/;





// Exibe uma mensagem com ícone abaixo do campo informado.
function mostrarAlerta(elemento, tipo, texto) {
  const icones = { erro: "error", sucesso: "check_circle", info: "info" };

  const icone = document.createElement("span");
  icone.className = "material-icons";
  icone.textContent = icones[tipo];

  const mensagem = document.createElement("span");
  mensagem.textContent = texto;

  elemento.textContent = "";
  elemento.append(icone, mensagem);
  elemento.className = `alerta alerta-${tipo}`;
}

// Remove a mensagem de alerta e volta o campo ao estado normal.
function limparAlerta(elemento) {
  elemento.textContent = "";
  elemento.className = "";
}



// Adiciona uma cor verde ou vermelha ao quadro do campo.
function marcarCampo(campo, valido) {
  const quadro = campo.parentElement;
  quadro.classList.toggle("campo-ok", valido);
  quadro.classList.toggle("campo-erro", !valido);
}



// Troca a senha entre mostrar e esconder e muda o ícone do olho.
function alternarSenha(idInput, idBotao) {
  const input = document.getElementById(idInput);
  const icone = document.querySelector(`#${idBotao} .material-icons`);

  if (input.type === "password") {
    input.type = "text";
    icone.textContent = "visibility";
  } else {
    input.type = "password";
    icone.textContent = "visibility_off";
  }
}
