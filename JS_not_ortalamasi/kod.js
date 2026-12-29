//alert("merhaba");
let sinav1 =0;
let sinav2 =0;
var sonuc="";
var durum="";
function hesapla()
{
sinav1=document.getElementById('not1').value;    
sinav2=document.getElementById('not2').value;    

let ortalama=(Number(sinav1)+Number(sinav2))/2;
    sonuc+="Ortalama = ";
    sonuc += ortalama;
if(ortalama>=50)
{
    sonuc+=" Başarılı";
    durum="basarili";
}
else
{
    sonuc+=" Başarısız";
    durum="basarisiz";
}
document.getElementById("sonuc").innerText=sonuc;
document.getElementById("sonuc").className=durum;
}