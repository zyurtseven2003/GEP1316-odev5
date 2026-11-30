const temaButonu = document.getElementById("temaButonu");

let karanlikMod = false;

function temaDegistir() {
    if (karanlikMod === false) {
        document.body.classList.add("dark-mode");
        temaButonu.textContent = "Aydınlık Moda Geç";
        karanlikMod = true;
    } else {
        document.body.classList.remove("dark-mode");
        temaButonu.textContent = "Karanlık Moda Geç";
        karanlikMod = false;
    }
}

temaButonu.addEventListener("click", temaDegistir);
