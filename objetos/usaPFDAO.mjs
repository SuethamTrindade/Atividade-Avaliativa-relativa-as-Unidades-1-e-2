
import PF from './pessoas/PF.js';                     
import PFDAO from './pessoas/DAOs/PFDAO.mjs';     
import Endereco from './pessoas/Endereco.js';       
import Telefone from './pessoas/Telefone.js';    
import Titulo from './pessoas/Titulo.js';         
import IE from './pessoas/IE/IEclss.js';      
// ========== Criação do objeto PJ =========
const pf = new PF();                                
pf.setNome("Pedro");                                
pf.setEmail("pedro@ifb.edu.br");                    
pf.setCPF("123.456.789-00");                   
// ========== Endereço ==========
const end = new Endereco();                          
end.setLogradouro("QNM 40");                           
end.setCep("12345-678");                               
pf.setEndereco(end);                                
// ========== Telefones ==========
const fone = new Telefone();                     
fone.setDdd("61");                                   
fone.setNumero("99999-8888");                         
pf.addTelefone(fone);                                

const fone2 = new Telefone();                       
fone2.setDdd("62");                                    
fone2.setNumero("99999-7777");                          
pf.addTelefone(fone2);                                


const titulo = new Titulo();
titulo.setNumero("123456");
titulo.setZona("Zona1");
titulo.getSecao("Secao1");
pf.setTitulo(titulo);
// ========== Inscrição Estadual ==========
const ie = new IE();                         
ie.setNumero('123456');                              
ie.setEstado('SP');                                 
ie.setDataRegistro(new Date());               
                        

// ========== DAO: Serialização, Salvamento e Leitura ==========
const pfdao = new PFDAO(pf);                            

var x = pfdao.toJSON();                                
pfdao.saveJSON();                   
console.log(x);                                      
console.log(JSON.stringify(x));                       
console.log(pfdao.recoveryJSON());            