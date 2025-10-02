//Exemplos de Variáveis
var nome = 'Lais'; //string
let idade = 18;
const aprovado = true
let pessoa = [nome: 'Lucas', idade:17]; // Objeto
let notas = [8, 9, 7, 10];//array

console.log(aprovado, typeof aprovado)
console.log(nome, typeof nome);
console.log(aprovado, typeof aprovado)
console.log(pessoa, typeof pessoa);
console.log(notas, typeof notas);

//testando const
//operadores aritiméticos
let a = 10;
let b = 3;
console.log('soma:, a+b');
console.log('subtração:", a-b');
console.log("multiplicação:, a * b");
console.log("divisão:,a/b");
console.log("modulo:", a ** b);
console.log('Exponenciação: , a a ** b');

//operadores lógicos
let x = true;
let y = false;

console.log("AND (&&):", x && y);
console.log("OR (||):",x || y);
console.log("NOT (!): ",!x);

function calcularIMC() {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    if (peso <= 0 || altura <= 0 || isNaN(peso) || isNaN(altura)){
        document.getElementById("resultado").innerText = "Valores invalidos";
        return;
    }
    let imc = peso / (altura * altura);
    let mensagem = "";

    if (imc <18.5){
        mensagem = "abaixo do peso!";
    } else if (imc < 24.5) {
        mensagem= "peso normal";
    } else if(imc < 29.9){
        mensagem ="sobrepeso";
    } else {
        mensagem = "obsidde";
    }
    document.getElementById("resultado").innerText= "seu IMC é" + imc.toFixed(2) + " - " + mensagem;

}
        
