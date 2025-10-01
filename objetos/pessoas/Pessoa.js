const Endereco = require('./Endereco');
const Telefone = require('./Telefone');
class Pessoa {
  #nome;
  #email;

  // relacionamento N-1 com Endereço
  #endereco;
  #telefones = [];
  setEndereco(endereco) {
    if (endereco instanceof Endereco) {
      this.#endereco = endereco;
      endereco.setPessoa(this) //Referencia cruzada
      return true;
    } else {
    return false;
    }
  }

  getEndereço() {
    return this.#endereco;
  }
  addTelefone(telefone) {
    if (telefone instanceof Telefone) {
      this.#telefones.push(telefone);
      telefone.setPessoa(this); // Referencia cruzada
      return true;
    } else {
      return false
    }
  }
  getTelefones() {
    return this.#telefones;
  }
  //====================================================
  setNome(nome) {
    if (nome) {
      this.#nome = nome;
      return true;
    } else {
      return false
    }
  }
  getNome() {
    return this.#nome;
  }
  setEmail(email) {
    if (email) {
      this.#email = email;
      return true;
    } else {
      return false
    }
  }
  getEmail() {
    return this.#email;
  }
}

module.exports = Pessoa;

// ================== TESTES ===================
