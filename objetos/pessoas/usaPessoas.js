console.log("==== Objeto Pessoa =====");
const Pessoa = require('./Pessoa');
const x = new Pessoa();

var resposta = x.setNome('Matheus');
resposta = x.setNome(''); 
console.log(resposta);

if (resposta) {
  console.log(x.getNome());
} else {
  console.log("Nome vazio");
}

resposta = x.setEmail('Mindio137@gmail.com');
console.log(resposta);

if (resposta) {
  console.log(x.getEmail());
} else {
  console.log("Email vazio");
}

console.log("==== Objeto PF =====");
const PF = require('./PF');
const y = new PF();


resposta = y.setNome('Duda');
console.log(resposta);
if (resposta) {
  console.log(y.getNome());
} else {
  console.log("Nome vazio");
}

resposta = y.setEmail('');
console.log(resposta);
if (resposta) {
  console.log(y.getEmail());
} else {
  console.log("Email vazio");
}

resposta = y.setCPF('123456789-10');
console.log(resposta);
if (resposta) {
  console.log(y.getCPF());
} else {
  console.log("CPF vazio");
}

console.log("==== Objetos Aluno =====");
const Aluno = require('./Aluno');
const w = new Aluno();

resposta = w.setNome('Matheus')
console.log(resposta);
if (resposta) {
  console.log(w.getNome());
} else {
console.log("Nome vazio");
}

resposta = w.setMatricula('20238468');
console.log(resposta);
if (resposta) {
  console.log(w.getMatricula());
} else {
  console.log("Matricula Invalida")
}

resposta = w.setCurso('PTR')
console.log(resposta);
if (resposta) {
  console.log(w.getCurso());
} else {
  console.log("Curso invalido")
}
console.log('==== Objeto PJ =====');
const PJ = require('./PJ')
const Q = new PJ();

var resposta = Q.setCNPJ('123464646464432326');
console.log(resposta); 

resposta = Q.setEmail('Mindio123@gmail.com');
console.log(resposta);

if (Q.getEmail()) {
  console.log( Q.getEmail());
} else {
  console.log("Invalido");
}


