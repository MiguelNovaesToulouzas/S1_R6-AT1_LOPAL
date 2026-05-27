let produtos = [];
let soma = 0;

for (let i = 0; i < 5; i++) {
    let nome;
  

    while (true){
        nome = prompt("Digite o nome do produto:");


    // trim remove os espaços em branco da variável
        if (nome.trim() == "") {
            alert("nome do produto invalido");
     }else {
        break; // vai "brecar" o looping
     }
    }
       
   let preco;

    while (true){
        preco = Number(prompt("Digite o preço do produto:"));


    // isNan verifica se um caractere é um número
        if (isNaN(preco)) {
            alert("Isso não é um preço válido");
     }else {
        break; // vai "brecar" o looping
     }
    }

    produtos[i] = {
        produtoNome: nome,
        produtoPreco: preco,
    
    }
}

let produtomaisCaro = produtos[0];

for (let i = 1; i < produtos.length; i++) {
    if (produtos[i].produtoPreco > produtomaisCaro.produtoPreco) {
        produtomaisCaro = produtos[i];
    }
}

let produtomaisBarato = produtos[0];

for (let i = 1; i < produtos.length; i++) {
    if (produtos[i].produtoPreco < produtomaisBarato.produtoPreco) {
        produtomaisBarato = produtos[i];
    }
}

alert("O produto mais caro é: " + produtomaisCaro.produtoNome + " com o preço de R$" + produtomaisCaro.produtoPreco.toFixed(2));
alert("O produto mais barato é: " + produtomaisBarato.produtoNome + " com o preço de R$" + produtomaisBarato.produtoPreco.toFixed(2));