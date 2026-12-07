const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Galerie : ouvrir une photo en grand.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".gallery-card").forEach(card => {
  card.addEventListener("click", () => {
    const image = card.querySelector("img");
    const source = card.dataset.full;
    if (!image || image.style.display === "none") return;
    lightboxImage.src = source;
    lightboxImage.alt = image.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeLightbox.focus();
  });
});

function hideLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.style.overflow = "";
}
closeLightbox.addEventListener("click", hideLightbox);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) hideLightbox();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !lightbox.hidden) hideLightbox();
});

// Lettre : afficher ou cacher le message.
const openLetter = document.getElementById("openLetter");
const loveLetter = document.getElementById("loveLetter");
openLetter.addEventListener("click", () => {
  const willOpen = loveLetter.hidden;
  loveLetter.hidden = !willOpen;
  openLetter.setAttribute("aria-expanded", String(willOpen));
  openLetter.querySelector(".envelope-label").textContent = willOpen
    ? "Un message pour ma Kelly ♡"
    : "Ouvre-moi, Kelly";
  if (willOpen) loveLetter.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Musique : les navigateurs demandent une action de l'utilisateur avant la lecture.
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");
musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "En lecture";
      musicButton.setAttribute("aria-label", "Mettre la musique en pause");
    } catch {
      musicLabel.textContent = "Ajoute la musique";
    }
  } else {
    music.pause();
    musicLabel.textContent = "Musique";
    musicButton.setAttribute("aria-label", "Activer la musique");
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
