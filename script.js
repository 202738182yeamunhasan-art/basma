/* =====================================================================
   🎬  PASTE YOUR VIDEO LINK HERE  🎬
   ---------------------------------------------------------------------
   Put the link between the quotes, save, and push to GitHub.
   Works with:
     • YouTube   e.g. https://youtu.be/XXXXXXXX  or  https://www.youtube.com/watch?v=XXXXXXXX
     • Google Drive (file shared as "Anyone with the link")
                 e.g. https://drive.google.com/file/d/XXXXXXXX/view?usp=sharing
     • Vimeo     e.g. https://vimeo.com/123456789
     • A direct video file, e.g. video/song.mp4 (a file in this folder) or https://…/song.mp4
   Leave it empty ("") to show the "coming soon" card.
   ===================================================================== */
const VIDEO_URL = "https://youtu.be/EY72SIVwvWk";


/* ---------------------------------------------------------------------
   Nothing below needs editing.
   --------------------------------------------------------------------- */
function toEmbed(url) {
  url = (url || "").trim();
  if (!url) return null;
  let m;
  if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/)))
    return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0&playsinline=1` };
  if ((m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]{10,})/)))
    return { type: "iframe", src: `https://drive.google.com/file/d/${m[1]}/preview` };
  if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
    return { type: "iframe", src: `https://player.vimeo.com/video/${m[1]}` };
  if (/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(url))
    return { type: "video", src: url };
  return { type: "iframe", src: url };
}

(function setupVideo() {
  const box = document.getElementById("video-box");
  const e = toEmbed(VIDEO_URL);
  if (!box || !e) return;
  box.innerHTML = "";
  if (e.type === "video") {
    const v = document.createElement("video");
    v.src = e.src; v.controls = true; v.playsInline = true; v.preload = "metadata";
    box.appendChild(v);
  } else {
    const f = document.createElement("iframe");
    f.src = e.src;
    f.title = "A song for Basma";
    f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    f.loading = "lazy";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    box.appendChild(f);
  }
  const a = document.createElement("a");
  a.href = VIDEO_URL.trim(); a.target = "_blank"; a.rel = "noopener";
  a.className = "watch-link"; a.textContent = "watch it on YouTube ♥";
  if (!/youtu/.test(VIDEO_URL)) a.textContent = "open the video ♥";
  box.closest(".video-frame").after(a);
})();

/* reveal on scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* lightbox */
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
document.querySelectorAll("[data-full]").forEach((el) => {
  el.addEventListener("click", () => {
    const img = el.querySelector("img");
    lbImg.src = el.dataset.full; lbImg.alt = img ? img.alt : "";
    lb.hidden = false;
  });
});
lb.addEventListener("click", () => { lb.hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });

/* a few floating hearts when the page opens, and on every tap of the big heart */
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const layer = document.querySelector(".floating-hearts");
function hearts(n) {
  if (reduce) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.textContent = Math.random() < 0.8 ? "♥" : "♡";
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = 14 + Math.random() * 22 + "px";
    s.style.animationDuration = 6 + Math.random() * 6 + "s";
    s.style.animationDelay = Math.random() * 3 + "s";
    layer.appendChild(s);
    setTimeout(() => s.remove(), 16000);
  }
}

document.querySelectorAll(".end-heart, .letter-heart").forEach((h) => {
  h.style.cursor = "pointer";
  h.addEventListener("click", () => hearts(20));
});

/* ---------- v2: opening envelope ---------- */
const intro = document.getElementById("intro");
const env = document.getElementById("open-env");
function openEnvelope() {
  if (env.classList.contains("open")) return;
  env.classList.add("open");
  intro.classList.add("open");
  setTimeout(() => { document.body.classList.remove("locked"); hearts(26); }, 1300);
  setTimeout(() => intro.remove(), 2200);
}
env.addEventListener("click", openEnvelope);
if (location.hash && location.hash !== "#top") openEnvelope();

/* ---------- v2: flip cards ---------- */
document.querySelectorAll(".card").forEach((c) => {
  c.addEventListener("click", (e) => {
    c.classList.toggle("flipped");
    if (c.classList.contains("flipped")) burst(e.clientX, e.clientY, 8);
  });
});

/* ---------- v2: gentle parallax on the first screen ---------- */
if (!reduce) {
  const layers = [...document.querySelectorAll("[data-depth]")];
  layers.forEach((l) => l.style.setProperty("--d", l.dataset.depth));
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = Math.min(window.scrollY, 1400);
      layers.forEach((l) => l.style.setProperty("--sy", y));
      ticking = false;
    });
  }, { passive: true });
}

/* ---------- v2: falling petals ---------- */
if (!reduce) {
  const petals = document.querySelector(".petals");
  const colors = ["#c86a4f", "#d9a08a", "#b5492f", "#e8bfae"];
  const n = window.innerWidth < 600 ? 9 : 16;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i");
    p.style.left = Math.random() * 100 + "vw";
    p.style.setProperty("--s", 8 + Math.random() * 10 + "px");
    p.style.setProperty("--c", colors[i % colors.length]);
    p.style.setProperty("--t", 11 + Math.random() * 10 + "s");
    p.style.setProperty("--dl", -Math.random() * 20 + "s");
    petals.appendChild(p);
  }
}

/* ---------- v2: little hearts follow the mouse / pop on tap ---------- */
function burst(x, y, n) {
  if (reduce) return;
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "trail"; h.textContent = "♥";
    h.style.left = x - 6 + "px"; h.style.top = y - 10 + "px";
    h.style.setProperty("--tx", (Math.random() - 0.5) * 80 + "px");
    h.style.fontSize = 10 + Math.random() * 14 + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1100);
  }
}
let lastTrail = 0;
window.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  const now = performance.now();
  if (now - lastTrail < 70) return;
  lastTrail = now; burst(e.clientX, e.clientY, 1);
});
window.addEventListener("pointerdown", (e) => {
  if (e.pointerType !== "mouse" && !e.target.closest(".card")) burst(e.clientX, e.clientY, 5);
});
