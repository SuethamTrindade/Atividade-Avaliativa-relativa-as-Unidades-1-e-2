const Pessoa = require('./Pessoa');  
const IE = require('./IE/IEclss');
class PJ extends Pessoa {
  #cnpj;
  #ie;
  #endereco;         // <== atributo para armazenar o endereço
  #telefones = [];   // <== array para telefones

  setCNPJ(cnpj) {
    if (cnpj && cnpj.length >= 18) {
      this.#cnpj = cnpj;
      return true;
    }
    return false;
  }

  getCNPJ() {
    return this.#cnpj;
  }

  setEmail(email) {
    if (email && email.includes('@')) {
      super.setEmail(email);
      return true;
    }
    return false;
  }

  setIE(ie) {
    if (ie instanceof IE) {
      this.#ie = ie;
      ie.setPJ(this);
      return true;
    }
    return false;
  }

  getIE() {
    return this.#ie;
  }

  // Métodos para endereço
  setEndereco(endereco) {
    this.#endereco = endereco;
  }

  getEndereco() {
    return this.#endereco;
  }

  // Métodos para telefones
  addTelefone(telefone) {
    this.#telefones.push(telefone);
  }

  getTelefones() {
    return this.#telefones;
  }
}

module.exports = PJ;
