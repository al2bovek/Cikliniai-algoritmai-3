// 9.  Pirkiniai.

const arPetriukasGalės = (kaina, svoris) => {
const išVisoKaina = kaina.reduce((a, el) => a + +el,0);
const vidutinėKaina = išVisoKaina / kaina.length / 100;
const lt = parseInt(vidutinėKaina);
const ct = Math.round((vidutinėKaina - lt) * 100);
const išVisoSvoris = svoris.reduce((a, el) => a + +el,0);
const isvada = (išVisoSvoris) < 5000 ?  "galės" : "negalės";
return `Pirkinio vidutinė kaina: ${lt} Lt ${ct} ct.
Petriukas ${isvada} parnešti pirkinius`;
}

const kaina = prompt("Įveskite  pirkinio kainą: k1, k2, ..., (centais)").split(",");
const svoris = prompt("Įveskite  pirkinio svori: k1, k2, ..., (gramais)").split(",");

document.getElementById("loop").innerHTML = arPetriukasGalės(kaina, svoris);
