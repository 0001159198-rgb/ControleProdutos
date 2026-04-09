let produtos = [];

const form = document.getElementById("productForm");
const lista = document.getElementById("productList");
const messageDiv = document.getElementById("message");
const inputPesquisa = document.getElementById("pesquisar");

async function carregarProdutos() {
    const res = await fetch("php/listar.php");
    produtos = await res.json();
    render();
}

form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const codigo = document.getElementById("codigo").value;
    const nome = document.getElementById("nome").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const preco = document.getElementById("preco").value;
    const quantidade = document.getElementById("quantidade").value;

    if (!nome || !descricao || preco <= 0 || quantidade < 0) {
        showMessage("Dados inválidos!", "error");
        return;
    }

    const dados = new URLSearchParams({
        codigo,
        nome,
        descricao,
        preco,
        quantidade
    });

    const url = codigo ? "php/editar.php" : "php/salvar.php";

    await fetch(url, {
        method: "POST",
        body: dados
    });

    showMessage("Salvo com sucesso!", "success");

    form.reset();
    carregarProdutos();
});

function render() {
    lista.innerHTML = "";

    const busca = inputPesquisa.value.toLowerCase();

    produtos
        .filter(p => p.nome.toLowerCase().includes(busca))
        .forEach(produto => {

            const tr = document.createElement("tr");

            if (produto.quantidade < 5) {
                tr.classList.add("low-stock");
            }

            tr.innerHTML = `
                <td>${produto.codigo}</td>
                <td>${produto.nome}</td>
                <td>${produto.descricao}</td>
                <td>R$ ${parseFloat(produto.preco).toFixed(2)}</td>
                <td>${produto.quantidade}</td>
            `;

            const tdAcoes = document.createElement("td");

            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";
            btnEditar.addEventListener("click", () => editar(produto));

            const btnExcluir = document.createElement("button");
            btnExcluir.textContent = "Excluir";
            btnExcluir.addEventListener("click", () => remover(produto.codigo));

            tdAcoes.appendChild(btnEditar);
            tdAcoes.appendChild(btnExcluir);

            tr.appendChild(tdAcoes);
            lista.appendChild(tr);
        });
}

function editar(produto) {
    document.getElementById("codigo").value = produto.codigo;
    document.getElementById("nome").value = produto.nome;
    document.getElementById("descricao").value = produto.descricao;
    document.getElementById("preco").value = produto.preco;
    document.getElementById("quantidade").value = produto.quantidade;
}

async function remover(codigo) {
    if (!confirm("Tem certeza que deseja excluir?")) return;

    await fetch("php/excluir.php", {
        method: "POST",
        body: new URLSearchParams({ codigo })
    });

    showMessage("Produto removido!", "success");
    carregarProdutos();
}

function showMessage(texto, tipo) {
    messageDiv.innerHTML = `<div class="message ${tipo}">${texto}</div>`;
    setTimeout(() => messageDiv.innerHTML = "", 3000);
}

inputPesquisa.addEventListener("input", render);

carregarProdutos();