let say=0;
let hedef=10;

function artir(){
    say++;
    ekrandagoster();
}
function sifirla(){
    say=0;
    ekrandagoster();
}
function ekrandagoster(){
    document.getElementById("buton1").textContent=say;
}