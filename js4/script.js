let sepet = [];
let toplam = 0;

function ekle(urun, fiyat) {

    sepet.push({
        ad: urun,
        fiyat: fiyat
    });

    toplam = toplam + fiyat;

    guncelle();
}

function guncelle() {

    let metin = "";

    for (let i = 0; i < sepet.length; i++) {

        metin += sepet[i].ad + " - ";
        metin += sepet[i].fiyat + " TL<br>";

    }

    document.getElementById("sepet").innerHTML = metin;

    document.getElementById("toplam").innerText =
    "Toplam: " + toplam + " TL";
}

function temizle() {

    sepet = [];
    toplam = 0;

    guncelle();
}