// 2.  Kelias  į  mokyklą.

const ikiMokyklosYra = (iki) => {
  let suplojimu = 0;
  let spragtelėjimu = 0
for (let i = 1; i <= iki; i++) {
 if (i%10 === 0) {
  suplojimu++;
 }
   if (i.toString().at(-1) == 5) {
  spragtelėjimu++;
 }
}
return `Suplojimų bus: ${suplojimu} 
Spragtelėjimų bus: ${spragtelėjimu}`;
}
const iki = +prompt("Įveskite žingsnių kiekį iki mokyklos:");

document.getElementById("loop").innerHTML = ikiMokyklosYra(iki);