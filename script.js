let personagem = [];


for (let i = 0; i < 1; i++) {
    let nome;


    while (true){
        nome = prompt("Digite o nome do personagem:");


    // trim remove os espaços em branco da variável
        if (nome.trim() == "") {
            alert("nome invalido");
     }else {
        break; // vai "brecar" o looping
     }
    }
       
   let obra;

    while (true){
        obra = prompt("Digite o nome da obra que o personagem faz parte:");


    // trim remove os espaços em branco da variável
        if (obra.trim() == "") {
            alert("obra inválida");
     }else {
        break; // vai "brecar" o looping
     }
    }
   
   let tipoObra;

    while (true){
        tipoObra = prompt("Qual o tipo da obra?(filme, série, jogo)");


    // trim remove os espaços em branco da variável
        if (tipoObra.trim() == "") {
            alert("Tipo da obra inválido");
     }else {
        break; // vai "brecar" o looping
     }
    }


    personagem[i] = {
        personagemNome: nome,
        personagemObra: obra,
        personagemTipo: tipoObra
    }
}


// \n quebra de linha no alert
let mensagem = "=== PERSONAGEM ===\n\n";


for (let i = 0; i < personagem.length; i++) {
    mensagem += "Nome do personagem: "+personagem[i].personagemNome + "\n";
    mensagem += "------------------\n";
    mensagem += "Obra do personagem: "+personagem[i].personagemObra + "\n";
    mensagem += "------------------\n";
    mensagem += "Tipo da obra do personagem: "+personagem[i].personagemTipo + "\n";
  


}
alert(mensagem);
