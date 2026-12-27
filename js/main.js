const PROJECTS = [
  {
    id: "creator-intro",
    title: '"Who I\'m?" — Creator Intro Reel',
    category: "reels",
    categoryLabel: "Creator Intro",
    duration: "0:13",
    tools: ["CapCut", "Depth Masking", "Color Grade"],
    description: "Fast-paced outdoor introduction reel featuring behind-subject kinetic typography, clean framing, and crisp pacing.",
    video: "assets/videos/creator-intro.mp4",
    thumb: "assets/thumbnails/clip-0524.webp"
  },
  {
    id: "last-journey",
    title: '"Last Journey" — Sunrise Train Travel Reel',
    category: "reels",
    categoryLabel: "Travel & Reels",
    duration: "0:42",
    tools: ["CapCut", "Story Hook", "Warm Grade"],
    description: "Starts with a 5:18 AM alarm hook and transitions into golden-hour train window B-roll synced to emotional pacing.",
    video: "assets/videos/last-journey.mp4",
    thumb: "assets/thumbnails/last-journey.webp"
  },
  {
    id: "intouchcx-vlog",
    title: "IntouchCX Interview Day Vlog",
    category: "vlogs",
    categoryLabel: "Vlog & Storytelling",
    duration: "0:59",
    tools: ["Antigravity AI", "Premiere Pro", "Audio Cleanup"],
    description: "Real-world street vlog documenting an interview day journey with tight story cuts, dialogue clarity, and natural energy.",
    video: "assets/videos/intouchcx-vlog.mp4",
    thumb: "assets/thumbnails/intouchcx-vlog.webp"
  },
  {
    id: "krishna-vfx",
    title: "3D Screen-Break Hand Reach VFX Edit",
    category: "vfx",
    categoryLabel: "VFX & Creative Edit",
    duration: "0:16",
    tools: ["CapCut", "Compositing", "Masking"],
    description: "Creative visual-effects short blending physical camera framing with a layered hand-reach transition emerging from the laptop screen.",
    video: "assets/videos/krishna-vfx-edit.mp4",
    thumb: "assets/thumbnails/clip-0510.webp"
  },
  {
    id: "saddula-bathukamma",
    title: "Saddula Bathukamma Celebrations — Home Vlog",
    category: "culture",
    categoryLabel: "Culture & Lifestyle",
    duration: "0:54",
    tools: ["YouTube Shorts", "Storytelling", "Color Tone"],
    description: "Warm family festival short capturing traditional floral Bathukamma crafting, celebrations, and vibrant cultural detail.",
    video: "assets/videos/saddula-bathukamma.mp4",
    thumb: "assets/thumbnails/saddula-bathukamma.webp"
  },
  {
    id: "manthani-temple",
    title: "Ancient Shiva Temple, Manthani — Heritage Short",
    category: "culture",
    categoryLabel: "Heritage & Travel",
    duration: "1:01",
    tools: ["DSLR / Mobile", "Sound Design", "YouTube Shorts"],
    description: "Atmospheric heritage short exploring the centuries-old Sri Shaileshwara Siddheshwara Temple architecture and sanctum.",
    video: "assets/videos/manthani-temple.mp4",
    thumb: "assets/thumbnails/manthani-temple.webp"
  }
];

// O(1) lookup structures: id -> index & category -> Set of card DOM nodes
const projectIndexMap = new Map(PROJECTS.map((p, i) => [p.id, i]));
const categoryCardsMap = new Map();
const allCards = [];

const videoGrid = document.getElementById("videoGrid");
const filterBar = document.querySelector(".filter-bar");
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalMeta = document.getElementById("modalMeta");

let currentIndex = 0;

function initGrid() {
  if (!videoGrid) return;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < PROJECTS.length; i++) {
    const item = PROJECTS[i];
    const card = document.createElement("article");
    card.className = "video-card";
    card.innerHTML =
      `<div class="video-thumb">` +
        `<div class="video-badges-top"><span class="pill-dark">${item.categoryLabel}</span><span class="pill-dark">${item.duration}</span></div>` +
        `<img src="${item.thumb}" alt="${item.title}" width="540" height="720" loading="lazy" decoding="async" />` +
        `<button class="play-overlay" type="button" aria-label="Play ${item.title}" data-play-index="${i}">` +
          `<span class="play-btn-circle"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>` +
        `</button>` +
      `</div>` +
      `<div class="video-body">` +
        `<h3 class="video-title">${item.title}</h3>` +
        `<p class="video-desc">${item.description}</p>` +
        `<div class="video-tags">${item.tools.map((t) => `<span class="badge">${t}</span>`).join("")}</div>` +
      `</div>`;

    allCards.push(card);
    let bucket = categoryCardsMap.get(item.category);
    if (!bucket) {
      bucket = new Set();
      categoryCardsMap.set(item.category, bucket);
    }
    bucket.add(card);
    frag.appendChild(card);
  }

  videoGrid.appendChild(frag);
}

function applyFilter(filter) {
  const activeSet = filter === "all" ? null : categoryCardsMap.get(filter);
  for (let i = 0; i < allCards.length; i++) {
    const card = allCards[i];
    card.classList.toggle("is-hidden", activeSet !== null && (!activeSet || !activeSet.has(card)));
  }
}

function openModal(index) {
  currentIndex = (index + PROJECTS.length) % PROJECTS.length;
  const item = PROJECTS[currentIndex];
  modalTitle.textContent = item.title;
  modalDesc.textContent = item.description;
  modalMeta.textContent = `${item.categoryLabel} · ${item.duration} · ${item.tools.join(" / ")}`;
  modalVideo.poster = item.thumb;
  modalVideo.src = item.video;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalVideo.play().catch(() => {});
}

function closeModal() {
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Single delegated click listeners (minimal memory & fast interaction)
filterBar?.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filterBar.querySelector(".active")?.classList.remove("active");
  btn.classList.add("active");
  applyFilter(btn.dataset.filter);
});

videoGrid?.addEventListener("click", (e) => {
  const playBtn = e.target.closest("[data-play-index]");
  if (playBtn) openModal(Number(playBtn.dataset.playIndex));
});

document.querySelector("[data-play-id]")?.addEventListener("click", (e) => {
  const idx = projectIndexMap.get(e.currentTarget.dataset.playId);
  if (idx !== undefined) openModal(idx);
});

modal?.addEventListener("click", (e) => {
  if (e.target === modal || e.target.closest("#modalClose")) closeModal();
  else if (e.target.closest("#prevVideoBtn")) openModal(currentIndex - 1);
  else if (e.target.closest("#nextVideoBtn")) openModal(currentIndex + 1);
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  else if (e.key === "ArrowLeft") openModal(currentIndex - 1);
  else if (e.key === "ArrowRight") openModal(currentIndex + 1);
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks?.addEventListener("click", (e) => {
  if (e.target.tagName === "A") navLinks.classList.remove("open");
});

const copyEmailBtn = document.getElementById("copyEmailBtn");
copyEmailBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("adithyaajay952@gmail.com");
    copyEmailBtn.textContent = "Copied!";
    setTimeout(() => { copyEmailBtn.textContent = "Copy"; }, 1800);
  } catch {
    copyEmailBtn.textContent = "adithyaajay952@gmail.com";
  }
});

initGrid();
