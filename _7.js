// 7.  Šuoliai  per  virvutę.

const kiekSuoliu = (n) => {
const išViso = n.reduce((a, el) => a + +el,0);
const vidutiniškai = išViso / n.length;
return `Iš viso: ${išViso}
Vidutiniškai: ${vidutiniškai} `;
}

const n = prompt("Įveskite kiek sušokinėjo kartų  skaičius: k1, k2, ..., km nuo 1 iki 100").split(",");
document.getElementById("loop").innerHTML = kiekSuoliu(n);
