// 4.  Kalėdinės  eglutės.
const vidutinįEglutėsAukštįYra = (n) => {
  const kiekEglučiųAtvežta = n.length;
  const k = kiekEglučiųAtvežta;
  return n.reduce((a, el) => a + +el, 0) / k;
}

const n = prompt("Įveskite eglutės aukštį: e1,  e2,  ...,  en").split(",");
document.getElementById("loop").innerHTML = vidutinįEglutėsAukštįYra(n);

