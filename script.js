let produtos = [];

const form = document.getElementById("productForm");
const lista = document.getElementById("productList");
const messageDiv = document.getElementById("message");
const inputPesquisa = document.getElementById("pesquisar");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const codigo = document.getElementById("codigo").value;
    const nome = document.getElementById("nome").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const preco = parseFloat(document.getElementById("preco").value);
    const quantidade = parseInt(document.getElementById("quantidade").value);

    if (!nome || !descricao || isNaN(preco) || preco <= 0 || isNaN(quantidade) || quantidade < 0) {
        showMessage("Dados inválidos!", "error");
        return;
    }

    if (codigo) {
        const produto = produtos.find(p => p.codigo == codigo);
        if (produto) {
            produto.nome = nome;
            produto.descricao = descricao;
            produto.preco = preco;
            produto.quantidade = quantidade;
            showMessage("Produto atualizado com sucesso!", "success");
        }
    } else {
        produtos.push({
            codigo: Date.now(),
            nome,
            descricao,
            preco,
            quantidade
        });
        showMessage("Produto cadastrado!", "success");
    }

    form.reset();
    render();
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

            // Criando células
            tr.innerHTML = `
                <td>${produto.codigo}</td>
                <td>${produto.nome}</td>
                <td>${produto.descricao}</td>
                <td>R$ ${produto.preco.toFixed(2)}</td>
                <td>${produto.quantidade}</td>
            `;

            // AÇÕES
            const tdAcoes = document.createElement("td");

            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";
            btnEditar.addEventListener("click", () => editar(produto.codigo));

            const btnExcluir = document.createElement("button");
            btnExcluir.textContent = "Excluir";
            btnExcluir.addEventListener("click", () => remover(produto.codigo));

            tdAcoes.appendChild(btnEditar);
            tdAcoes.appendChild(btnExcluir);

            tr.appendChild(tdAcoes);

            lista.appendChild(tr);
        });
}

function editar(codigo) {
    const produto = produtos.find(p => p.codigo == codigo);

    if (!produto) return;

    document.getElementById("codigo").value = produto.codigo;
    document.getElementById("nome").value = produto.nome;
    document.getElementById("descricao").value = produto.descricao;
    document.getElementById("preco").value = produto.preco;
    document.getElementById("quantidade").value = produto.quantidade;
}

function remover(codigo) {
    if (!confirm("Tem certeza que deseja excluir?")) return;

    produtos = produtos.filter(p => p.codigo != codigo);
    showMessage("Produto removido!", "success");
    render();
}

function showMessage(texto, tipo) {
    messageDiv.innerHTML = `<div class="message ${tipo}">${texto}</div>`;
    setTimeout(() => messageDiv.innerHTML = "", 3000);
}

inputPesquisa.addEventListener("input", render);

render();