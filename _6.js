// 6. Kauliukai.

const arLoterijaLaimima = (n) => {
  const kauliukųKiekis = n.length;
  const k = kauliukųKiekis;
  const surinkoTaškų = n.reduce((a, el) => a + +el, 0);
  const išVisoGalimaSurinktiTašku = 24;
  const max = išVisoGalimaSurinktiTašku;
  const taškųVidurkis = surinkoTaškų / k;
  const result = (surinkoTaškų > (max / 2)) ? "Bingooooo!!!" : "Loterija pralaimėta";
  
  const rezultatai = {
    "Iš viso buvo galima surinkti taškų": max,
    "Tomas iš viso surinko": surinkoTaškų,
    "Jo taškų vidurkis": taškųVidurkis,
    "Result": result,
  }

  return rezultatai.Result;
}

const n = prompt("Įveskite kauliuko taškų kiekis: k1, k2, k3, k4 nuo 1 iki 6").split(",");
document.getElementById("loop").innerHTML = arLoterijaLaimima(n);
