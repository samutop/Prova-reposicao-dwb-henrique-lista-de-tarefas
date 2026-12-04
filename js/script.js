// =============================================
// ORGANIZA — Lista de tarefas
// CRUD + localStorage + manipulação do DOM
// =============================================

// 1. Seleção dos elementos HTML com querySelector().
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const formFeedback = document.querySelector("#form-feedback");
const submitButtonText = document.querySelector("#submit-button-text");
const pendingCount = document.querySelector("#pending-count");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const progressFill = document.querySelector("#progress-fill");
const emptyState = document.querySelector("#empty-state");
const emptyTitle = document.querySelector("#empty-title");
const emptyDescription = document.querySelector("#empty-description");
const clearCompletedButton = document.querySelector("#clear-completed");
const filterButtons = document.querySelectorAll("[data-filter]");
const todayDate = document.querySelector("#today-date");

// 2. Chaves e variáveis de controle.
const STORAGE_KEY = "organiza-tarefas";
let tarefas = carregarTarefas();
let tarefaEmEdicao = null;
let filtroAtual = "all";

// 3. Mostra a data atual no cabeçalho.
todayDate.textContent = new Date().toLocaleDateString("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric"
});

// 4. Recupera tarefas salvas no localStorage.
function carregarTarefas() {
  const dadosSalvos = localStorage.getItem(STORAGE_KEY);

  if (dadosSalvos === null) {
    return [];
  }

  try {
    const dadosConvertidos = JSON.parse(dadosSalvos);
    return Array.isArray(dadosConvertidos) ? dadosConvertidos : [];
  } catch (erro) {
    console.error("Não foi possível ler as tarefas salvas:", erro);
    return [];
  }
}

// 5. Salva o array de tarefas no localStorage.
function salvarTarefas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
}

// 6. Exibe mensagens de validação usando alert do Bootstrap.
function mostrarMensagem(mensagem, tipo = "danger") {
  formFeedback.textContent = "";

  const alerta = document.createElement("div");
  alerta.classList.add("alert", `alert-${tipo}`);
  alerta.setAttribute("role", "alert");
  alerta.textContent = mensagem;

  formFeedback.appendChild(alerta);
}

// 7. Limpa a mensagem exibida.
function limparMensagem() {
  formFeedback.textContent = "";
}

// 8. Cria um identificador simples e único para cada tarefa.
function criarId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

// 9. Cadastra uma tarefa nova ou salva a edição de uma existente.
function salvarFormulario(evento) {
  evento.preventDefault();

  // trim() remove espaços extras do começo e do fim.
  const texto = taskInput.value.trim();

  if (texto === "") {
    mostrarMensagem("Digite uma tarefa antes de continuar.");
    taskInput.focus();
    return;
  }

  if (tarefaEmEdicao !== null) {
    // UPDATE: altera a tarefa existente no array, sem criar outra.
    const indice = tarefas.findIndex((tarefa) => tarefa.id === tarefaEmEdicao);

    if (indice !== -1) {
      tarefas[indice].texto = texto;
      mostrarMensagem("Tarefa atualizada com sucesso!", "success");
    }

    cancelarEdicao();
  } else {
    // CREATE: adiciona uma nova tarefa ao array.
    const novaTarefa = {
      id: criarId(),
      texto: texto,
      concluida: false,
      criadaEm: new Date().toISOString()
    };

    tarefas.push(novaTarefa);
    mostrarMensagem("Tarefa adicionada com sucesso!", "success");
  }

  salvarTarefas();
  renderizarTarefas();
  taskInput.value = "";
  taskInput.focus();
}

