// ═══════════════════════════════════════════════════════════════════════════════
// DATA TEMPLATE for Quiz Pages
// ═══════════════════════════════════════════════════════════════════════════════
//
// USAGE:
// 1. Copy this file to js/data-yourpage.js (e.g., js/data-latihan1.js)
// 2. Fill in CONFIG with your page information
// 3. Replace soalData with your actual questions
// 4. Copy template/template.html to contents/yourpage.html
// 5. Update the script src in the HTML to point to your data file
//
// ═══════════════════════════════════════════════════════════════════════════════

const CONFIG = {
  website:  "Nama Website",           // Displayed in navbar (e.g., "Latihan Soal")
  topik:    "Nama Topik",             // Main topic (e.g., "Penalaran Kuantitatif")
  subtopik: "Subtopik atau Deskripsi", // Subtitle (e.g., "SNBT · Latihan Mirip 2023")
  judul:    "Judul Lengkap Halaman",  // For <title> tag (e.g., "Latihan SNBT PK 2023")

  // Navigation array - list all pages in your quiz series
  // Set active: true on the current page
  // Use absolute paths starting with /
  // Quiz pages should be in /contents/ directory
  nav: [
    { label: "Beranda", href: "/index.html" },
    { label: "Latihan 1", href: "/contents/latihan-1.html", active: true },
    { label: "Latihan 2", href: "/contents/latihan-2.html" },
    // Add more pages as needed
  ],
};

// ═══════════════════════════════════════════════════════════════════════════════
// QUESTION DATA
// ═══════════════════════════════════════════════════════════════════════════════

