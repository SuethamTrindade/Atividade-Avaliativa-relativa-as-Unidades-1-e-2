let nota1 = 7;
let nota2 = 8;

let media = (nota1 + nota2) / 2;

console.log(media);
console.log("==============================================");

let dados = {
    nome: "Bueno",
    idade: 16,
    signo: "Cavalo"
};

console.table(dados);

console.log("==============================================");

if (media >= 7) {
    console.log(`O aluno ${nota1} está Aprovado! 😎`);
} else {
    console.log(`O aluno ${nota2} está Reprovado! 🤦‍♂️`);
}