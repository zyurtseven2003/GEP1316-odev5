"use strict";

const temaButonu = document.getElementById("temaButonu");
let karanlikMod = false;

function temaDegistir() {
    karanlikMod = !karanlikMod;

    if (karanlikMod) {
        document.body.classList.add("dark-mode");
        temaButonu.textContent = "Aydınlık Moda Geç";
    } else {
        document.body.classList.remove("dark-mode");
        temaButonu.textContent = "Karanlık Moda Geç";
    }
}

temaButonu.addEventListener("click", temaDegistir);


const form = document.getElementById("iletisimFormu");
const sonuc = document.getElementById("formSonuc");

function formDogrula(event) {
    event.preventDefault();

    const isim = document.getElementById("isim").value.trim();
    const email = document.getElementById("email").value.trim();
    const mesaj = document.getElementById("mesaj").value.trim();

    const emailKontrol = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    sonuc.className = "hata";

    if (isim === "" || email === "" || mesaj === "") {
        sonuc.textContent = "Lütfen bütün alanları doldurunuz.";
    } else if (!emailKontrol.test(email)) {
        sonuc.textContent = "Lütfen geçerli bir e-posta adresi giriniz.";
    } else {
        sonuc.className = "basarili";
        sonuc.textContent = "Form başarıyla doğrulandı. Bilgileriniz kaydedilmedi veya gönderilmedi.";
        form.reset();
    }
}

form.addEventListener("submit", formDogrula);


const alintilar = [
    "Kendine zaman tanı.",
    "Küçük adımlar büyük değişimler yaratır.",
    "Her gün yeni bir başlangıçtır.",
    "Duygularını anlamak kendini anlamaktır.",
    "Gelişim zaman ve sabır gerektirir."
];

const alintiButonu = document.getElementById("alintiButonu");
const alinti = document.getElementById("alinti");

let sonAlinti = 0;

function yeniAlinti() {
    let rastgele = Math.floor(Math.random() * alintilar.length);

    if (rastgele === sonAlinti) {
        rastgele = (rastgele + 1) % alintilar.length;
    }

    alinti.textContent = alintilar[rastgele];
    sonAlinti = rastgele;
}

alintiButonu.addEventListener("click", yeniAlinti);
