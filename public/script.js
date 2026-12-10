const nomeEl = document.getElementById("nome");
const emailEl = document.getElementById("email");
const cidadeEl = document.getElementById("cidade");
const avisoEl = document.getElementById("aviso");
const btnGerar = document.getElementById("btn-gerar");
const btnCopiar = document.getElementById("btn-copiar");

async function carregarUsuario() {
  try {
    const resposta = await fetch("/usuario");

    if (!resposta.ok) {
      throw new Error("Erro no servidor");
    }

    const usuario = await resposta.json();

    nomeEl.textContent = usuario.nome;
    emailEl.textContent = usuario.email;
    cidadeEl.textContent = usuario.cidade;
    avisoEl.textContent = "";
  } catch (erro) {
    avisoEl.textContent = "Não foi possível buscar os dados. O servidor está rodando?";
  }
}

async function copiarEmail() {
  try {
    await navigator.clipboard.writeText(emailEl.textContent);
    avisoEl.textContent = "E-mail copiado!";
  } catch (erro) {
    avisoEl.textContent = "Não foi possível copiar.";
  }
}

btnGerar.addEventListener("click", carregarUsuario);
btnCopiar.addEventListener("click", copiarEmail);

carregarUsuario();