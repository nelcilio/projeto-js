// Array para guardar os produtos
const produtos = [];

// Pegando os elementos do HTML
const inputProduto = document.getElementById("produto");
const botaoAdicionar = document.getElementById("adicionar");
const lista = document.getElementById("lista");

// Função responsável por mostrar os produtos
function renderizarLista() {

    // Limpa a lista antes de mostrar novamente
    lista.innerHTML = "";

    // Percorre o Array usando for...of
    for (const produto of produtos) {

        // Cria um novo elemento <li>
        const item = document.createElement("li");

        // Coloca o nome do produto dentro do <li>
        item.textContent = produto;

        // Coloca o <li> dentro da <ul>
        lista.appendChild(item);
    }
}

// Quando o botão for clicado
botaoAdicionar.addEventListener("click", function () {

    // Pega o texto digitado no input
    const produto = inputProduto.value;

    // Verifica se o usuário digitou alguma coisa
    if (produto !== "") {

        // Adiciona o produto ao Array
        produtos.push(produto);

        // Atualiza a lista
        renderizarLista();

        // Limpa o input
        inputProduto.value = "";

        // Coloca o cursor novamente no input
        inputProduto.focus();
    }
});


