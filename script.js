/* =========================================================
   HIER DEINE BILDER UND TEXTE EINTRAGEN
   - Bilder in den Ordner "img/" legen
   - pro Eintrag: Bildpfad, Überschrift, Text
   - Reihenfolge hier = Reihenfolge beim Scrollen
   ========================================================= */
const slides = [
  {
    bild: "img/01.jpg",
    titel: "Unser erstes gemeinsames Bild 📸",
    text: "Müde und kaputt aber glücklich",
  },
    {
    bild: "img/02.jpg",
    titel: "Dinnernight in Ubud 🍽️",
    text: "Bebek mit meinem Baby",
  },
  {
    bild: "img/03.jpg",
    titel: "Rock n' Roll in Sanur 🤘",
    text: "Let's rock all night long! 🎸",
  },
  {
    bild: "img/04.jpg",
    titel: "Where is it??? Bali! 🌴",
    text: "Wunderschöner Sonnenuntergang mit einer wunderschönen Frau",
  },
      {
    bild: "img/05.jpg",
    titel: "Dein erster Schnee ❄️",
    text: "An einem der schönesten Orte dafür: Neuschwanstein",
  },
  {
    bild: "img/06.jpg",
    titel: "Heute vor einem Jahr ⚽",
    text: "FC Bayern München – FC St. Pauli, anschließend noch koreanisches Dinner",
  },
    {
    bild: "img/07.jpg",
    titel: "Unser erstes gemeinsames Weihnachtsfest 🎄",
    text: "und alle haben sich gefreut dass du da bist ❤️",
  },
  {
    bild: "img/08.jpg",
    titel: "Unser erstes gemeinsames Silvester 🎆",
    text: "Alle Trauben geschafft für einen guten Start ins neue Jahr",
  },
  {
    bild: "img/09.JPG",
    titel: "Du und ich 💑",
    text: "Ich kann es kaum erwarten, dass wir uns wiedersehen!",
  },
];

/* Wie viel Scroll-Strecke ein Bild bekommt (1 = eine Bildschirmhöhe) */
const SCROLL_PRO_BILD = 1;

/* =========================================================
   Ab hier muss nichts mehr angepasst werden
   ========================================================= */
const story = document.getElementById("story");
const frame = document.getElementById("frame");
const captions = document.getElementById("captions");
const dots = document.getElementById("dots");

// Elemente aus der Liste erzeugen
slides.forEach((s, i) => {
  const img = document.createElement("img");
  img.className = "frame__img";
  img.src = s.bild;
  img.alt = s.titel;
  img.loading = i < 2 ? "eager" : "lazy";
  img.onerror = () => { img.alt = ""; img.classList.add("is-missing"); };
  frame.appendChild(img);

  const cap = document.createElement("div");
  cap.className = "caption";
  cap.innerHTML = `<h2 class="caption__title"></h2><p class="caption__text"></p>`;
  cap.querySelector(".caption__title").textContent = s.titel;
  cap.querySelector(".caption__text").textContent = s.text;
  captions.appendChild(cap);

  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", `Bild ${i + 1}`);
  dot.onclick = () => scrollToSlide(i);
  dots.appendChild(dot);
});

// Höhe der Scroll-Strecke setzen
function setHeight() {
  story.style.height = `${slides.length * SCROLL_PRO_BILD * 100 + 100}vh`;
}

// Aktives Bild anhand der Scroll-Position bestimmen
let current = -1;
function update() {
  const start = story.offsetTop;
  const distance = story.offsetHeight - window.innerHeight;
  const progress = Math.min(Math.max((window.scrollY - start) / distance, 0), 0.9999);
  const index = Math.floor(progress * slides.length);
  if (index === current) return;
  current = index;

  [frame.children, captions.children, dots.children].forEach((list) =>
    [...list].forEach((el, i) => el.classList.toggle("is-active", i === index))
  );
}

function scrollToSlide(i) {
  const distance = story.offsetHeight - window.innerHeight;
  const y = story.offsetTop + ((i + 0.5) / slides.length) * distance;
  window.scrollTo({ top: y, behavior: "smooth" });
}

let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { update(); ticking = false; });
}, { passive: true });

window.addEventListener("resize", () => { setHeight(); current = -1; update(); });

setHeight();
update();
