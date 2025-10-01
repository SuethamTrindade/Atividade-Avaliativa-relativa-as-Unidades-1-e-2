let frutas = ["maça", "banana", "laranja", "uva", "melancia"];
console.log("for")
for (let i = 0; i < frutas.length; i++) {
  console.log(`Fruta na posição ${1}: ${frutas[i]}`);
}
console.log("while:")
let j = 2;
while (j < frutas.length) {
  console.log(`Fruta na posição ${j}: ${frutas[j]}`);
  j++
}
console.log("DO WHILW:");
let k = 1
do {
  console.log(`Fruta na posição ${k}: ${frutas[k]}`);
  k++
} while (k < frutas.length);
console.log("Frutas:", frutas)