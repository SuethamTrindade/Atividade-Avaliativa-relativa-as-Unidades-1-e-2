class Titulo {
  #numero;
  #zona;
  #secao;
  #pf;

toString() {
  return `Numero: ${this.#numero || 'sem numero'}, Zona: ${this.#zona || 'sem zona'}, Seção: ${this.#secao || 'sem seção'}`;
}


  setNumero(numero) {
    if (numero) {
      this.#numero = numero
      return true;
    } else {
      return false;
    }
  }
  getNumero() {
    return this.#numero;
  }
  setZona(zona) {
    if (zona) {
      this.#zona = zona
      return true;
    } else {
      return false;
    }
  }
  getZona() {
    return this.#zona
  }
  setSecao(secao) {
    if (secao) {
      this.#secao = secao;
      return true;
    } else {
      return false;
    }
  }
  getSecao() {
    return this.#secao
  }
  // relacionamento 1 para 1 com classe PF
  setPF(pf) {
    if (pf) {
      this.#pf = pf;
      return true;;
    } else {
      return false;
    }
  }
  getPF() {
    return this.#pf;
  }
}
module.exports = Titulo;