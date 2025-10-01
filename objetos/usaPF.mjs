// usaPF.mjs - use só import/export, nada de require
import Telefone from './pessoas/Telefone.js';
import Endereco from './pessoas/Endereco.js';
import Titulo from './pessoas/Titulo.js';
import PF from './pessoas/PF.js';

// ====== Criar endereço compartilhado ======
const end = new Endereco();
end.setLogradouro('QNM 40');

const matheus = new PF();
matheus.setNome('Matheus');
matheus.setEndereco(end);

const tel1 = new Telefone();
tel1.setDdd('61');
tel1.setNumero('1234-5678');
matheus.addTelefone(tel1);

const tel2 = new Telefone();
tel2.setDdd('61');
tel2.setNumero('6666-9895');
matheus.addTelefone(tel2);

const tituloMatheus = new Titulo();
tituloMatheus.setNumero('123456');
tituloMatheus.setSecao('DF');
matheus.setTitulo(tituloMatheus);

const duda = new PF();
duda.setNome('Duda');
duda.setEndereco(end);

const tel3 = new Telefone();
tel3.setDdd('61');
tel3.setNumero('96666-9895');
duda.addTelefone(tel3);

const te14 = new Telefone();
te14.setDdd('62');
te14.setNumero('98372-2323');
duda.addTelefone(te14);

const tituloDuda = new Titulo();
tituloDuda.setNumero('654321');
tituloDuda.setZona('02');
tituloDuda.setSecao('DF');
duda.setTitulo(tituloDuda);

function imprimirPessoasComTelefones(pessoas) {
  const nomesVistos = new Set();

  pessoas.forEach(p => {
    const nome = p.getNome();
    if (!nomesVistos.has(nome)) {
      nomesVistos.add(nome);

      console.log(`\nNome: ${nome}`);

      // Telefones
      console.log(`Telefones:`);
      p.getTelefones().forEach(t => {
        const ddd = t.getDdd() || '??';
        const numero = t.getNumero();
        console.log(`- (${ddd}) ${numero}`);
      });

      // Endereço
      const endereco = p.getEndereco?.();
      if (endereco && endereco.getLogradouro) {
        console.log(`Endereço: ${endereco.getLogradouro()}`);
      }

      // Título (apenas para PF)
      if (typeof p.getTitulo === 'function') {
        const titulo = p.getTitulo();
        if (titulo) {
          console.log(`Título de Eleitor:`);
          console.log(`- Número: ${titulo.getNumero() || '---'}`);
          console.log(`- Zona: ${titulo.getZona() || '---'}`);
          console.log(`- Seção: ${titulo.getSecao() || '---'}`);
        }
      }
    }
  });
}

// ====== Coletar pessoas associadas ======
const todasPessoasArray = [
  ...end.getPessoas(),
  ...tel1.getPessoas(),
  ...tel2.getPessoas(),
  ...tel3.getPessoas()
];
const todasPessoasSet = new Set(todasPessoasArray);
const todasPessoas = Array.from(todasPessoasSet);

// ====== Imprimir final ======
imprimirPessoasComTelefones(todasPessoas);

// Exporta PF, matheus, duda e todasPessoas para outros módulos usarem
export { PF, matheus, duda, todasPessoas };
