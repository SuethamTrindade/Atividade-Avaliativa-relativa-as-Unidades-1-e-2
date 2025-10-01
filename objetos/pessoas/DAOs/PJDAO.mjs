import { localStorage } from './localStorage.mjs'; // Simulação de localStorage
import PJ from '../PJ.js';                          // Classe Pessoa Jurídica

export default class PJDAO {
  #pj;

  constructor(pj) {
    if (pj instanceof PJ) {
      this.#pj = pj;
    } else {
      throw new Error("Objeto passado não é uma instância de PJ");
    }
  }

  toJSON() {
    const fones = [];

    // Telefones
    const telefones = this.#pj.getTelefones?.();
    if (Array.isArray(telefones)) {
      for (let fone of telefones) {
        if (fone?.getDdd && fone?.getNumero) {
          fones.push({
            ddd: fone.getDdd(),
            numero: fone.getNumero(),
          });
        }
      }
    }

    // Endereço
    const endereco = this.#pj.getEndereco?.();
    const enderecoJSON = endereco
      ? {
          logradouro: endereco.getLogradouro?.() || '',
          cep: endereco.getCep?.() || '',
        }
      : null;

    // Inscrição Estadual (IE)
    const ie = this.#pj.getIE?.();
    const ieJSON = ie
      ? {
          numero: ie.getNumero?.() || '',
          estado: ie.getEstado?.() || '',
          dataRegistro: ie.getDataRegistro?.() || null,
        }
      : null;

    return {
      nome: this.#pj.getNome?.() || '',
      email: this.#pj.getEmail?.() || '',
      cnpj: this.#pj.getCNPJ?.() || '',
      endereco: enderecoJSON,
      telefone: fones,
      ie: ieJSON
    };
  }

  saveJSON() {
    try {
      const jsonStr = JSON.stringify(this.toJSON());
      localStorage.setItem("pj", jsonStr);
    } catch (e) {
      console.error("Erro ao salvar JSON:", e);
    }
  }

  recoveryJSON() {
    try {
      const jsonStr = localStorage.getItem("pj");
      return JSON.parse(jsonStr);
    } catch (e) {
      console.error("Erro ao recuperar JSON:", e);
      return null;
    }
  }
}
