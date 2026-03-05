let nome = window.prompt("Nome Do Cliente: ");
let valor = window.prompt("Valor do empréstimo: ");
let percentual = window.prompt("Valor do percentual de juros: ");
let parcelas = window.prompt("Numero de parcelas que o seu cliente deseja: ");


if(parcelas > 24)
{
    window.alert("Aviso numero de parcelas maior que o limite de 24")
    window.alert("o numero maximo de parcelas é 24")
    return
}

let resultado1 = Number(valor) * Number(percentual / 100);
let resultado2 = Number(valor) + Number(resultado1);
let resultado3 = Number(resultado2) / Number(parcelas);

window.document.writeln(`valor total com juros: R$${resultado2}`);
window.document.writeln(`Valor do juros: ${resultado1}%`);
window.document.writeln(`Valor das parcelas: R$${resultado3}`);
