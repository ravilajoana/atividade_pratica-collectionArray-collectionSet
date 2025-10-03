import readlinesync=require("readline-sync");
const numero:Set<number>=new Set<number>([]);
let valor;
let contador;

for(contador=0; contador<=9; contador++){
    valor=readlinesync.questionInt(`Digite um numero na posicao ${contador}: `);
    numero.add(valor);
}
console.log("\nLista dos numeros: \n");
numero.forEach(valor=>console.log(valor));