const temaButonu = document.getElementById("temaButonu");

let karanlikMod = false;

// Sayfanın renklerini seçilen temaya göre değiştirir.
function temaDegistir() {
    karanlikMod = !karanlikMod;

    document.body.style.backgroundColor =
        karanlikMod ? "#121212" : "#faf7f2";

    document.body.style.color =
        karanlikMod ? "white" : "#40352e";

    document.querySelectorAll("header, footer").forEach(function(el) {
        el.style.backgroundColor =
            karanlikMod ? "#1e1e1e" : "#705b4d";
    });

    document.querySelectorAll("section").forEach(function(el) {
        el.style.backgroundColor =
            karanlikMod ? "#242424" : "white";
    });

    document.querySelectorAll(".card").forEach(function(el) {
        el.style.backgroundColor =
            karanlikMod ? "#383838" : "#eee5da";
    });

    document.querySelectorAll("h2, h3, .card a").forEach(function(el) {
        el.style.color =
            karanlikMod ? "white" : "#705b4d";
    });

    temaButonu.textContent =
        karanlikMod ? "Aydınlık Moda Geç" : "Karanlık Moda Geç";
}

temaButonu.addEventListener("click", temaDegistir);
