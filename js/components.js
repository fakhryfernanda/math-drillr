// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENTS.JS — Reusable header (navbar + drawer)
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Render the shared navbar and drawer component.
 * @param {Object} config
 * @param {string} config.title       - Text shown in navbar (e.g., "Latihan Soal")
 * @param {string} [config.homeHref]  - Link for navbar title (default "/index.html")
 * @param {Array}  [config.navItems]  - Array of { label, href, active? }
 * @param {string} [config.sectionLabel] - Drawer section label (default "Halaman")
 */
function renderHeader(config) {
  const title       = config.title || "Latihan Soal";
  const homeHref    = config.homeHref || "/index.html";
  const navItems    = config.navItems || [];
  const sectionLabel = config.sectionLabel || "Halaman";

  // Inject navbar + drawer markup
  const headerHTML = `
<nav class="navbar">
  <a href="${homeHref}" class="navbar-title">${title}</a>
  <button class="hamburger" onclick="openDrawer()" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>
</nav>

<div class="drawer-overlay" id="drawer-overlay" onclick="closeDrawer()"></div>
<div class="drawer" id="drawer">
  <div class="drawer-header">
    <span class="drawer-header-title">Navigasi</span>
    <button class="drawer-close" onclick="closeDrawer()">✕</button>
  </div>
  <nav class="drawer-nav" id="drawer-nav"></nav>
</div>`;

  // Insert right after <body> tag
  document.body.insertAdjacentHTML("afterbegin", headerHTML);

  // Populate drawer navigation
  const nav = document.getElementById("drawer-nav");
  if (navItems.length > 0) {
    const label = document.createElement("div");
    label.className = "drawer-nav-section";
    label.textContent = sectionLabel;
    nav.appendChild(label);

    navItems.forEach(item => {
      const a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      if (item.active) a.className = "active";
      nav.appendChild(a);
    });
  }
}

/**
 * Shared drawer open/close logic.
 */
function openDrawer() {
  document.getElementById("drawer").classList.add("open");
  document.getElementById("drawer-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  document.getElementById("drawer").classList.remove("open");
  document.getElementById("drawer-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });
