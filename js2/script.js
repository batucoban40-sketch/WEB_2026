function hesapla() {
    let n1=Number(document.getElementById("not1").value);
    let n2=Number(document.getElementById("not2").value);
    let n3=Number(document.getElementById("not3").value);
    let ortalama=(n1+n2+n3)/3;
    if(ortalama>=50){
        document.getElementById("sonuc").innerText="Ortalamanız:"+ortalama+" Başarılı";
    } else {
        document.getElementById("sonuc").innerText="Ortalamanız:"+ortalama+" Başarısız";
    }
}