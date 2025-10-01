
// 01 // código construído na pasta "/pessoas/usaPJDAO.mjs"
import Aluno from './pessoas/Aluno.js';
import AlunoDAO from './pessoas/DAOs/AlunoDAO.mjs';                
import Endereco from './pessoas/Endereco.js';      
import Telefone from './pessoas/Telefone.js';       
import Titulo from './pessoas/Titulo.js';         
import IE from './pessoas/IE/IEclss.js';             
const aluno = new Aluno;
aluno.setMatricula("20001234");
aluno.getCurso("ADS");
// ========== Criação do objeto PJ ==========
aluno.setNome("Pedro");                                 
aluno.setEmail("pedro@ifb.edu.br");                    
aluno.setCPF("123.456.789-00");                  
// ========== Endereço ==========
const end = new Endereco();                            
end.setLogradouro("QNM 40");                         
end.setCep("12345-678");                             
aluno.setEndereco(end);                           
// ========== Telefones ==========
const fone = new Telefone();                    
fone.setDdd("61");                                  
fone.setNumero("99999-8888");                          
aluno.addTelefone(fone);                                

const fone2 = new Telefone();                      
fone2.setDdd("62");                                    
fone2.setNumero("99999-7777");                          
aluno.addTelefone(fone2);                               

const titulo = new Titulo();
titulo.setNumero("123456");
titulo.setZona("Zona1");
titulo.getSecao("Secao1");
aluno.setTitulo(titulo);
// ========== Inscrição Estadual ==========
const ie = new IE();                        
ie.setNumero('123456');                               
ie.setEstado('SP');                                   
ie.setDataRegistro(new Date());                       
aluno.setIE(ie);                                           
// ========== DAO: Serialização, Salvamento e Leitura ==========
const aldao = new AlunoDAO(aluno);                        
var x = aldao.toJSON();                              
aldao.saveJSON();                                      
console.log(x);                                      
console.log(JSON.stringify(x));                        
console.log(aldao.recoveryJSON());                     