// 10. Desenha a lista de tarefas na página (READ).
function renderizarTarefas() {
  taskList.textContent = "";

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtroAtual === "pending") return !tarefa.concluida;
    if (filtroAtual === "done") return tarefa.concluida;
    return true;
  });

  tarefasFiltradas.forEach((tarefa) => {
    const item = document.createElement("li");
    item.classList.add("list-group-item", "task-item");
    item.dataset.id = tarefa.id;

    if (tarefa.concluida) {
      item.classList.add("completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("task-check");
    checkbox.checked = tarefa.concluida;
    checkbox.setAttribute("aria-label", `Marcar ${tarefa.texto} como concluída`);
    checkbox.dataset.action = "toggle";

    const texto = document.createElement("span");
    texto.classList.add("task-text");
    texto.textContent = tarefa.texto;

    const actions = document.createElement("div");
    actions.classList.add("task-actions");

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.classList.add("action-button");
    editButton.textContent = "Editar";
    editButton.dataset.action = "edit";
    editButton.setAttribute("aria-label", `Editar tarefa: ${tarefa.texto}`);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("action-button", "delete");
    deleteButton.textContent = "Excluir";
    deleteButton.dataset.action = "delete";
    deleteButton.setAttribute("aria-label", `Excluir tarefa: ${tarefa.texto}`);

    actions.append(editButton, deleteButton);
    item.append(checkbox, texto, actions);
    taskList.appendChild(item);
  });

  atualizarResumo();
}

// 11. Atualiza contador, barra de progresso e estado vazio.
function atualizarResumo() {
  const total = tarefas.length;
  const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length;
  const pendentes = total - concluidas;
  const porcentagem = total === 0 ? 0 : Math.round((concluidas / total) * 100);

  pendingCount.textContent = pendentes;
  progressLabel.textContent = `${porcentagem}% concluído`;
  progressFill.style.width = `${porcentagem}%`;
  progressBar.setAttribute("aria-valuenow", porcentagem);

  if (tarefas.length === 0) {
    emptyState.hidden = false;
    emptyTitle.textContent = "Tudo começa com uma tarefa.";
    emptyDescription.textContent = "Adicione sua primeira atividade no campo acima.";
  } else if (taskList.children.length === 0) {
    emptyState.hidden = false;
    emptyTitle.textContent = "Nenhuma tarefa neste filtro.";
    emptyDescription.textContent = "Escolha outro filtro para visualizar suas tarefas.";
  } else {
    emptyState.hidden = true;
  }

  clearCompletedButton.disabled = concluidas === 0;
}

// 12. Prepara o formulário para editar uma tarefa selecionada.
function iniciarEdicao(id) {
  const tarefa = tarefas.find((item) => item.id === id);

  if (!tarefa) return;

  tarefaEmEdicao = id;
  taskInput.value = tarefa.texto;
  submitButtonText.textContent = "Salvar alteração";
  taskInput.focus();
  limparMensagem();
}

// 13. Cancela o modo de edição e volta ao cadastro.
function cancelarEdicao() {
  tarefaEmEdicao = null;
  submitButtonText.textContent = "Adicionar tarefa";
}

// 14. Trata cliques nos botões e alterações dos checkboxes da lista.
function tratarAcaoDaLista(evento) {
  const botao = evento.target.closest("[data-action]");
  if (!botao) return;

  const item = botao.closest(".task-item");
  if (!item) return;

  const id = item.dataset.id;
  const acao = botao.dataset.action;

  if (acao === "toggle") {
    const tarefa = tarefas.find((itemTarefa) => itemTarefa.id === id);
    if (!tarefa) return;

    tarefa.concluida = botao.checked;
    salvarTarefas();
    renderizarTarefas();
  }

  if (acao === "edit") {
    iniciarEdicao(id);
  }

  if (acao === "delete") {
    // DELETE: remove somente a tarefa que possui o ID selecionado.
    tarefas = tarefas.filter((itemTarefa) => itemTarefa.id !== id);

    if (tarefaEmEdicao === id) {
      cancelarEdicao();
      taskInput.value = "";
    }

    salvarTarefas();
    renderizarTarefas();
    mostrarMensagem("Tarefa excluída.", "success");
  }
}

// 15. Altera o filtro visual (todas, pendentes ou concluídas).
function alterarFiltro(evento) {
  filtroAtual = evento.currentTarget.dataset.filter;

  filterButtons.forEach((botao) => {
    const estaAtivo = botao.dataset.filter === filtroAtual;
    botao.classList.toggle("active", estaAtivo);
    botao.setAttribute("aria-pressed", estaAtivo);
  });

  renderizarTarefas();
}

// 16. Remove todas as tarefas concluídas.
function limparConcluidas() {
  tarefas = tarefas.filter((tarefa) => !tarefa.concluida);
  salvarTarefas();
  renderizarTarefas();
  mostrarMensagem("Tarefas concluídas removidas.", "success");
}

// 17. Registra os eventos com addEventListener().
// Nenhum evento onclick é escrito diretamente no HTML.
taskForm.addEventListener("submit", salvarFormulario);
taskList.addEventListener("click", tratarAcaoDaLista);
taskList.addEventListener("change", tratarAcaoDaLista);
filterButtons.forEach((botao) => {
  botao.addEventListener("click", alterarFiltro);
});
clearCompletedButton.addEventListener("click", limparConcluidas);

taskInput.addEventListener("input", limparMensagem);

// 18. Primeira renderização: recupera e mostra os dados salvos.
renderizarTarefas();
