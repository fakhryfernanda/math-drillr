// ═══════════════════════════════════════════════════════════════════════════════
// MAIN.JS — Shared functions for SNBT quiz application
// ═══════════════════════════════════════════════════════════════════════════════

document.title = CONFIG.judul;
document.getElementById("navbar-title").textContent  = CONFIG.website;
document.getElementById("header-topic").textContent  = CONFIG.topik;
document.getElementById("header-sub").textContent    = CONFIG.subtopik;

(function() {
  const nav = document.getElementById("drawer-nav");
  if (!CONFIG.nav || CONFIG.nav.length === 0) return;
  const label = document.createElement("div");
  label.className = "drawer-nav-section";
  label.textContent = "Halaman";
  nav.appendChild(label);
  CONFIG.nav.forEach(item => {
    const a = document.createElement("a");
    a.href = item.href;
    a.textContent = item.label;
    if (item.active) a.className = "active";
    nav.appendChild(a);
  });
})();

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

const KATEX_OPTS = {
  delimiters: [
    { left: "$$", right: "$$", display: true },
    { left: "$",  right: "$",  display: false },
  ],
  throwOnError: false,
};

let activeFilter = "Semua";

function getKategori() {
  return ["Semua", ...Array.from(new Set(soalData.map(s => s.kategori)))];
}

function renderFilters() {
  const el = document.getElementById("filter-pills");
  el.innerHTML = "";
  getKategori().forEach(k => {
    const btn = document.createElement("button");
    btn.className = "filter-pill" + (k === activeFilter ? " active" : "");
    btn.textContent = k;
    btn.onclick = () => { activeFilter = k; renderFilters(); applyFilter(); updateCount(); };
    el.appendChild(btn);
  });
}

function applyFilter() {
  document.querySelectorAll(".soal-card").forEach(card => {
    card.classList.toggle("hidden", activeFilter !== "Semua" && card.dataset.kategori !== activeFilter);
  });
  const section = document.getElementById("pembahasan-section");
  if (section.classList.contains("open")) applyPembahasanFilter();
}

function updateCount() {
  const n = activeFilter === "Semua"
    ? soalData.length
    : soalData.filter(s => s.kategori === activeFilter).length;
  document.getElementById("soal-count-display").textContent = n + " Butir";
}

function renderSoal() {
  const list = document.getElementById("soal-list");
  list.innerHTML = "";
  soalData.forEach(s => {
    const card = document.createElement("div");
    card.className = "soal-card";
    card.dataset.kategori = s.kategori;
    card.id = "soal-" + s.id;
    card.innerHTML = `
      <div class="card-header">
        <span class="badge-nomor">${s.id}</span>
        <span class="badge-kategori">${s.kategori}</span>
      </div>
      <div class="soal-text"${s.soalIsHtml ? ' style="white-space:normal"' : ''}>${s.soal}</div>
      ${s.tabel ? `
      <table class="soal-table">
        <thead><tr><th>P</th><th>Q</th></tr></thead>
        <tbody><tr><td>${s.tabel.P}</td><td>${s.tabel.Q}</td></tr></tbody>
      </table>` : ""}
      <div class="options-grid${s.opsi.length === 5 ? " has-five" : ""}">
        ${s.opsi.map((o, i) => `
          <div class="option-item" onclick="selectOption(${s.id}, ${i})">
            <span class="option-letter">${o.huruf}</span>
            <span class="option-text">${o.teks}</span>
          </div>`).join("")}
      </div>`;
    list.appendChild(card);
  });
}

function selectOption(soalId, idx) {
  document.querySelectorAll(`#soal-${soalId} .option-item`).forEach((el, i) => {
    el.classList.toggle("selected", i === idx);
  });
}

function renderPembahasan() {
  const list = document.getElementById("pembahasan-list");
  list.innerHTML = "";
  soalData.forEach(s => {
    const item = document.createElement("div");
    item.className = "pembahasan-item";
    item.dataset.kategori = s.kategori;
    item.id = "pb-" + s.id;
    item.innerHTML = `
      <div class="pb-header">
        <span class="badge-nomor">${s.id}</span>
        <span class="badge-kategori">${s.kategori}</span>
      </div>
      <hr class="pb-divider">
      <div class="pb-soal-box"${s.soalIsHtml ? ' style="white-space:normal"' : ''}>${s.soal}</div>
      <div class="pb-jawaban-row">
        <span class="pb-jawaban-label">Jawaban:</span>
        <span class="pb-jawaban-badge">${s.opsi[s.jawaban].huruf}. ${s.opsi[s.jawaban].teks}</span>
      </div>
      <div class="pb-konten">
        <div class="pb-konten-header">Pembahasan:</div>
        <div class="pb-konten-body">${s.pembahasan.langkah}</div>
      </div>`;
    list.appendChild(item);
  });
}

function applyPembahasanFilter() {
  document.querySelectorAll(".pembahasan-item").forEach(item => {
    item.style.display = (activeFilter === "Semua" || item.dataset.kategori === activeFilter) ? "" : "none";
  });
}

function updatePembahasanTOC(isOpen) {
  const pembahasanNav = document.getElementById("toc-pembahasan");
  if (!pembahasanNav) return;
  
  pembahasanNav.innerHTML = "";
  
  if (!isOpen) {
    // Closed state: single link to toggle button
    const link = document.createElement("a");
    link.href = "#toggle-btn";
    link.textContent = "Lihat Pembahasan";
    link.dataset.target = "toggle-btn";
    link.addEventListener("click", handleTOCClick);
    pembahasanNav.appendChild(link);
  } else {
    // Open state: numbered links to each pembahasan item
    soalData.forEach(s => {
      const link = document.createElement("a");
      link.href = `#pb-${s.id}`;
      link.textContent = s.id;
      link.dataset.target = `pb-${s.id}`;
      link.addEventListener("click", handleTOCClick);
      pembahasanNav.appendChild(link);
    });
  }
}

