document.title                                        = CONFIG.pageTitle;
document.getElementById("navbarBrand").textContent    = CONFIG.navbarBrand;
document.getElementById("navHome").textContent        = CONFIG.navLinks.home;
document.getElementById("navGames").textContent       = CONFIG.navLinks.games;
document.getElementById("heroHeading").textContent    = CONFIG.heroHeading;
document.getElementById("heroSubtitle").textContent   = CONFIG.heroSubtitle;
document.getElementById("gamesSectionHeading").textContent = CONFIG.gamesSectionHeading;

/**
 * Portfolio Games Loader
 * Dynamically loads games from the games/ folder
 */
const games = CONFIG.games;

/**
 * Load games into the portfolio
 */
function loadGames() {
  const gamesCarousel = document.getElementById("gamesCarousel");

  if (!gamesCarousel) return;

  games.forEach((game, index) => {
    const gameCard = createGameCard(game, index);
    gamesCarousel.appendChild(gameCard);
  });

}

/**
 * Create a game card element
 * @param {Object} game - Game configuration object
 * @param {number} index - Index of the game
 * @returns {HTMLElement} - Game card element
 */
function createGameCard(game, index) {
  const card = document.createElement("div");
  card.className = "game-card";
  card.innerHTML = `
        <div class="game-card-front">
            <img src="${game.icon}" alt="${game.name} icon" class="game-icon">
            <div class="game-name-overlay">${game.name}</div>
        </div>
    `;

  card.addEventListener("click", () => {
    if (game.playables.length === 1) {
      openGameModal(game.playables[0]);
    } else {
      window.location.href = "game.html?id=" + game.id;
    }
  });

  return card;
}

/**
 * Open game modal with iframe
 */
function openGameModal(playable) {
  const modal = document.getElementById("gameModal");
  const iframe = document.getElementById("modalIframe");
  const closeBtn = modal.querySelector(".modal-close");

  iframe.src = playable.path + "index.html";
  iframe.title = playable.name;
  modal.style.display = "block";

  // Close modal when clicking close button
  closeBtn.onclick = () => closeGameModal();

  // Close modal when clicking outside
  modal.onclick = (e) => {
    if (e.target === modal) {
      closeGameModal();
    }
  };

  // Close modal on Escape key
  document.addEventListener("keydown", handleEscape);
  function handleEscape(e) {
    if (e.key === "Escape") {
      closeGameModal();
      document.removeEventListener("keydown", handleEscape);
    }
  }
}

/**
 * Close game modal
 */
function closeGameModal() {
  const modal = document.getElementById("gameModal");
  const iframe = document.getElementById("modalIframe");

  modal.style.display = "none";
  iframe.src = ""; // Stop the game
}


/**
 * Update active nav link based on scroll position
 */
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

/**
 * Smooth scroll for navigation links
 */
function setupSmoothScroll() {
  const navbarHeight = 76;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const href = this.getAttribute("href");

      const target = document.querySelector(href);
      if (target) {
        const targetPosition = target.offsetTop - navbarHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

/**
 * Initialize portfolio when DOM is loaded
 */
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

document.addEventListener("DOMContentLoaded", function () {
  loadGames();
  setupSmoothScroll();
  updateActiveNavLink();
  setupThemeToggle();
  window.addEventListener("scroll", updateActiveNavLink);
});
