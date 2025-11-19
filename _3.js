// 3. Snaigės už lango

const  kiekSnaigiųBusNukritę = (k ,n) => {
 let s = 0;
for (let i = 1; i <= n; i++) {
  s += k;
  k *= 2;
}
 return s;
}

const k = +prompt("per pirmąją sekundę nukrito snaigių: k");
const n = +prompt("kiek sekundžių: n");

document.getElementById("loop").innerHTML = kiekSnaigiųBusNukritę(k, n);

