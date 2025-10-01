var x = 2;;//variavel global 
console.log(x);
{
  var y = 5;
  x = 11;
  let w = 6; //variavel local
  console.log(w);
}
console.log(y);
const z = 10; //Imutavel
console.log(z);
{
  let m = 32; //local
  let n = 54; //local
  console.log(m);
  console.log(n);
  [m, n] = [n, m];
  ("Troca de Variaveis")
  console.log(`m = ${m}`);
  console.log(`n = ${n}`);
}