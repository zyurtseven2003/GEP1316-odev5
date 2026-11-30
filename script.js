"use strict";

const temaButonu = document.getElementById("temaButonu");
let karanlikMod = false;
butona basınca aydınlık ve karanlık mod arasında gecis yapar
function temaDegistir() {
    if (!temaButonu) return;

    karanlikMod = !karanlikMod;

    if (karanlikMod) {
        document.body.classList.add("dark-mode");
        temaButonu.textContent = "Aydınlık Moda Geç";
    } else {
        document.body.classList.remove("dark-mode");
        temaButonu.textContent = "Karanlık Moda Geç";
    }
}

if (temaButonu) {
    temaButonu.addEventListener("click", temaDegistir);
}

const form = document.getElementById("iletisimFormu");
const sonuc = document.getElementById("formSonuc");
Formdaki boş alanları, karakter sınırlarını ve e-posta adresinin geçerliliğini kontrol eder.
function formDogrula(event) {
    event.preventDefault();

    if (!sonuc) return;

    const isimEl = document.getElementById("isim");
    const emailEl = document.getElementById("email");
    const mesajEl = document.getElementById("mesaj");

    if (!isimEl || !emailEl || !mesajEl) return;

    const isim = isimEl.value.trim();
    const email = emailEl.value.trim();
    const mesaj = mesajEl.value.trim();

    const emailKontrol = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    sonuc.classList.remove("basarili");
    sonuc.classList.add("hata");

    if (!isim || !email || !mesaj) {
        sonuc.textContent = "Lütfen bütün alanları doldurunuz.";
    } else if (isim.length > 100 || email.length > 254 || mesaj.length > 2000) {
        sonuc.textContent = "Girdi uzunluğu izin verilen sınırı aşıyor.";
    } else if (!emailKontrol.test(email)) {
        sonuc.textContent = "Lütfen geçerli bir e-posta adresi giriniz.";
    } else {
        sonuc.classList.remove("hata");
        sonuc.classList.add("basarili");
        sonuc.textContent = "Form başarıyla doğrulandı. Bilgileriniz kaydedilmedi veya gönderilmedi.";
        form.reset();
    }
}

if (form) {
    form.addEventListener("submit", formDogrula);
}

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
Rastgele bir motivasyon sözü seçer ve aynı sözün art arda gösterilmesini engeller.
function yeniAlinti() {
    if (!alinti) return;

    let rastgele = Math.floor(Math.random() * alintilar.length);

    if (rastgele === sonAlinti) {
        rastgele = (rastgele + 1) % alintilar.length;
    }

    alinti.textContent = alintilar[rastgele];
    sonAlinti = rastgele;
}

if (alintiButonu) {
    alintiButonu.addEventListener("click", yeniAlinti);
}
