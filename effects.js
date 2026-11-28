/* =========================================================
   Effekte: Luftballons + Konfetti beim Laden,
   aufsteigende Herzen am Ende der Seite
   ========================================================= */
(() => {
  const FARBEN = ["#c8566b", "#e98a9b", "#f2b5a0", "#f6d365", "#9ad0c2", "#b8a1e3"];
  const ANZAHL_BALLONS = 12;
  const ANZAHL_KONFETTI = 140;
  const HERZEN_PRO_SEKUNDE = 4;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Overlay für Ballons & Konfetti
  const layer = document.createElement("div");
  layer.className = "fx-layer";
  document.body.appendChild(layer);

  function spawn(parent, className, styles) {
    const el = document.createElement("div");
    el.className = className;
    for (const [key, value] of Object.entries(styles)) {
      if (key.startsWith("--")) el.style.setProperty(key, value);
      else el.style[key] = value;
    }
    el.addEventListener("animationend", (e) => {
      if (e.target === el) el.remove();
    });
    parent.appendChild(el);
    return el;
  }

  // ---------- Luftballons ----------
  for (let i = 0; i < ANZAHL_BALLONS; i++) {
    const size = rand(50, 85);
    spawn(layer, "balloon", {
      left: `${(i / ANZAHL_BALLONS) * 100 + rand(-3, 3)}%`,
      width: `${size}px`,
      height: `${size * 1.2}px`,
      "--farbe": pick(FARBEN),
      "--dauer": `${rand(6, 10)}s`,
      "--delay": `${rand(0, 1.8)}s`,
      "--sway": `${rand(-40, 40)}px`,
    });
  }

  // ---------- Konfetti ----------
  for (let i = 0; i < ANZAHL_KONFETTI; i++) {
    const w = rand(6, 11);
    spawn(layer, "confetti", {
      left: `${rand(0, 100)}%`,
      width: `${w}px`,
      height: `${w * rand(0.4, 1.6)}px`,
      background: pick(FARBEN),
      borderRadius: Math.random() < 0.3 ? "50%" : "2px",
      "--dauer": `${rand(3, 6)}s`,
      "--delay": `${rand(0, 1.5)}s`,
      "--drift": `${rand(-120, 120)}px`,
      "--dreh": `${rand(360, 1080) * (Math.random() < 0.5 ? -1 : 1)}deg`,
    });
  }

  // Overlay aufräumen, wenn alles fertig ist
  setTimeout(() => layer.remove(), 13000);

  // ---------- Herzen am Ende ----------
  const outro = document.querySelector(".outro");
  if (!outro) return;

  let timer = null;
  function spawnHeart() {
    const size = rand(16, 38);
    const heart = spawn(outro, "heart", {
      left: `${rand(2, 95)}%`,
      fontSize: `${size}px`,
      color: pick(["#c8566b", "#e98a9b", "#d9455f", "#f2a7b4"]),
      "--dauer": `${rand(4, 7)}s`,
      "--sway": `${rand(-50, 50)}px`,
    });
    heart.textContent = "♥";
  }

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !timer) {
      for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 120);
      timer = setInterval(spawnHeart, 1000 / HERZEN_PRO_SEKUNDE);
    } else if (!entry.isIntersecting && timer) {
      clearInterval(timer);
      timer = null;
    }
  }, { threshold: 0.5 }).observe(outro);
})();
