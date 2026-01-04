/* Reveal on scroll */
const sections = document.querySelectorAll("section");

function reveal() {
  sections.forEach(sec => {
    if (sec.getBoundingClientRect().top < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
}
window.addEventListener("scroll", reveal);
reveal();

/* Typewriter */
const text = "I Love You, Vidhi ❤️";
let i = 0;
const target = document.getElementById("typeText");

function typeWriter() {
  if (i < text.length) {
    target.innerHTML += text.charAt(i++);
    setTimeout(typeWriter, 120);
  }
}
typeWriter();

/* Floating hearts */
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 15000);
}, 900);

/* Music */
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

btn.onclick = () => {
  if (music.paused) music.play();
  else music.pause();
};

document.addEventListener("click", () => {
  music.volume = 0.4;
  music.play();
}, { once: true });
