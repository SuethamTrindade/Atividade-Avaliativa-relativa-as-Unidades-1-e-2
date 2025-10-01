const Pessoa = require('./Pessoa');
const Titulo = require('./Titulo');
const IE = require('./IE/IEclss');
class PF extends Pessoa {
  #cpf;
  setCPF(cpf) {
    if (cpf) {
      this.#cpf = cpf;
      return true;
    } else {
      return false;
    }
  }
  // 09:
  getCPF() {
    return this.#cpf;
  }
  // 10: Relacionamento 1 - 1 com a classe Titulo
  #titulo;

  // 11:
  setTitulo(titulo) {
    if (titulo instanceof Titulo) {
      this.#titulo = titulo;
      titulo.setPF(this); // referência cruzada
      return true;
    } else {
      return false;
    }
  }
  // 12:
  getTitulo() {
    return this.#titulo;
  }

  #ie;  // Atributo privado para armazenar objeto do tipo IE

  // 22
    setIE(ie) {
      // 23
      if (ie instanceof IE) {             // Verifica se o parâmetro é instância da classe IE
        this.#ie = ie;
        ie.setPF(this);                   // Referência cruzada (IE também aponta para este PJ)
        return true;
      } else {
        return false;
      }
    }
  
  // 24
    getIE() {
      return this.#ie;                    // Retorna o objeto IE relacionado
    }

}

module.exports = PF;