function togglePembahasan() {
  const section = document.getElementById("pembahasan-section");
  const btn     = document.getElementById("toggle-btn");
  const isOpen  = section.classList.toggle("open");
  if (isOpen) {
    renderPembahasan();
    renderMathInElement(section, KATEX_OPTS);
    applyPembahasanFilter();
    
    // Initialize pembahasan observer after items are in DOM
    initPembahasanObserver();
    
    btn.querySelector(".toggle-btn-icon").textContent  = "🔒";
    btn.querySelector(".toggle-btn-title").textContent = "Tutup Pembahasan";
    btn.querySelector(".toggle-btn-sub").textContent   = "Klik untuk menyembunyikan pembahasan";
  } else {
    // Disconnect pembahasan observer when closing
    if (pembahasanObserver) {
      pembahasanObserver.disconnect();
      pembahasanObserver = null;
    }
    
    btn.querySelector(".toggle-btn-icon").textContent  = "🔑";
    btn.querySelector(".toggle-btn-title").textContent = "Buka Kunci Jawaban & Pembahasan";
    btn.querySelector(".toggle-btn-sub").textContent   = "Klik untuk melihat pembahasan lengkap setiap soal";
  }
  // Hook: Update ToC pembahasan section
  updatePembahasanTOC(isOpen);
}

// ═══════════════════════════════════════════════════════════════════════════════
// TABLE OF CONTENTS (TOC) SIDEBAR
// ═══════════════════════════════════════════════════════════════════════════════

function renderTOC() {
  const soalNav = document.getElementById("toc-soal");
  const pembahasanNav = document.getElementById("toc-pembahasan");
  
  if (!soalNav || !pembahasanNav) return; // ToC not present
  
  soalNav.innerHTML = "";
  
  // Generate soal links
  soalData.forEach((s) => {
    const link = document.createElement("a");
    link.href = `#soal-${s.id}`;
    link.textContent = s.id;
    link.dataset.target = `soal-${s.id}`;
    link.addEventListener("click", handleTOCClick);
    soalNav.appendChild(link);
  });
  
  // Initialize pembahasan section in closed state
  updatePembahasanTOC(false);
}

function handleTOCClick(e) {
  e.preventDefault();
  const targetId = e.currentTarget.dataset.target;
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    const navbarHeight = 48;
    const headerHeight = 70; // Approximate header height
    const offset = navbarHeight + headerHeight + 20;
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
}

let soalObserver = null;
let pembahasanObserver = null;

function initTOCObserver() {
  if (soalObserver) soalObserver.disconnect();
  
  const options = {
    root: null,
    rootMargin: '-150px 0px -50% 0px',
    threshold: 0
  };
  
  soalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        const link = document.querySelector(`.toc-links a[data-target="${id}"]`);
        if (link) {
          document.querySelectorAll('.toc-links a.active').forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }, options);
  
  // Observe all soal cards only
  document.querySelectorAll('.soal-card').forEach(card => {
    soalObserver.observe(card);
  });
}

function initPembahasanObserver() {
  if (pembahasanObserver) pembahasanObserver.disconnect();
  
  const options = {
    root: null,
    rootMargin: '-150px 0px -50% 0px',
    threshold: 0
  };
  
  pembahasanObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        const link = document.querySelector(`.toc-links a[data-target="${id}"]`);
        if (link) {
          document.querySelectorAll('.toc-links a.active').forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }, options);
  
  // Observe pembahasan items
  document.querySelectorAll('.pembahasan-item').forEach(item => {
    pembahasanObserver.observe(item);
  });
}

function updateActiveTOC() {
  const tocLinks = document.querySelectorAll(".toc-links a");
  if (tocLinks.length === 0) return;
  
  const sections = document.querySelectorAll("[id^='soal-'], #pembahasan-section");
  let currentActive = null;
  
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 150 && rect.bottom >= 150) {
      currentActive = section.id;
    }
  });
  
  tocLinks.forEach(link => {
    if (link.dataset.target === currentActive) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// PEMBAHASAN LABEL CLICK HANDLER
// ═══════════════════════════════════════════════════════════════════════════════

function initPembahasanLabelClick() {
  const tocLabels = document.querySelectorAll('.toc-label');
  const pembahasanLabel = Array.from(tocLabels).find(label => label.textContent.includes('PEMBAHASAN'));
  
  if (!pembahasanLabel) return;
  
  // Make it look clickable
  pembahasanLabel.style.cursor = 'pointer';
  
  pembahasanLabel.addEventListener('click', () => {
    const toggleBtn = document.getElementById('toggle-btn');
    if (toggleBtn) {
      const navbarHeight = 48;
      const headerHeight = 70;
      const offset = navbarHeight + headerHeight + 20;
      const elementPosition = toggleBtn.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════════════════════

renderFilters();
renderSoal();
updateCount();
renderTOC();
initTOCObserver(); // Initialize scroll-based active tracking
initPembahasanLabelClick(); // Make PEMBAHASAN label clickable
window.addEventListener("load", () => {
  renderMathInElement(document.body, KATEX_OPTS);
});
