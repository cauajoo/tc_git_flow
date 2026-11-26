const form = document.getElementById("form-hospital");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("lista");
const filtro = document.getElementById("filtro");

const hospitais = [];

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

function apenasNumeros(valor) {
  return valor.replace(/\D/g, "");
}

function validar(dados) {
  if (dados.nome.length < 3) return ["nome", "O nome deve ter pelo menos 3 letras."];
  if (apenasNumeros(dados.cnpj).length !== 14) return ["cnpj", "O CNPJ deve ter 14 números."];
  const tel = apenasNumeros(dados.telefone).length;
  if (tel < 10 || tel > 11) return ["telefone", "O telefone deve ter 10 ou 11 números (com DDD)."];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) return ["email", "Informe um e-mail válido."];
  if (dados.cidade.length < 2) return ["cidade", "Informe a cidade."];
  if (!(Number(dados.leitos) >= 1)) return ["leitos", "A quantidade de leitos deve ser maior que zero."];
  if (!dados.tipo) return ["tipo", "Selecione o tipo do hospital."];
  if (hospitais.some((h) => apenasNumeros(h.cnpj) === apenasNumeros(dados.cnpj))) {
    return ["cnpj", "Já existe um hospital com esse CNPJ."];
  }
  return null;
}

function renderizarLista() {
  const termo = filtro.value.trim().toLowerCase();
  lista.innerHTML = "";

  hospitais
    .filter((h) => h.nome.toLowerCase().includes(termo) || h.cidade.toLowerCase().includes(termo))
    .forEach((h) => {
      const item = document.createElement("li");
      // textContent evita que o usuário injete HTML na página
      item.textContent = `${h.nome} (${h.tipo}) - ${h.cidade} - ${h.leitos} leitos - ${h.telefone}`;
      lista.appendChild(item);
    });
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  form.querySelectorAll(".invalido").forEach((campo) => campo.classList.remove("invalido"));

  const dados = Object.fromEntries(
    Object.entries(Object.fromEntries(new FormData(form))).map(([k, v]) => [k, v.trim()])
  );

  const erro = validar(dados);
  if (erro) {
    const [campo, texto] = erro;
    document.getElementById(campo).classList.add("invalido");
    document.getElementById(campo).focus();
    mostrarMensagem(texto, "erro");
    return;
  }

  hospitais.push(dados);
  renderizarLista();
  form.reset();
  mostrarMensagem("Hospital cadastrado com sucesso!", "sucesso");
});

filtro.addEventListener("input", renderizarLista);
