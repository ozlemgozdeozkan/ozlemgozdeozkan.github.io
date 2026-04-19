document.getElementById("navbarBrand").textContent = CONFIG.navbarBrand;
document.title = CONFIG.pageTitle;

const params = new URLSearchParams(window.location.search);
const gameId = params.get("id");
const game = CONFIG.games.find((g) => g.id === gameId);

if (!game) {
  window.location.href = "index.html#games";
}

document.getElementById("gameDetailHeading").textContent = game.name;

function loadPlayables() {
  const grid = document.getElementById("playablesGrid");
  game.playables.forEach((playable) => {
    const card = document.createElement("div");
    card.className = "game-card";
    const previewSrc = playable.path + "preview.png";
    card.innerHTML = `
      <div class="game-card-front">
        <img src="${previewSrc}" alt="${playable.name}" class="game-icon">
        <div class="game-name-overlay">${playable.name}</div>
      </div>
    `;
    card.addEventListener("click", () => openGameModal(playable));
    grid.appendChild(card);
  });
}

function openGameModal(playable) {
  const modal = document.getElementById("gameModal");
  const iframe = document.getElementById("modalIframe");
  const closeBtn = modal.querySelector(".modal-close");

  iframe.src = playable.path + "index.html";
  iframe.title = playable.name;
  modal.style.display = "block";

  closeBtn.onclick = () => closeGameModal();
  modal.onclick = (e) => {
    if (e.target === modal) closeGameModal();
  };

  document.addEventListener("keydown", handleEscape);
  function handleEscape(e) {
    if (e.key === "Escape") {
      closeGameModal();
      document.removeEventListener("keydown", handleEscape);
    }
  }
}

function closeGameModal() {
  const modal = document.getElementById("gameModal");
  const iframe = document.getElementById("modalIframe");
  modal.style.display = "none";
  iframe.src = "";
}

function setupThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;

  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
    btn.textContent = "☀️";
  }

  btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    btn.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadPlayables();
  setupThemeToggle();
});
