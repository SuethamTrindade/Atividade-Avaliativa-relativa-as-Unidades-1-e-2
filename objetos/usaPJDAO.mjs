import PJ from './pessoas/PJ.js';                      
import PJDAO from './pessoas/DAOs/PJDAO.mjs';          
import Endereco from './pessoas/Endereco.js';          
import Telefone from './pessoas/Telefone.js';         
import IE from './pessoas/IE/IEclss.js';               

// ========== Criação do objeto PJ ==========
async function main(){
const pj = new PJ();                                   
pj.setNome("Pedro");                                  
pj.setEmail("pedro@ifb.edu.br");                       
pj.setCNPJ("1234567890/0001-99");    
// ========= Endereço ==========
const end = new Endereco();                            // 13 // Cria objeto endereço
end.setLogradouro("Q25 l16");                           // 14 // Define logradouro
end.setCep("12345-678");                               // 15 // Define CEP
pj.setEndereco(end);                                   // 16 // Associa endereço à pessoa jurídica
// ========== Telefones ==========
const fone = new Telefone();                          
fone.setDdd("61");                                   
fone.setNumero("99999-8888");                          
pj.addTelefone(fone);                                
const fone2 = new Telefone();                        
fone2.setDdd("62");                                    
fone2.setNumero("99999-7777");                          
pj.addTelefone(fone2);                                  

// ========== Inscrição Estadual ==========
const ie = new IE();                               
ie.setNumero('123456');                               
ie.setEstado('GO');                                   
ie.setDataRegistro(new Date());                         
pj.setIE(ie);                                           
// ========== DAO: Serialização, Salvamento e Leitura ==========
const pjdao = new PJDAO(pj);                            

var x = pjdao.toJSON();                               
pjdao.saveJSON();                                       
console.log(x);                                         
console.log(JSON.stringify(x));                         
console.log(pjdao.recoveryJSON());                    
}
main();