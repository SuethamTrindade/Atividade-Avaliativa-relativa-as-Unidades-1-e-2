class Telefone {
  #ddd;
  #numero;
  #pessoas = [];

toString() {
  return `(${this.#ddd || '61'}) ${this.#numero || 'sem numero'}`;
}

  setDdd(ddd) {
    if (ddd) {
      this.#ddd = ddd;
      return true;
    } else {
      return false;
    }
  }

  getDdd() {
    return this.#ddd;
  }

  setNumero(numero) {
    if (numero) {
      this.#numero = numero;
      return true;
    } else {
      return false;
    }
  }

  getNumero() {
    return this.#numero;
  }
  setPessoa(pessoa) {
    this.#pessoas.push(pessoa);
  }
  getPessoas() {
    return this.#pessoas;
  }
}
module.exports = Telefone;

