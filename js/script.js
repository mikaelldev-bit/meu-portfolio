// Interação do formulário e ano automático no rodapé
const formulario = document.querySelector("#form-contato");
const mensagemRetorno = document.getElementById("mensagem-retorno");
const anoAtual = document.getElementById("ano-atual");

anoAtual.textContent = new Date().getFullYear();

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const nome = formulario.querySelector("#nome").value.trim();
  const email = formulario.querySelector("#email").value.trim();
  const mensagem = formulario.querySelector("#mensagem").value.trim();

  if (!nome || !email || !mensagem) {
    mensagemRetorno.textContent = "Por favor, preencha todos os campos.";
    mensagemRetorno.style.color = "#dc2626";
    return;
  }
  mensagemRetorno.textContent = `Obrigado pelo contato, ${nome}! A demonstração do formulário foi concluída.`;
  mensagemRetorno.style.color = "#16a34a";
  formulario.reset();
});

// Este formulário demonstra validação e feedback no navegador.
// Para enviar mensagens de verdade, será necessário integrar um serviço/backend.