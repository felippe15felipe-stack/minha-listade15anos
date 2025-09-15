let presentes = [];
let idCounter = 1;

// Renderizar lista de presentes para os convidados
function renderLista() {
  const lista = document.getElementById("listaPresentes");
  lista.innerHTML = "";

  if (presentes.length === 0) {
    lista.innerHTML = "<p style='text-align:center; color:gray;'>Nenhum presente cadastrado ainda.</p>";
    return;
  }

  presentes.forEach(presente => {
    let item = document.createElement("div");
    item.classList.add("item");

    item.innerHTML = `
      <div>
        <strong>${presente.nome}</strong><br>
        <small>${presente.descricao}</small><br>
        <em>Quantidade disponível: ${presente.quantidade}</em>
      </div>
      <button onclick="escolherPresente(${presente.id})" ${presente.quantidade === 0 ? "disabled" : ""}>
        Escolher
      </button>
    `;

    lista.appendChild(item);
  });
}

// Função para os convidados escolherem um presente
function escolherPresente(id) {
  let presente = presentes.find(p => p.id === id);
  if (presente && presente.quantidade > 0) {
    presente.quantidade -= 1;
    renderLista();
    renderAdminLista();
  }
}

// Adicionar novo presente (admin)
document.getElementById("formPresente").addEventListener("submit", function(e) {
  e.preventDefault();
  let nome = document.getElementById("nome").value;
  let descricao = document.getElementById("descricao").value;
  let quantidade = parseInt(document.getElementById("quantidade").value);

  presentes.push({ id: idCounter++, nome, descricao, quantidade });
  this.reset();
  renderLista();
  renderAdminLista();
});

// Renderizar lista no painel do administrador
function renderAdminLista() {
  const adminLista = document.getElementById("adminLista");
  adminLista.innerHTML = "";

  if (presentes.length === 0) {
    adminLista.innerHTML = "<p style='color:gray;'>Nenhum presente cadastrado.</p>";
    return;
  }

  presentes.forEach(presente => {
    let item = document.createElement("div");
    item.classList.add("admin-item");

    item.innerHTML = `
      <span><strong>${presente.nome}</strong> (Qtd: ${presente.quantidade})</span>
      <div>
        <button onclick="editarPresente(${presente.id})">✏️ Editar</button>
        <button onclick="removerPresente(${presente.id})">❌ Excluir</button>
      </div>
    `;

    adminLista.appendChild(item);
  });
}

// Editar presente
function editarPresente(id) {
  let presente = presentes.find(p => p.id === id);
  if (presente) {
    let novoNome = prompt("Novo nome:", presente.nome);
    let novaDesc = prompt("Nova descrição:", presente.descricao);
    let novaQtd = prompt("Nova quantidade:", presente.quantidade);

    if (novoNome && novaDesc && novaQtd) {
      presente.nome = novoNome;
      presente.descricao = novaDesc;
      presente.quantidade = parseInt(novaQtd);
      renderLista();
      renderAdminLista();
    }
  }
}

// Remover presente
function removerPresente(id) {
  presentes = presentes.filter(p => p.id !== id);
  renderLista();
  renderAdminLista();
}

// Inicial
renderLista();
renderAdminLista();