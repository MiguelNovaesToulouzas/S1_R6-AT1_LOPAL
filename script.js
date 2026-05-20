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



// \n quebra de linha no alert
let mensagem = "=== Produtos ===\n\n";


for (let i = 0; i < produtos.length; i++) {
    mensagem += "Nome do produto: "+produtos[i].produtoNome + "\n";
    mensagem += "Preço do produto: "+produtos[i].produtoPreco + "\n";
    mensagem += "------------------------\n";
    soma += produtos[i].produtoPreco;

}
mensagem += "Soma dos preços: R$" + soma.toFixed(2) + "\n";
alert(mensagem);
