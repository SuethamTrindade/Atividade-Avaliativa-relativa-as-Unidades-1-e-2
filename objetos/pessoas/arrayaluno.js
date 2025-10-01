const Aluno = require('./Aluno');

const alunos = [];
const aluno1 = new Aluno();
aluno1.setNome('matheus')
aluno1.setMatricula("20230031");
aluno1.setCurso("SI");


const aluno2 = new Aluno();
aluno2.setMatricula("20230002");
aluno2.setCurso("ADS");

const aluno3 = new Aluno();
aluno3.setMatricula("20230003");
aluno3.setCurso("PTR");
alunos.push(aluno1, aluno2, aluno3);
alunos.forEach((aluno, index) => {
  console.log(`Aluno ${index + 1}`);
  console.log("Matrícula:", aluno.getMatricula());
  console.log("Curso:", aluno.getCurso());
  console.log("----------");
});
