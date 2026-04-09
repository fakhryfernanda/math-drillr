# Creating SNBT Quiz Pages — Complete Guide

This guide explains how to create new quiz pages using the refactored architecture with external CSS and JavaScript files.

---

## File Structure Overview

```
snbt/
├── contents/              # Quiz pages (HTML files)
│   ├── pk-2023.html
│   ├── pk-2024.html
│   └── yourpage.html
├── css/
│   └── style.css          # Shared styles (all pages)
├── js/
│   ├── main.js            # Shared functionality (all pages)
│   ├── data-2023.js       # Data for pk-2023.html
│   ├── data-2024.js       # Data for pk-2024.html
│   └── data-yourpage.js   # Your new page data
├── template/
│   ├── template.html      # HTML template (copy this)
│   ├── template.css       # CSS reference
│   ├── data-template.js   # Data template (copy this)
│   └── prompt-guide.md    # This file
└── index.html             # Landing page (root)
```

**Key Principle:** 
- `index.html` stays in root (entry point)
- Quiz pages go in `contents/` directory
- CSS and JS functions are shared across all pages
- Only data (CONFIG and soalData) is unique per page

---

## UI/UX Features

The current design includes several interactive features:

### Layout
- **Centered Content**: Main content (soal and pembahasan) is 55vw width, centered on viewport
- **Table of Contents (ToC)**: Fixed position sidebar on the right, 24px from content edge
- **Responsive**: ToC hidden on mobile (≤768px), content adjusts to 90-95% width

### Navigation
- **Clickable Logo**: Navbar title links back to `/index.html`
- **Floating Dropdown Menu**: Hamburger menu in navbar triggers dropdown below button (not sidebar)
- **Smooth Scrolling**: ToC links and PEMBAHASAN label scroll smoothly to sections

### Interactive ToC
- **Active Highlighting**: Current section highlighted with purple left border using IntersectionObserver
- **Soal Links**: Individual links to each question card
- **Pembahasan Section**: 
  - Closed: Single "Lihat Pembahasan" link scrolls to toggle button
  - Open: Numbered links to each pembahasan item
  - Auto-syncs with toggle state
- **Clickable Label**: PEMBAHASAN header scrolls to toggle button

### Technical Implementation
- **IntersectionObserver**: Two separate observers for soal and pembahasan sections
- **Fixed Positioning**: ToC uses `position: fixed` with calculated `right` position
- **Lifecycle Management**: Pembahasan observer connects/disconnects with section state

---

## Creating a New Quiz Page

### Step 1: Create Your Data File

Copy the template and fill in your data:

```bash
cp template/data-template.js js/data-latihan1.js
```

Edit `js/data-latihan1.js`:
- Fill in CONFIG (website, topik, subtopik, judul, nav)
- Replace soalData array with your questions
- Follow the formatting rules below

### Step 2: Create Your HTML File

Copy the template to contents/ directory:

```bash
cp template/template.html contents/latihan1.html
```

Edit `contents/latihan1.html`:
- Change line ~89: `<script src="/js/data-latihan1.js"></script>`
- That's it! The HTML references:
  - `/css/style.css` (shared styles)
  - `/js/data-latihan1.js` (your data)
  - `/js/main.js` (shared functions)

### Step 3: Update Navigation

Add your new page to CONFIG.nav in ALL data files:

```js
// In js/data-2023.js, js/data-2024.js, and js/data-latihan1.js
nav: [
  { label: "Beranda", href: "/index.html" },
  { label: "Latihan Mirip 2023", href: "/contents/pk-2023.html" },
  { label: "Latihan Mirip 2024", href: "/contents/pk-2024.html" },
  { label: "Latihan 1", href: "/contents/latihan1.html", active: true }, // <- New!
],
```

Set `active: true` only in the current page's data file.

---

## CONFIG Object Structure

```js
const CONFIG = {
  website:  "Latihan SNBT",              // Navbar title
  topik:    "Penalaran Kuantitatif",     // Main topic (header left)
  subtopik: "SNBT · Latihan Mirip 2023", // Subtitle (below topic)
  judul:    "Latihan SNBT PK 2023 — Penalaran Kuantitatif", // Page <title>
  
  nav: [
    { label: "Beranda", href: "/index.html" },
    { label: "Latihan 1", href: "/contents/latihan1.html", active: true },
    { label: "Latihan 2", href: "/contents/latihan2.html" },
    // Add all pages in your quiz series
  ],
};
```

**Navigation Rules:**
- Use absolute paths starting with `/`
- Include ALL pages in the series
- Set `active: true` ONLY on the current page
- Keep nav array identical across all files (except active flag)
- If single page, you can use empty array `[]`

---

## Question Object Structure

Each question in soalData is an object:

