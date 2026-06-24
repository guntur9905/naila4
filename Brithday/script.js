const openBtn = document.getElementById("openBtn");
const loading = document.getElementById("loading");
const main = document.getElementById("main");
const music = document.getElementById("music");
const video = document.getElementById("video");

function typingEffect() {
  const text = `Selamat ulang tahun, Naila ❤️

Semoga panjang umur,
selalu sehat,
selalu bahagia,
dan semua impianmu tercapai.

Terima kasih sudah hadir dan menjadi orang yang istimewa.

Semoga hari-harimu selalu dipenuhi kebahagiaan. ❤️`;

  let i = 0;
  const p = document.getElementById("typing");

  const interval = setInterval(() => {
    p.innerHTML += text.charAt(i);
    i++;

    if (i >= text.length) {
      clearInterval(interval);
    }
  }, 50);
}

openBtn.addEventListener("click", () => {
  loading.style.display = "none";
  main.style.display = "block";

  music.play().catch(() => {});

  video.muted = true;
  video.play().catch(() => {});

  typingEffect();
});