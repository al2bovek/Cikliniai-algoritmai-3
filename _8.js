// 8.  Bėgimo  varžybos.

const kurisBėgikasIveikėDistancijąGreičiausiai = (n) => {
    const išViso = n.reduce((a, el) => a + +el, 0);
    const vidutiniškai = Math.ceil(išViso / n.length);
    const greičiausioBėgikoLaikas = Math.max(...n);
    const geresnis = Math.ceil(greičiausioBėgikoLaikas - vidutiniškai);
    return `Greičiausio bėgiko laikas: ${greičiausioBėgikoLaikas}.
Jis buvo ${geresnis} sek geresnis už vidurkį: ${vidutiniškai}`;
}

const n = prompt("Įveskite n  bėgikų rezultatus: k1, k2, ..., kn nuo 1 iki 100").split(",");
document.getElementById("loop").innerHTML = kurisBėgikasIveikėDistancijąGreičiausiai(n);