```js
{
  id: 1,                    // Sequential number
  kategori: "Aljabar",      // Category for filtering
  soal: `Question text`,    // Question (see rules below)
  soalIsHtml: false,        // false=text, true=HTML
  tabel: null,              // P vs Q table (see below)
  opsi: [                   // Answer options
    { huruf: "A", teks: "Option A text" },
    { huruf: "B", teks: "Option B text" },
    { huruf: "C", teks: "Option C text" },
    { huruf: "D", teks: "Option D text" },
    { huruf: "E", teks: "Option E text" }, // Optional
  ],
  jawaban: 2,               // Index: A=0, B=1, C=2, D=3, E=4
  pembahasan: {
    langkah: `<p>HTML explanation</p>`
  }
}
```

---

## Field: `soal` and `soalIsHtml`

### Plain Text Questions (`soalIsHtml: false`)

Use for simple questions without sub-statements or tables:

```js
soal: `Nilai dari $\\frac{x+1}{2} = 3$ adalah ...`,
soalIsHtml: false,
```

- Line breaks preserved (`white-space: pre-line`)
- LaTeX with $ and $$
- No HTML tags

### HTML Questions (`soalIsHtml: true`)

**Required when:**
- Question has numbered sub-statements
- Question embeds a data table (not P vs Q)

**Sub-statements example:**

```js
soal: `Manakah pernyataan yang benar?<ol style="margin:10px 0 0 20px;line-height:2"><li>$\\sin A = \\dfrac{4}{5}$</li><li>$\\cos A = \\dfrac{3}{5}$</li><li>$\\tan A = \\dfrac{4}{3}$</li></ol>`,
soalIsHtml: true,
```

**Data table example:**

```js
soal: `Tabel berikut menyajikan data:<br><br><table class="soal-table" style="margin-bottom:16px"><thead><tr><th>A</th><th>B</th><th>C</th></tr></thead><tbody><tr><td>1, 2, 3</td><td>4, 5</td><td>6, $k$</td></tr></tbody></table>Berdasarkan tabel, berapa nilai $k$?`,
soalIsHtml: true,
```

---

## Field: `tabel` (P vs Q Questions)

