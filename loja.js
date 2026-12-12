let produtos = [
    {
        id: "guts",
        nome: "GUTS - Vinil",
        preco: 200,
        imagem: "imagens_olivia/vinil_guts.png",
        descricao: "Álbum GUTS em formato de vinil."
    },
    {
        id: "sour",
        nome: "SOUR - Vinil",
        preco: 200,
        imagem: "imagens_olivia/vinil_sour.png",
        descricao: "Álbum SOUR em formato de vinil."
    },
    {
        id: "yspsfagsil",
        nome: "you seem pretty sad for a girl so in love - Vinil EXCLUSIVO TARGET",
        preco: 200,
        imagem: "imagens_olivia/vinil_yspsfagsil.png",
        descricao: "Terceiro álbum de estúdio em formato de vinil."
    },
    {
        id: "stupid_song",
        nome: "stupid song - Single Vinil",
        preco: 100,
        imagem: "imagens_olivia/single_stupid_song.png",
        descricao: "Single stupid song em disco de 7 polegadas."
    },
    {
        id: "drop_dead",
        nome: "drop dead - Single Vinil",
        preco: 100,
        imagem: "imagens_olivia/single_drop_dead.png",
        descricao: "Single drop dead em disco de 7 polegadas."
    }
];

let carrinho = JSON.parse(localStorage.getItem("carrinho_olivia")) || {};

function salvarCarrinho() {
    localStorage.setItem("carrinho_olivia", JSON.stringify(carrinho));
}

function mostrarProdutos() {
    let area = document.getElementById("produtos");

    if (area) {
        for (let i = 0; i < produtos.length; i++) {
            area.innerHTML += `
                <div class="produto">
                    <a href="produto.html?id=${produtos[i].id}">
                        <img src="${produtos[i].imagem}" alt="${produtos[i].nome}">
                    </a>
                    <h3>${produtos[i].nome}</h3>
                    <p>R$ ${produtos[i].preco},00</p>
                    <a class="botao" href="produto.html?id=${produtos[i].id}">VER PRODUTO</a>
                </div>
            `;
        }
    }
}

function mostrarProduto() {
    let area = document.getElementById("detalhes_produto");

    if (area) {
        let parametros = new URLSearchParams(window.location.search);
        let id = parametros.get("id");
        let produto = produtos.find(p => p.id === id);

        if (produto) {
            area.innerHTML = `
                <img src="${produto.imagem}" alt="${produto.nome}">
                <div class="informacoes_produto">
                    <h1>${produto.nome}</h1>
                    <p>${produto.descricao}</p>
                    <h2>R$ ${produto.preco},00</h2>
                    <button class="botao" onclick="adicionarCarrinho('${produto.id}')">ADICIONAR AO CARRINHO</button>
                </div>
            `;
        } else {
            area.innerHTML = "<h2>Produto não encontrado.</h2>";
        }
    }
}

function adicionarCarrinho(id) {
    if (carrinho[id]) {
        carrinho[id]++;
    } else {
        carrinho[id] = 1;
    }

    salvarCarrinho();
    alert("Produto adicionado ao carrinho!");
}

function mostrarCarrinho() {
    let area = document.getElementById("itens_carrinho");

    if (area) {
        let total = 0;
        area.innerHTML = "";

        for (let id in carrinho) {
            let produto = produtos.find(p => p.id === id);

            if (produto && carrinho[id] > 0) {
                let quantidade = carrinho[id];
                let subtotal = produto.preco * quantidade;
                total += subtotal;

                area.innerHTML += `
                    <div class="item_carrinho">
                        <img src="${produto.imagem}" alt="${produto.nome}">
                        <div>
                            <h3>${produto.nome}</h3>
                            <p>R$ ${produto.preco},00</p>
                            <p>Quantidade: ${quantidade}</p>
                            <p>Subtotal: R$ ${subtotal},00</p>
                            <button class="botao" onclick="alterarQuantidade('${id}', -1)">-</button>
                            <button class="botao" onclick="alterarQuantidade('${id}', 1)">+</button>
                            <button class="botao" onclick="removerProduto('${id}')">REMOVER</button>
                        </div>
                    </div>
                `;
            }
        }

        document.getElementById("total").innerHTML = "TOTAL: R$ " + total + ",00";

        if (total === 0) {
            area.innerHTML = "<p>Seu carrinho está vazio.</p>";
        }
    }
}

function alterarQuantidade(id, valor) {
    carrinho[id] += valor;

    if (carrinho[id] <= 0) {
        delete carrinho[id];
    }

    salvarCarrinho();
    mostrarCarrinho();
}

function removerProduto(id) {
    delete carrinho[id];
    salvarCarrinho();
    mostrarCarrinho();
}

function finalizarCompra() {
    if (Object.keys(carrinho).length === 0) {
        alert("Seu carrinho está vazio!");
    } else {
        alert("Compra finalizada com sucesso! Obrigado pela compra!");
        carrinho = {};
        salvarCarrinho();
        mostrarCarrinho();
    }
}

mostrarProdutos();
mostrarProduto();
mostrarCarrinho();
