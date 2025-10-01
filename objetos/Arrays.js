let dadosAluno = ['João', 12345, true];
console.log('dadosAluno:', dadosAluno);
console.log('dadosAluno:', dadosAluno[0]);

let curso = [];
curso[0] = 'Análise de Sistemas';
curso[1] = 2025;
curso[2] = false;
console.log('curso:', curso);
console.log('curso:', curso[1]);

let notas = new Array(7.5, 8.0, 6.9);
console.log('notas:', notas);


const alunos = [];
const aluno1 = new Aluno();
aluno1.setMatricula("20230001");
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