const soalData = [
  // ──────────────────────────────────────────────────────────────────────────────
  // EXAMPLE 1: Simple text question with LaTeX
  // ──────────────────────────────────────────────────────────────────────────────
  {
    id: 1,
    kategori: "Aljabar",
    soal: `Nilai $x$ yang memenuhi persamaan $\\frac{x+1}{2} = 3$ adalah ...`,
    soalIsHtml: false,  // false = plain text with LaTeX
    tabel: null,        // null = no P vs Q table
    opsi: [
      { huruf: "A", teks: "3" },
      { huruf: "B", teks: "4" },
      { huruf: "C", teks: "5" },
      { huruf: "D", teks: "6" },
      { huruf: "E", teks: "7" },
    ],
    jawaban: 2,  // Index: A=0, B=1, C=2, D=3, E=4 (answer is C)
    pembahasan: {
      langkah: `<p><strong>Langkah penyelesaian:</strong><br>
$$\\frac{x+1}{2} = 3$$
$$x+1 = 6$$
$$x = 5$$</p>
<p>Jadi jawaban yang tepat adalah <strong>C</strong>.</p>`
    }
  },

  // ──────────────────────────────────────────────────────────────────────────────
  // EXAMPLE 2: Question with sub-statements (requires soalIsHtml: true)
  // ──────────────────────────────────────────────────────────────────────────────
  {
    id: 2,
    kategori: "Trigonometri",
    soal: `Diketahui segitiga siku-siku $ABC$ dengan siku-siku di $B$, $AB = 3$, $BC = 4$, dan $AC = 5$. Berdasarkan informasi tersebut, manakah pernyataan yang benar?<ol style="margin:10px 0 0 20px;line-height:2"><li>$\\sin A = \\dfrac{4}{5}$</li><li>$\\cos A = \\dfrac{3}{5}$</li><li>$\\tan A = \\dfrac{4}{3}$</li><li>$\\tan C = \\dfrac{3}{4}$</li></ol>`,
    soalIsHtml: true,  // true = contains HTML (sub-statements, tables, etc.)
    tabel: null,
    opsi: [
      { huruf: "A", teks: "1, 2, dan 3" },
      { huruf: "B", teks: "1 dan 3" },
      { huruf: "C", teks: "2 dan 4" },
      { huruf: "D", teks: "4" },
      { huruf: "E", teks: "1, 2, 3, dan 4" },
    ],
    jawaban: 4,
    pembahasan: {
      langkah: `<p><strong>Pernyataan 1: $\\sin A = \\dfrac{4}{5}$</strong><br>
$\\sin A = \\dfrac{BC}{AC} = \\dfrac{4}{5}$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 2: $\\cos A = \\dfrac{3}{5}$</strong><br>
$\\cos A = \\dfrac{AB}{AC} = \\dfrac{3}{5}$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 3: $\\tan A = \\dfrac{4}{3}$</strong><br>
$\\tan A = \\dfrac{BC}{AB} = \\dfrac{4}{3}$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 4: $\\tan C = \\dfrac{3}{4}$</strong><br>
$\\tan C = \\dfrac{AB}{BC} = \\dfrac{3}{4}$ → <strong>BENAR</strong></p>
<p>Semua pernyataan benar. Jawaban: <strong>E</strong>.</p>`
    }
  },

  // ──────────────────────────────────────────────────────────────────────────────
  // EXAMPLE 3: P vs Q comparison question
  // ──────────────────────────────────────────────────────────────────────────────
  {
    id: 3,
    kategori: "Perbandingan",
    soal: `Diketahui $x = 5$ dan $y = 3$. Manakah hubungan yang benar antara kuantitas $P$ dan $Q$ berikut?`,
    soalIsHtml: false,
    tabel: { P: "$2x + y$", Q: "$13$" },  // P vs Q table
    opsi: [
      { huruf: "A", teks: "$P > Q$" },
      { huruf: "B", teks: "$P < Q$" },
      { huruf: "C", teks: "$P = Q$" },
      { huruf: "D", teks: "Tidak dapat ditentukan" },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p>Hitung nilai $P$:<br>
$$P = 2x + y = 2(5) + 3 = 10 + 3 = 13$$</p>
<p>Nilai $Q = 13$</p>
<p>Karena $P = 13$ dan $Q = 13$, maka $P = Q$. Jawaban: <strong>C</strong>.</p>`
    }
  },

  // ──────────────────────────────────────────────────────────────────────────────
  // TEMPLATE: Add your questions here
  // ──────────────────────────────────────────────────────────────────────────────
  // {
  //   id: 4,
  //   kategori: "Category Name",
  //   soal: `Question text with $LaTeX$ if needed`,
  //   soalIsHtml: false,  // Set to true if using <ol> or <table>
  //   tabel: null,        // Or { P: "...", Q: "..." } for P vs Q
  //   opsi: [
  //     { huruf: "A", teks: "Option A" },
  //     { huruf: "B", teks: "Option B" },
  //     { huruf: "C", teks: "Option C" },
  //     { huruf: "D", teks: "Option D" },
  //     { huruf: "E", teks: "Option E" },  // Optional 5th option
  //   ],
  //   jawaban: 0,  // Index of correct answer
  //   pembahasan: {
  //     langkah: `<p>Explanation with LaTeX and HTML...</p>`
  //   }
  // },
];

// ═══════════════════════════════════════════════════════════════════════════════
// FORMATTING RULES
// ═══════════════════════════════════════════════════════════════════════════════
//
// LATEX:
// - Escape backslashes: \frac → \\frac, \sin → \\sin, \sqrt → \\sqrt
// - Inline math: $...$
// - Display math: $$...$$
// - Use \\dfrac for fractions in options (bigger size)
// - Write sets as plain text: {1, 2, 3} NOT $\\{1,2,3\\}$
//
// soalIsHtml:
// - false: Plain text with LaTeX, line breaks preserved
// - true: HTML content (required for <ol> sub-statements or embedded <table>)
//
// Sub-statements:
// - Use <ol style="margin:10px 0 0 20px;line-height:2"><li>...</li></ol>
// - Set soalIsHtml: true
//
// Data tables (multi-column):
// - Embed in soal field using <table class="soal-table">
// - Set soalIsHtml: true
// - Example: <table class="soal-table" style="margin-bottom:16px">...</table>
//
// P vs Q table:
// - Use tabel field: { P: "$expression$", Q: "$expression$" }
// - Don't embed in soal text
//
// pembahasan.langkah:
// - Wrap each paragraph in <p>...</p>
// - Sub-headings: <p><strong>Step 1:</strong><br>content</p>
// - Line breaks: <br>
// - LaTeX allowed in <p> tags
//
// ═══════════════════════════════════════════════════════════════════════════════
