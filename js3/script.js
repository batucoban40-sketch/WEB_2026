let sayac = 0;

function arttir() {
    sayac++;
    document.getElementById("sayi").innerText = sayac;
}

function azalt() {
    sayac--;
    document.getElementById("sayi").innerText = sayac;
}

function sifirla() {
    sayac = 0;
    document.getElementById("sayi").innerText = sayac;
}