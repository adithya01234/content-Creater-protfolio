const projects = [
  {
    id: "creator-intro",
    title: '"Who I\'m?" — Creator Intro Reel',
    category: "reels",
    categoryLabel: "Creator Intro",
    orientation: "landscape",
    duration: "0:13",
    tools: ["CapCut", "Depth Masking", "Color Grade"],
    description:
      "Fast-paced outdoor introduction reel featuring behind-subject kinetic typography, clean framing, and crisp pacing.",
    video: "assets/videos/creator-intro.mp4",
    thumb: "assets/thumbnails/clip-0524.jpg"
  },
  {
    id: "last-journey",
    title: '"Last Journey" — Sunrise Train Travel Reel',
    category: "reels",
    categoryLabel: "Travel & Reels",
    orientation: "portrait",
    duration: "0:42",
    tools: ["CapCut", "Story Hook", "Warm Grade"],
    description:
      "Starts with a 5:18 AM alarm hook and transitions into golden-hour train window B-roll synced to emotional pacing.",
    video: "assets/videos/last-journey.mp4",
    thumb: "assets/thumbnails/last-journey.jpg"
  },
  {
    id: "intouchcx-vlog",
    title: "IntouchCX Interview Day Vlog",
    category: "vlogs",
    categoryLabel: "Vlog & Storytelling",
    orientation: "portrait",
    duration: "0:59",
    tools: ["Antigravity AI", "Premiere Pro", "Audio Cleanup"],
    description:
      "Real-world street vlog documenting an interview day journey with tight story cuts, dialogue clarity, and natural energy.",
    video: "assets/videos/intouchcx-vlog.mp4",
    thumb: "assets/thumbnails/intouchcx-vlog.jpg"
  },
  {
    id: "krishna-vfx",
    title: "3D Screen-Break Hand Reach VFX Edit",
    category: "vfx",
    categoryLabel: "VFX & Creative Edit",
    orientation: "portrait",
    duration: "0:16",
    tools: ["CapCut", "Compositing", "Masking"],
    description:
      "Creative visual-effects short blending physical camera framing with a layered hand-reach transition emerging from the laptop screen.",
    video: "assets/videos/krishna-vfx-edit.mp4",
    thumb: "assets/thumbnails/clip-0510.jpg"
  },
  {
    id: "saddula-bathukamma",
    title: "Saddula Bathukamma Celebrations — Home Vlog",
    category: "culture",
    categoryLabel: "Culture & Lifestyle",
    orientation: "portrait",
    duration: "0:54",
    tools: ["YouTube Shorts", "Storytelling", "Color Tone"],
    description:
      "Warm family festival short capturing traditional floral Bathukamma crafting, celebrations, and vibrant cultural detail.",
    video: "assets/videos/saddula-bathukamma.mp4",
    thumb: "assets/thumbnails/saddula-bathukamma.jpg"
  },
  {
    id: "manthani-temple",
    title: "Ancient Shiva Temple, Manthani — Heritage Short",
    category: "culture",
    categoryLabel: "Heritage & Travel",
    orientation: "portrait",
    duration: "1:01",
    tools: ["DSLR / Mobile", "Sound Design", "YouTube Shorts"],
    description:
      "Atmospheric heritage short exploring the centuries-old Sri Shaileshwara Siddheshwara Temple architecture and sanctum.",
    video: "assets/videos/manthani-temple.mp4",
    thumb: "assets/thumbnails/manthani-temple.jpg"
  }
];

const videoGrid = document.getElementById("videoGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalMeta = document.getElementById("modalMeta");
const modalClose = document.getElementById("modalClose");
const prevVideoBtn = document.getElementById("prevVideoBtn");
const nextVideoBtn = document.getElementById("nextVideoBtn");

let currentIndex = 0;

function renderProjects(filter = "all") {
  if (!videoGrid) return;
  videoGrid.innerHTML = "";

  projects.forEach((item, index) => {
    const matches = filter === "all" || item.category === filter;
    const card = document.createElement("article");
    card.className = `video-card${matches ? "" : " is-hidden"}`;
    card.dataset.orientation = item.orientation;
    card.innerHTML = `
      <div class="video-thumb">
        <div class="video-badges-top">
          <span class="pill-dark">${item.categoryLabel}</span>
          <span class="pill-dark">${item.duration}</span>
        </div>
        <img src="${item.thumb}" alt="${item.title}" loading="lazy" />
        <button class="play-overlay" type="button" aria-label="Play ${item.title}" data-index="${index}">
          <span class="play-btn-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z"></path>
            </svg>
          </span>
        </button>
      </div>
      <div class="video-body">
        <h3 class="video-title">${item.title}</h3>
        <p class="video-desc">${item.description}</p>
        <div class="video-tags">
          ${item.tools.map((tool) => `<span class="badge">${tool}</span>`).join("")}
        </div>
      </div>
    `;
    videoGrid.appendChild(card);
  });

  videoGrid.querySelectorAll(".play-overlay").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(Number(btn.dataset.index));
    });
  });
}

function openModal(index) {
  currentIndex = (index + projects.length) % projects.length;
  const item = projects[currentIndex];
  modalTitle.textContent = item.title;
  modalDesc.textContent = item.description;
  modalMeta.textContent = `${item.categoryLabel} · ${item.duration} · ${item.tools.join(" / ")}`;
  modalVideo.src = item.video;
  modalVideo.poster = item.thumb;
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

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

document.querySelectorAll("[data-play-id]").forEach((el) => {
  el.addEventListener("click", () => {
    const idx = projects.findIndex((p) => p.id === el.dataset.playId);
    if (idx >= 0) openModal(idx);
  });
});

modalClose?.addEventListener("click", closeModal);
prevVideoBtn?.addEventListener("click", () => openModal(currentIndex - 1));
nextVideoBtn?.addEventListener("click", () => openModal(currentIndex + 1));

modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") openModal(currentIndex - 1);
  if (e.key === "ArrowRight") openModal(currentIndex + 1);
});

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Copy email helper
const copyEmailBtn = document.getElementById("copyEmailBtn");
copyEmailBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("adithyaajay952@gmail.com");
    copyEmailBtn.textContent = "Copied!";
    setTimeout(() => {
      copyEmailBtn.textContent = "Copy";
    }, 1800);
  } catch {
    copyEmailBtn.textContent = "adithyaajay952@gmail.com";
  }
});

renderProjects("all");
