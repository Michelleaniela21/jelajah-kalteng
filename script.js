console.log("FILE JS BERHASIL TERBACA");
document.addEventListener("DOMContentLoaded", function () {
    var cards = Array.prototype.slice.call(
        document.querySelectorAll(".kuliner-card")
    );
    var modal = document.getElementById("kuliner-modal");

    if (!modal || cards.length === 0) return;

    var imgEl = modal.querySelector(".km-img");
    var titleEl = modal.querySelector(".km-title");
    var descEl = modal.querySelector(".km-desc");
    var closeBtn = modal.querySelector(".km-close");
    var current = 0;

    function show(i) {
        current = i;
        var card = cards[current];
        var image = card.querySelector("img");
        imgEl.src = image.getAttribute("src");
        imgEl.alt = image.getAttribute("alt") || "";
        titleEl.textContent = card.querySelector("h3").textContent;
        
        descEl.textContent =
            card.getAttribute("data-detail") ||
            card.querySelector("p").textContent;
    }

    function openModal(i) {
        show(i);
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    }

    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    cards.forEach(function (card, i) {
        var link = card.querySelector(".card-link");
        if (!link) return;
        link.addEventListener("click", function (e) {
            e.preventDefault();
            openModal(i);
        });
    });

    closeBtn.addEventListener("click", closeModal);

    // Klik area gelap di luar kotak = tutup
    modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
    });

});

// JavaScript form pendaftaran
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("form-pendaftaran");

    if (!form) return;

    const pesan = document.getElementById("pesan-pendaftaran");
    const tombol = form.querySelector('button[type="submit"]');

    const scriptURL = "https://script.google.com/macros/s/AKfycbyqtf477VsTci9LqU7i79IBynboZcWrHS3N4-zDcWgr73WX1wIowxg_jE1SAh7bFURdgw/exec";

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        tombol.disabled = true;
        tombol.textContent = "Mengirim...";
        pesan.textContent = "";

        const data = new URLSearchParams(new FormData(form));

        fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            body: data
        })
        .then(function () {
            pesan.textContent = "Pendaftaran berhasil dikirim!";
            pesan.style.color = "green";
            form.reset();
        })
        .catch(function (error) {
            pesan.textContent = "Pendaftaran gagal dikirim. Silakan coba lagi.";
            pesan.style.color = "red";
            console.error(error);
        })
        .finally(function () {
            tombol.disabled = false;
            tombol.textContent = "Kirim Pendaftaran";
        });
    });
});