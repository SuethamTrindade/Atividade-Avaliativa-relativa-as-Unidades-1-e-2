const PF = require('./PF');
const IE = require('./IE/IEclss')
class Aluno extends PF {
  #matricula;
  #curso;
  setMatricula(matricula){
    if(matricula) {
      if ((matricula.length === 8) && (matricula.startsWith("20")))
{
  this.#matricula = matricula;
  return true
} else {
  return false;
}
  } else {
    return false;
  }
}
getMatricula() {
  return this.#matricula
}
setCurso(curso) {
  if (curso) {
    if (((curso === 'SI') || (curso === 'ADS')) || (curso === 'PTR')) {
      this.#curso = curso;
      return true;
    } else {
      return false;
    }
  } else {
    return false
  } 
}
getCurso() {
  return this.#curso;
}
}
module.exports = Aluno;