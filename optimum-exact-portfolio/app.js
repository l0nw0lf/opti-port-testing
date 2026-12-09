const builds = [{"name": "Optimum racing", "category": "Game", "url": "https://apex-launchpad-cikd.vercel.app/", "image": "assets/builds/optimum-racing.png"}, {"name": "Optimum cross words", "category": "Event Game", "url": "https://optimum-words-uffv.vercel.app/", "image": "assets/builds/optimum-cross-words.png"}, {"name": "Optimum run", "category": "Game", "url": "https://optimum-runn.vercel.app/", "image": "assets/builds/optimum-run.png"}, {"name": "Optimum maze", "category": "Game", "url": "https://optimum-maze-75ta.vercel.app/", "image": "assets/builds/optimum-maze.png"}, {"name": "Optimum vault", "category": "Game", "url": "https://optimum-vault.vercel.app/", "image": "assets/builds/optimum-vault.png"}, {"name": "Community card gen", "category": "Tool", "url": "https://optimum-licence.vercel.app/", "image": "assets/builds/community-card-gen.png"}, {"name": "Ion wake", "category": "Game", "url": "https://lark-raven.grok.me/", "image": "assets/builds/ion-wake.png"}, {"name": "Flux", "category": "Tool", "url": "https://optimum-flux-guide.lovable.app/chat", "image": "assets/builds/flux.png"}, {"name": "Flip and match", "category": "Game", "url": "https://optimum-mem-match.lovable.app/", "image": "assets/builds/flip-and-match.png"}, {"name": "PFP art studio", "category": "Tool", "url": "https://pfp-art-studio.lovable.app/", "image": "assets/builds/pfp-art-studio.png"}, {"name": "Optimum speed run", "category": "Game", "url": "https://ultra-pulse.lovable.app/", "image": "assets/builds/optimum-speed-run.png"}];
const artworks = [{"image": "assets/artworks/art-7.webp", "alt": "Optimum artwork 7"}, {"image": "assets/artworks/art-20.webp", "alt": "Optimum artwork 20"}, {"image": "assets/artworks/art-13.webp", "alt": "Optimum artwork 13"}, {"image": "assets/artworks/art-21.webp", "alt": "Optimum artwork 21"}, {"image": "assets/artworks/art-22.webp", "alt": "Optimum artwork 22"}, {"image": "assets/artworks/art-29.webp", "alt": "Optimum artwork 29"}, {"image": "assets/artworks/art-23.webp", "alt": "Optimum artwork 23"}, {"image": "assets/artworks/art-3.webp", "alt": "Optimum artwork 3"}, {"image": "assets/artworks/art-14.webp", "alt": "Optimum artwork 14"}, {"image": "assets/artworks/art-15.webp", "alt": "Optimum artwork 15"}, {"image": "assets/artworks/art-24.webp", "alt": "Optimum artwork 24"}, {"image": "assets/artworks/art-5.webp", "alt": "Optimum artwork 5"}, {"image": "assets/artworks/art-10.webp", "alt": "Optimum artwork 10"}, {"image": "assets/artworks/art-4.webp", "alt": "Optimum artwork 4"}, {"image": "assets/artworks/art-2.webp", "alt": "Optimum artwork 2"}, {"image": "assets/artworks/art-17.webp", "alt": "Optimum artwork 17"}, {"image": "assets/artworks/art-25.webp", "alt": "Optimum artwork 25"}, {"image": "assets/artworks/art-19.webp", "alt": "Optimum artwork 19"}, {"image": "assets/artworks/art-28.webp", "alt": "Optimum artwork 28"}, {"image": "assets/artworks/art-18.webp", "alt": "Optimum artwork 18"}, {"image": "assets/artworks/art-8.webp", "alt": "Optimum artwork 8"}, {"image": "assets/artworks/art-9.webp", "alt": "Optimum artwork 9"}, {"image": "assets/artworks/art-11.webp", "alt": "Optimum artwork 11"}, {"image": "assets/artworks/art-1.webp", "alt": "Optimum artwork 1"}, {"image": "assets/artworks/art-26.webp", "alt": "Optimum artwork 26"}, {"image": "assets/artworks/art-27.webp", "alt": "Optimum artwork 27"}, {"image": "assets/artworks/art-12.webp", "alt": "Optimum artwork 12"}, {"image": "assets/artworks/art-6.webp", "alt": "Optimum artwork 6"}, {"image": "assets/artworks/art-16.webp", "alt": "Optimum artwork 16"}];

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.textContent = "☰";
}));
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
  }), { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach(section => observer.observe(section));
}

function buildCard(project) {
  const a = document.createElement("a");
  a.className = "build-card";
  a.href = project.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  const thumb = document.createElement("div"); thumb.className = "thumb";
  const img = document.createElement("img"); img.src = project.image; img.alt = `${project.name} preview`; img.loading = "lazy";
  const tag = document.createElement("span"); tag.className = "tag tag-yellow"; tag.textContent = project.category;
  thumb.append(img, tag);
  const info = document.createElement("div"); info.className = "card-info";
  const title = document.createElement("strong"); title.textContent = project.name;
  const small = document.createElement("small"); small.textContent = `Open ${project.category.toLowerCase()}`;
  const arrow = document.createElement("span"); arrow.className = "round-arrow"; arrow.textContent = "➜";
  info.append(title, small, arrow); a.append(thumb, info); return a;
}
const featuredBuilds = document.querySelector("#build-card-list");
const allBuilds = document.querySelector("#all-build-card-list");
builds.slice(0, 3).forEach(p => featuredBuilds?.append(buildCard(p)));
builds.forEach(p => allBuilds?.append(buildCard(p)));

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
let currentArt = 0;
function showArt(index) {
  currentArt = (index + artworks.length) % artworks.length;
  lightboxImage.src = artworks[currentArt].image;
  lightboxImage.alt = artworks[currentArt].alt;
}
function closeArt() { lightbox.hidden = true; document.body.style.overflow = ""; }
function artTile(item, index, featured=false) {
  const button = document.createElement("button");
  button.className = `art-tile${featured && index === 0 ? " art-tall" : ""}`;
  button.type = "button"; button.setAttribute("aria-label", `Open ${item.alt}`);
  button.dataset.artIndex = String(index);
  const img = document.createElement("img"); img.src = item.image; img.alt = item.alt; img.loading = "lazy";
  button.append(img);
  button.addEventListener("click", () => { showArt(index); lightbox.hidden = false; document.body.style.overflow = "hidden"; });
  return button;
}
const featuredArt = document.querySelector("#featured-art-grid");
const allArt = document.querySelector("#all-art-grid");
artworks.slice(0, 4).forEach((item, i) => featuredArt?.append(artTile(item, i, true)));
artworks.forEach((item, i) => allArt?.append(artTile(item, i)));
lightbox.querySelector(".lightbox-close").addEventListener("click", closeArt);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showArt(currentArt - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showArt(currentArt + 1));
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeArt(); });
document.addEventListener("keydown", e => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeArt();
  if (e.key === "ArrowLeft") showArt(currentArt - 1);
  if (e.key === "ArrowRight") showArt(currentArt + 1);
});
