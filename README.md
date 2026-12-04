# Organiza — Lista de Tarefas

Projeto de avaliação: CRUD completo com HTML, CSS, JavaScript puro, Bootstrap 5 e `localStorage`.

## Como executar

1. Extraia a pasta `lista-de-tarefas-crud`.
2. Abra a pasta no Visual Studio Code.
3. Abra o arquivo `index.html` no navegador (ou use a extensão Live Server).
4. Para carregar o Bootstrap, é necessária uma conexão com a internet.

## Estrutura

```text
lista-de-tarefas-crud/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Funcionalidades

- Create: cadastrar tarefas.
- Read: listar tarefas e recuperar os dados salvos.
- Update: editar a tarefa existente no array.
- Delete: excluir a tarefa selecionada.
- Persistência: `localStorage.setItem()` e `localStorage.getItem()`.
- Conversão: `JSON.stringify()` e `JSON.parse()`.
- Validação: impede textos vazios com `trim()`.
- Feedback: mensagens no DOM com classes `alert` do Bootstrap.
- Extras: marcar como concluída, filtrar tarefas, contador e progresso.

## Requisitos da avaliação atendidos

- HTML, CSS e JavaScript puro.
- Bootstrap 5 com `container`, `row`, `col`, `form-control`, `btn`, `list-group`, `alert` e `progress`.
- `let`, `const`, arrays e funções.
- `querySelector()`, `textContent`, `classList` e `addEventListener()`.
- Eventos registrados no JavaScript, sem `onclick` no HTML.
- Interface responsiva.
- Não utiliza backend nem banco de dados.

## Observação para a apresentação

O estudante deve estudar e conseguir explicar especialmente:
1. Como o array `tarefas` guarda os objetos.
2. Como `renderizarTarefas()` atualiza o DOM.
3. Como o ID identifica uma tarefa para editar ou excluir.
4. Como `salvarTarefas()` e `carregarTarefas()` trabalham com o localStorage.
5. Como `trim()` impede cadastro e edição vazios.

## Publicação no GitHub

Crie um repositório público e envie os arquivos desta pasta. Um histórico de commits real deve demonstrar as etapas de desenvolvimento. Não invente commits retroativos: faça commits conforme estudar, testar e melhorar o projeto.