For comparison questions, use the `tabel` field (don't embed in soal):

```js
soal: `Manakah hubungan yang benar antara kuantitas $P$ dan $Q$?`,
soalIsHtml: false,
tabel: { P: "$2x + 1$", Q: "$10$" },
opsi: [
  { huruf: "A", teks: "$P > Q$" },
  { huruf: "B", teks: "$P < Q$" },
  { huruf: "C", teks: "$P = Q$" },
  { huruf: "D", teks: "Tidak dapat ditentukan" },
],
```

The table will be automatically rendered with P and Q columns.

---

## LaTeX Formatting Rules

### Escaping Backslashes

In JavaScript template literals, escape all backslashes:

| Write in LaTeX | Write in JS |
|----------------|-------------|
| `\frac{a}{b}`  | `\\frac{a}{b}` |
| `\sin x`       | `\\sin x` |
| `\sqrt{x}`     | `\\sqrt{x}` |
| `\dfrac{a}{b}` | `\\dfrac{a}{b}` |

### Inline vs Display Math

- **Inline:** `$expression$` — within text
- **Display:** `$$expression$$` — centered on own line

### Fractions in Options

Use `\dfrac` (not `\frac`) for readable fractions:

```js
opsi: [
  { huruf: "A", teks: "$\\dfrac{2}{3}$" },  // Good: large fraction
  { huruf: "B", teks: "$\\frac{2}{3}$" },   // Bad: tiny fraction
]
```

### Sets (Special Rule)

Write sets as **plain text**, not LaTeX:

```js
// ✅ Correct
soal: `Dari himpunan {1, 2, 3, 4} diambil dua bilangan ...`

// ❌ Wrong
soal: `Dari himpunan $\\{1, 2, 3, 4\\}$ diambil dua bilangan ...`
```

---

## Field: `pembahasan.langkah`

Explanations are written in HTML with LaTeX support.

### Structure

```js
pembahasan: {
  langkah: `<p>Paragraph 1 with explanation.</p>
<p><strong>Step 1: Identify variables</strong><br>
We have $x = 5$ and $y = 3$.<br>
Therefore: $x + y = 8$</p>
<p>Display equation:
$$\\frac{x+y}{2} = \\frac{8}{2} = 4$$</p>
<p>Final answer: <strong>C</strong>.</p>`
}
```

### Rules

- Wrap each paragraph in `<p>...</p>`
- Sub-headings: `<strong>Title:</strong>`
- Line breaks: `<br>`
- LaTeX inline: `$...$`
- LaTeX display: `$$...$$` (can be inside `<p>`)
- Bold answer: `<strong>C</strong>`

---

## Complete Examples

### Example 1: Simple Question

```js
{
  id: 1,
  kategori: "Aljabar",
  soal: `Nilai $x$ yang memenuhi $\\frac{x+1}{2} = 3$ adalah ...`,
  soalIsHtml: false,
  tabel: null,
  opsi: [
    { huruf: "A", teks: "3" },
    { huruf: "B", teks: "4" },
    { huruf: "C", teks: "5" },
    { huruf: "D", teks: "6" },
    { huruf: "E", teks: "7" },
  ],
  jawaban: 2,
  pembahasan: {
    langkah: `<p><strong>Langkah penyelesaian:</strong><br>
$$\\frac{x+1}{2} = 3$$
$$x+1 = 6$$
$$x = 5$$</p>
<p>Jadi jawaban yang tepat adalah <strong>C</strong>.</p>`
  }
}
```

### Example 2: Sub-statements

```js
{
  id: 2,
  kategori: "Trigonometri",
  soal: `Diketahui segitiga $ABC$ dengan $\\sin A = \\dfrac{3}{5}$. Manakah yang benar?<ol style="margin:10px 0 0 20px;line-height:2"><li>$\\cos A = \\dfrac{4}{5}$</li><li>$\\tan A = \\dfrac{3}{4}$</li><li>$\\sin^2 A + \\cos^2 A = 1$</li></ol>`,
  soalIsHtml: true,  // Required for <ol>
  tabel: null,
  opsi: [
    { huruf: "A", teks: "1, 2, dan 3" },
    { huruf: "B", teks: "1 dan 3" },
    { huruf: "C", teks: "2 dan 3" },
    { huruf: "D", teks: "3 saja" },
  ],
  jawaban: 1,
  pembahasan: {
    langkah: `<p><strong>Pernyataan 1:</strong><br>
$\\cos A = \\sqrt{1 - \\sin^2 A} = \\sqrt{1 - \\frac{9}{25}} = \\dfrac{4}{5}$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 2:</strong><br>
$\\tan A = \\dfrac{\\sin A}{\\cos A} = \\dfrac{3/5}{4/5} = \\dfrac{3}{4}$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 3:</strong><br>
Identitas trigonometri dasar → <strong>BENAR</strong></p>
<p>Semua pernyataan benar. Jawaban: <strong>A</strong> — tidak ada dalam opsi, jadi yang terdekat adalah <strong>B</strong>.</p>`
  }
}
```

### Example 3: P vs Q Table

```js
{
  id: 3,
  kategori: "Perbandingan",
  soal: `Diketahui $x = 4$. Manakah hubungan yang benar?`,
  soalIsHtml: false,
  tabel: { P: "$x^2 - 1$", Q: "$15$" },
  opsi: [
    { huruf: "A", teks: "$P > Q$" },
    { huruf: "B", teks: "$P < Q$" },
    { huruf: "C", teks: "$P = Q$" },
    { huruf: "D", teks: "Tidak dapat ditentukan" },
  ],
  jawaban: 2,
  pembahasan: {
    langkah: `<p>Hitung nilai $P$:<br>
$$P = x^2 - 1 = 4^2 - 1 = 16 - 1 = 15$$</p>
<p>Nilai $Q = 15$</p>
<p>Karena $P = Q$, jawaban: <strong>C</strong>.</p>`
  }
}
```

---

## Quick Reference

| Feature | Rule |
|---------|------|
| **LaTeX backslash** | Escape: `\frac` → `\\frac` |
| **Inline math** | `$expression$` |
| **Display math** | `$$expression$$` |
| **Fractions in opsi** | Use `\\dfrac` |
| **Sets** | Plain text: `{1, 2, 3}` |
| **Sub-statements** | `<ol>` + `soalIsHtml: true` |
| **Data table** | Embed `<table>` + `soalIsHtml: true` |
| **P vs Q** | Use `tabel` field |
| **Pembahasan** | HTML in `<p>` tags |
| **Navigation** | Absolute paths with `/` |
| **Answer index** | A=0, B=1, C=2, D=3, E=4 |

---

## Tips

1. **Test locally:** Open HTML in browser to verify LaTeX rendering
2. **Keep nav consistent:** Same across all data files (except active)
3. **Validate LaTeX:** Check escaped backslashes
4. **Use template:** Always start from template/data-template.js
5. **Check examples:** Look at js/data-2023.js and js/data-2024.js

---

## Troubleshooting

**LaTeX not rendering?**
- Check escaped backslashes (`\\frac` not `\frac`)
- Verify KaTeX CDN loads (check browser console)

**Navigation broken?**
- Use absolute paths: `/page.html` not `page.html`
- Check CONFIG.nav in all data files

**Styles not applied?**
- Verify `/css/style.css` exists and path is correct
- Check browser console for 404 errors

**Questions not showing?**
- Check soalData array syntax (commas, brackets)
- Verify CONFIG and soalData are declared in data file
- Check script src in HTML points to correct data file

---

## Summary Workflow

```bash
# 1. Copy templates
cp template/data-template.js js/data-mypage.js
cp template/template.html contents/mypage.html

# 2. Edit data file
# - Fill CONFIG
# - Add questions to soalData

# 3. Edit HTML
# - Update script src to /js/data-mypage.js

# 4. Update navigation (in ALL data files)
# - Add your page to CONFIG.nav as /contents/mypage.html
# - Set active: true in your data file only

# 5. Test
# - Open contents/mypage.html in browser
# - Verify content, styles, navigation
```

Done! 🎉
