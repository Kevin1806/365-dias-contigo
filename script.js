const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pausar canción";
      musicToggle.setAttribute("aria-label", "Pausar música");
    } catch (error) {
      musicLabel.textContent = "Añade assets/cancion.mp3";
      alert("Primero coloca tu canción en la carpeta assets con el nombre cancion.mp3.");
    }
  } else {
    music.pause();
    musicLabel.textContent = "Nuestra canción";
    musicToggle.setAttribute("aria-label", "Reproducir música");
  }
});

const modal = document.getElementById("messageModal");
const modalMessage = document.getElementById("modalMessage");
document.querySelectorAll(".envelope").forEach((envelope) => {
  envelope.addEventListener("click", () => {
    modalMessage.textContent = envelope.dataset.message;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

const openLetter = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");
openLetter.addEventListener("click", () => {
  const isHidden = letterContent.hidden;
  letterContent.hidden = !isHidden;
  openLetter.innerHTML = isHidden ? "Cerrar mi carta ♡" : "Abrir mi carta ♡";
  if (isHidden) {
    setTimeout(() => letterContent.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  }
});

const heartContainer = document.querySelector(".floating-hearts");
function createHeart() {
  const heart = document.createElement("span");
  heart.textContent = Math.random() > 0.5 ? "♡" : "✧";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${12 + Math.random() * 17}px`;
  heart.style.animationDuration = `${9 + Math.random() * 8}s`;
  heartContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 18000);
}
setInterval(createHeart, 1700);
