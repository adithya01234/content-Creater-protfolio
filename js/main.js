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

const THUMBS = [
  {
    title: "Airtel AirFiber — 1 Year Honest Review",
    categoryLabel: "Tech Review Thumbnail",
    tools: ["Photoshop", "Composite", "Telugu Typography"],
    description: "High-impact warrior-themed product review thumbnail with feature badges and bold Telugu & English hierarchy.",
    image: "assets/designs/airtel-airfiber.webp"
  },
  {
    title: "Narasimha Swamy Temple — Bisugirsharif",
    categoryLabel: "Travel & Heritage Thumbnail",
    tools: ["Photoshop", "Color Blend", "Cutout"],
    description: "Vibrant devotional & travel vlog thumbnail balancing subject cutout, temple scenery, and rich golden-hour lighting.",
    image: "assets/designs/narasimha-temple.webp"
  },
  {
    title: "Kesavananda Bharati Case (1973) Explainer",
    categoryLabel: "History & Documentary Thumbnail",
    tools: ["Photoshop", "Story Layout", "Contrast"],
    description: "Dramatic courtroom storytelling thumbnail combining historical monochrome elements, warm lighting, and curiosity-driven headline.",
    image: "assets/designs/kesavananda-case.webp"
  },
  {
    title: "7 Minutes After Death — Brain Science",
    categoryLabel: "Mystery & Science Thumbnail",
    tools: ["Photoshop", "Glow Effects", "CTR Hook"],
    description: "High-curiosity mystery thumbnail using dramatic facial expression, giant yellow focal typography, and hospital backdrop.",
    image: "assets/designs/brain-7-minutes.webp"
  },
  {
    title: "BSNL Network Coverage Check (TRAI)",
    categoryLabel: "Tech Guide Thumbnail",
    tools: ["Canva", "Photoshop", "UI Mockup"],
    description: "Clean informational thumbnail pairing a mobile coverage map mockup, checklist callouts, and bright outdoor contrast.",
    image: "assets/designs/bsnl-network.webp"
  },
  {
    title: "Nehru Zoo Park — Reptile House Vlog",
    categoryLabel: "Adventure & Vlog Thumbnail",
    tools: ["Photoshop", "3D Text", "Subject Cutout"],
    description: "Expressive reaction thumbnail with textured snake-themed lettering and dynamic directional cue for high click-through.",
    image: "assets/designs/nehru-zoo-reptiles.webp"
  }
];

const projectIndexMap = new Map(PROJECTS.map((p, i) => [p.id, i]));
const categoryCardsMap = new Map();
const allCards = [];

const videoGrid = document.getElementById("videoGrid");
const thumbGrid = document.getElementById("thumbGrid");
const filterBar = document.querySelector(".filter-bar");
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalMeta = document.getElementById("modalMeta");

let modalMode = "video";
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

function initThumbs() {
  if (!thumbGrid) return;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < THUMBS.length; i++) {
    const item = THUMBS[i];
    const card = document.createElement("article");
    card.className = "thumb-card";
    card.innerHTML =
      `<button class="thumb-media" type="button" aria-label="View ${item.title}" data-thumb-index="${i}">` +
        `<img src="${item.image}" alt="${item.title}" width="800" height="450" loading="lazy" decoding="async" />` +
        `<span class="thumb-zoom-pill">View Full ↗</span>` +
      `</button>` +
      `<div class="video-body">` +
        `<h3 class="video-title">${item.title}</h3>` +
        `<p class="video-desc">${item.description}</p>` +
        `<div class="video-tags">${item.tools.map((t) => `<span class="badge">${t}</span>`).join("")}</div>` +
      `</div>`;
    frag.appendChild(card);
  }

  thumbGrid.appendChild(frag);
}

function applyFilter(filter) {
  const activeSet = filter === "all" ? null : categoryCardsMap.get(filter);
  for (let i = 0; i < allCards.length; i++) {
    const card = allCards[i];
    card.classList.toggle("is-hidden", activeSet !== null && (!activeSet || !activeSet.has(card)));
  }
}

function openVideoModal(index) {
  modalMode = "video";
  currentIndex = (index + PROJECTS.length) % PROJECTS.length;
  const item = PROJECTS[currentIndex];
  modalImage.hidden = true;
  modalImage.removeAttribute("src");
  modalVideo.hidden = false;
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

function openThumbModal(index) {
  modalMode = "thumb";
  currentIndex = (index + THUMBS.length) % THUMBS.length;
  const item = THUMBS[currentIndex];
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.hidden = true;
  modalImage.hidden = false;
  modalImage.src = item.image;
  modalImage.alt = item.title;
  modalTitle.textContent = item.title;
  modalDesc.textContent = item.description;
  modalMeta.textContent = `${item.categoryLabel} · ${item.tools.join(" / ")}`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function stepModal(delta) {
  if (modalMode === "video") openVideoModal(currentIndex + delta);
  else openThumbModal(currentIndex + delta);
}

function closeModal() {
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  modalImage.removeAttribute("src");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

filterBar?.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filterBar.querySelector(".active")?.classList.remove("active");
  btn.classList.add("active");
  applyFilter(btn.dataset.filter);
});

videoGrid?.addEventListener("click", (e) => {
  const playBtn = e.target.closest("[data-play-index]");
  if (playBtn) openVideoModal(Number(playBtn.dataset.playIndex));
});

thumbGrid?.addEventListener("click", (e) => {
  const thumbBtn = e.target.closest("[data-thumb-index]");
  if (thumbBtn) openThumbModal(Number(thumbBtn.dataset.thumbIndex));
});

document.querySelector("[data-play-id]")?.addEventListener("click", (e) => {
  const idx = projectIndexMap.get(e.currentTarget.dataset.playId);
  if (idx !== undefined) openVideoModal(idx);
});

modal?.addEventListener("click", (e) => {
  if (e.target === modal || e.target.closest("#modalClose")) closeModal();
  else if (e.target.closest("#prevVideoBtn")) stepModal(-1);
  else if (e.target.closest("#nextVideoBtn")) stepModal(1);
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  else if (e.key === "ArrowLeft") stepModal(-1);
  else if (e.key === "ArrowRight") stepModal(1);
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
initThumbs();
