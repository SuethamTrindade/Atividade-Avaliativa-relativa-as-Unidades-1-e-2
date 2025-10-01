const Aluno = require('./escola/Aluno');
const matheus = new Aluno();
matheus.escola = "IFB";
matheus.setMatricula(1288345);
matheus.setCurso("Programção de FrontEnd");
console.log(matheus.getMatricula());
console.log(matheus.getCurso());
console.log(`Escola : ${matheus.escola}`);