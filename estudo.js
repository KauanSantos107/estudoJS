//ATIVIDADE SOBRE FUNÇÕES NODE.JS PARA ESTUDO PARA A MERDA DA PROVA DE HOJE



//EXERCÍCIO 01



// function calcularPrecoFinal(valorProduto, porcentagemDesconto, taxaImposto){
//     if (valorProduto < 0 || porcentagemDesconto < 0 || taxaImposto < 0){
//         console.log("ERRO! NÚMERO INVÁLIDO OU NEGATIVO!")
//         return 0
//     }
    
    
//     let valorComDesconto = valorProduto - (valorProduto * (porcentagemDesconto / 100));

//     let total =  valorComDesconto + (valorComDesconto * (taxaImposto / 100));


//     return total
    
// }


// let valorProduto = 100;
// let porcentagemDesconto = 10;
// let taxaImposto = 5;
// let total = 0;


// console.log(calcularPrecoFinal(valorProduto, porcentagemDesconto, taxaImposto))



// EXERCÍCIO 02

// const formatarSaudacao = (nome = "Ana", cargo = "Desenvolvedora") => {
//     console.log(`Olá, ${nome}! Seja bem-vindo(a) ao cargo de ${cargo}.`);
// };

// formatarSaudacao()



//EXERCÍCIO 03



function processarTransacao(valor, sucessoCallback, erroCallback){
    if (valor > 0){
        sucessoCallback(valor)
    } else {
        erroCallback(valor)
    }
}

function erroCallback(valor){
    console.log("Erro! Tente Novamente")
}

function sucessoCallback(valor){
    console.log("Valor Válido!")
}

const valor = -50;
processarTransacao(valor, sucessoCallback, erroCallback)