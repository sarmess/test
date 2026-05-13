function pozdrav() {
    alert("Pređite na kontakt stranicu za zakazivanje!");
}

function prikaziRadnoVreme() {
    document.getElementById("radnoVreme").innerText =
        "Pon - Sub: 10:00 - 20:00";
}

function zakazi(e) {
    e.preventDefault();
    alert("Termin uspešno zakazan! Vidimo se,Hvala! ");
}

window.onscroll = function(){
    const nav = document.getElementById("navbar")
    if(window.pageYOffset > 20){
        nav.classList.add("sticky")
    }else{
        nav.classList.remove("sticky")
    }
}