//  1. Konkursas
const kiekMarškinėliųReikiaUžsakyti = (nuo, iki) => {
    let k = 0;
  for (let i = nuo; i <= iki; i++) {
    if (i % 6 === 0) {
        k++;
    }
  }
  return `Reikalingų marškinėlių skaičius ${k}`;
}
const nuo = +prompt("Įveskite intervalo pradžią:");
const iki = +prompt("Įveskite intervalo pabaigą");

document.getElementById("loop").innerHTML = kiekMarškinėliųReikiaUžsakyti(nuo, iki);