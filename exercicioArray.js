import readlinesync=require("readline-sync");
const cores: string []=[];
let cor, crescor;
let contador;

for(contador=0; contador<=4; contador++){
cor=readlinesync.question(`Digite uma cor na posicao ${contador}: `);
cores.push(cor);
}

console.log("\nCores adicionadas!!\n");
cores.forEach(cor=>console.log(cor));

crescor=[...cores].sort();
console.log("\nCores adicionadas em ordem crescente:");
crescor.forEach(cor=>console.log(cor));