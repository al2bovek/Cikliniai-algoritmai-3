// 5.  Draugų  skaičiai

const draugųSkaičiai = (n) => {
let result = 0;
for (const element of n) {
  if (element % 2 === 0) {
    result ++;
  }
}
return result;
}

const n = prompt("Įveskite draugų sugalvotus skaičius: s1, s2, ..., s10 nuo 1 iki 100").split(",");
document.getElementById("loop").innerHTML = draugųSkaičiai(n);

