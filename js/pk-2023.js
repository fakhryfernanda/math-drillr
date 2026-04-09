const CONFIG = {
  website:  "Latihan SNBT",
  topik:    "Penalaran Kuantitatif",
  subtopik: "SNBT · Latihan Mirip 2023",
  judul:    "Latihan Mirip SNBT PK 2023 — Penalaran Kuantitatif",
  nav: [
    { label: "Beranda", href: "/index.html" },
    { label: "PK 2023", href: "/contents/matematika/pk-2023.html", active: true },
    { label: "PK 2024", href: "/contents/matematika/pk-2024.html" },
    { label: "Kalimat Efektif", href: "/contents/bahasa-indonesia/kalimat-efektif.html" },
    { label: "Kalimat Inti", href: "/contents/bahasa-indonesia/kalimat-inti.html" },
  ],
};

const soalData = [
  {
    id: 1,
    kategori: "Geometri Ruang",
    soal: `Sebuah tabung berada di dalam balok dengan alas persegi sehingga setiap sisi balok bagian dalam bersentuhan dengan tabung. Panjang sisi alas balok adalah 20 cm dan tinggi tabung 15 cm. Volume balok yang berada di luar tabung sama dengan 3 kali lipat volume tabung. Luas permukaan balok tersebut adalah ... cm$^2$.`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "$1.600 + 600\\pi$" },
      { huruf: "B", teks: "$2.000 + 600\\pi$" },
      { huruf: "C", teks: "$1.200 + 1.200\\pi$" },
      { huruf: "D", teks: "$1.600 + 1.200\\pi$" },
      { huruf: "E", teks: "$800 + 1.200\\pi$" },
    ],
    jawaban: 4,
    pembahasan: {
      langkah: `<p>Karena alas balok bersentuhan dengan tabung, jari-jari tabung = setengah sisi alas = 10 cm.</p>
<p><strong>Mencari tinggi balok:</strong><br>
$$V_{\\text{balok}} - V_{\\text{tabung}} = 3 \\times V_{\\text{tabung}}$$
$$V_{\\text{balok}} = 4 \\times V_{\\text{tabung}}$$
$$20 \\times 20 \\times t = 4 \\times \\pi \\times 10^2 \\times 15$$
$$400t = 6000\\pi$$
$$t = 15\\pi \\text{ cm}$$</p>
<p><strong>Mencari luas permukaan balok:</strong><br>
$$L = 2(pl + pt + lt)$$
$$= 2(20 \\cdot 20 + 20 \\cdot 15\\pi + 20 \\cdot 15\\pi)$$
$$= 2(400 + 300\\pi + 300\\pi)$$
$$= 2(400 + 600\\pi)$$
$$= 800 + 1200\\pi \\text{ cm}^2$$</p>
<p>Jawaban yang tepat adalah <strong>E</strong>.</p>`
    }
  },
  {
    id: 2,
    kategori: "Trigonometri",
    soal: `Diketahui segitiga siku-siku $ABC$ dengan siku-siku di $B$, $AB = \\sqrt{5}$, $BC = 2\\sqrt{5}$, dan $AC = 5$. Diketahui $\\sin A = \\dfrac{2\\sqrt{5}}{5}$. Berdasarkan informasi tersebut, manakah di antara pilihan berikut yang bernilai benar?<ol style="margin:10px 0 0 20px;line-height:2"><li>$\\cos A = \\dfrac{\\sqrt{5}}{5}$</li><li>$\\cos C = \\sin A$</li><li>$\\tan A = 2$</li><li>$\\tan C = 1$</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "1, 2, dan 3" },
      { huruf: "B", teks: "1 dan 3" },
      { huruf: "C", teks: "2 dan 4" },
      { huruf: "D", teks: "4" },
      { huruf: "E", teks: "1, 2, 3, dan 4" },
    ],
    jawaban: 0,
    pembahasan: {
      langkah: `<p>Diketahui $BC = 2\\sqrt{5}$, $AC = 5$. Dengan Teorema Pythagoras: $AB = \\sqrt{AC^2 - BC^2} = \\sqrt{25 - 20} = \\sqrt{5}$.</p>
<p><strong>Pernyataan 1: $\\cos A = \\dfrac{\\sqrt{5}}{5}$</strong><br>
$\\cos A = \\dfrac{AB}{AC} = \\dfrac{\\sqrt{5}}{5}$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 2: $\\cos C = \\sin A$</strong><br>
$\\cos C = \\dfrac{BC}{AC} = \\dfrac{2\\sqrt{5}}{5} = \\sin A$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 3: $\\tan A = 2$</strong><br>
$\\tan A = \\dfrac{BC}{AB} = \\dfrac{2\\sqrt{5}}{\\sqrt{5}} = 2$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 4: $\\tan C = 1$</strong><br>
$\\tan C = \\dfrac{AB}{BC} = \\dfrac{\\sqrt{5}}{2\\sqrt{5}} = \\dfrac{1}{2}$ → <strong>SALAH</strong></p>
<p>Dengan demikian, pernyataan 1, 2, dan 3 saja yang benar. Jawaban: <strong>A</strong>.</p>`
    }
  },
  {
    id: 3,
    kategori: "Trigonometri",
    soal: `Diketahui segitiga siku-siku $ABC$ dengan siku-siku di $B$, $AB = 1$, $BC = 2$, dan $AC = \\sqrt{5}$. Diketahui $\\tan A = 2$. Berdasarkan informasi tersebut, manakah di antara pilihan berikut yang bernilai benar?<ol style="margin:10px 0 0 20px;line-height:2"><li>$\\sin A = \\dfrac{2\\sqrt{5}}{5}$</li><li>$\\cos A = \\dfrac{\\sqrt{5}}{5}$</li><li>$\\cos C = \\sin A$</li><li>$\\tan C = \\dfrac{1}{2}$</li></ol>`,
    soalIsHtml: true,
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
      langkah: `<p>Diketahui $BC = 2$, $AB = 1$. Dengan Teorema Pythagoras: $AC = \\sqrt{1^2 + 2^2} = \\sqrt{5}$.</p>
<p><strong>Pernyataan 1: $\\sin A = \\dfrac{2\\sqrt{5}}{5}$</strong><br>
$\\sin A = \\dfrac{BC}{AC} = \\dfrac{2}{\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{5}$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 2: $\\cos A = \\dfrac{\\sqrt{5}}{5}$</strong><br>
$\\cos A = \\dfrac{AB}{AC} = \\dfrac{1}{\\sqrt{5}} = \\dfrac{\\sqrt{5}}{5}$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 3: $\\cos C = \\sin A$</strong><br>
$\\cos C = \\dfrac{BC}{AC} = \\dfrac{2}{\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{5} = \\sin A$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 4: $\\tan C = \\dfrac{1}{2}$</strong><br>
$\\tan C = \\dfrac{AB}{BC} = \\dfrac{1}{2}$ → <strong>BENAR</strong></p>
<p>Semua pernyataan benar. Jawaban: <strong>E</strong>.</p>`
    }
  },
  {
    id: 4,
    kategori: "Geometri",
    soal: `Diketahui titik $A(2,8)$, $B(2,4)$, $C(10,4)$, $D(14,4)$, dan $E(a,b)$. Segitiga $ABC$ sebangun dengan segitiga $BDE$. Luas segitiga $BDE$ adalah ... satuan.`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "18" },
      { huruf: "B", teks: "32" },
      { huruf: "C", teks: "36" },
      { huruf: "D", teks: "64" },
      { huruf: "E", teks: "72" },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p>Dari koordinat yang diberikan: $AB = 4$, $BC = 8$, $BD = 12$.</p>
<p><strong>Mencari DE dengan kesebangunan:</strong><br>
$$\\frac{AB}{BC} = \\frac{DE}{BD}$$
$$\\frac{4}{8} = \\frac{DE}{12}$$
$$DE = 6$$</p>
<p><strong>Luas segitiga BDE:</strong><br>
$$L = \\frac{1}{2} \\times BD \\times DE = \\frac{1}{2} \\times 12 \\times 6 = 36$$</p>
<p>Jawaban yang tepat adalah <strong>C</strong>.</p>`
    }
  },
  {
    id: 5,
    kategori: "Geometri Ruang",
    soal: `Suatu tabung memiliki tinggi 5 cm dan volume $80\\pi$ cm$^3$. Berdasarkan informasi di atas, tentukan nilai kebenaran dari setiap pernyataan berikut:<ol style="margin:10px 0 0 20px;line-height:2"><li>Diameter tabung lebih dari 6 cm.</li><li>Luas alas tabung kurang dari 50 cm$^2$.</li><li>Tabung dapat memuat kubus dengan panjang rusuk 4 cm.</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "BBB" },
      { huruf: "B", teks: "BBS" },
      { huruf: "C", teks: "BSB" },
      { huruf: "D", teks: "SBS" },
      { huruf: "E", teks: "SSS" },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p><strong>Mencari jari-jari tabung:</strong><br>
$$V = \\pi r^2 t \\Rightarrow 80\\pi = \\pi r^2 \\times 5 \\Rightarrow r^2 = 16 \\Rightarrow r = 4 \\text{ cm}$$</p>
<p><strong>Pernyataan 1: Diameter lebih dari 6 cm</strong><br>
$d = 2r = 8$ cm $> 6$ cm → <strong>BENAR</strong></p>
<p><strong>Pernyataan 2: Luas alas kurang dari 50 cm²</strong><br>
$L_{alas} = \\pi r^2 = 16\\pi \\approx 50{,}24$ cm² $> 50$ cm² → <strong>SALAH</strong></p>
<p><strong>Pernyataan 3: Tabung dapat memuat kubus rusuk 4 cm</strong><br>
Diagonal bidang kubus: $d = 4\\sqrt{2} \\approx 5{,}656$ cm $< 8$ cm (diameter tabung).<br>
Tinggi tabung = 5 cm ≥ rusuk kubus = 4 cm. Tabung bisa memuat kubus. → <strong>BENAR</strong></p>
<p>Pola kebenaran: B, S, B. Jawaban: <strong>C</strong>.</p>`
    }
  },
  {
    id: 6,
    kategori: "Statistika",
    soal: `Diberikan data terurut sebagai berikut: $2, 2, 4, 4, 4, x, 7, 7, 10, 11$. Berdasarkan informasi tersebut, manakah di antara pilihan berikut yang bernilai benar?<ol style="margin:10px 0 0 20px;line-height:2"><li>Jika modus data tersebut adalah 4, maka rata-ratanya adalah 5.</li><li>Jika modus data tersebut adalah 4 dan 7, maka rata-ratanya adalah 5,8.</li><li>Jika rata-rata data tersebut adalah 5,6, maka $x = 6$.</li><li>Jika median data tersebut adalah 5, maka rata-ratanya adalah 5,7.</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "1, 2, dan 3" },
      { huruf: "B", teks: "1 dan 3" },
      { huruf: "C", teks: "2 dan 4" },
      { huruf: "D", teks: "4" },
      { huruf: "E", teks: "1, 2, 3, dan 4" },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p><strong>Pernyataan 1:</strong> Jika modus = 4, maka $x = 4$.<br>
$$\\bar{x} = \\frac{2+2+4+4+4+4+7+7+10+11}{10} = \\frac{55}{10} = 5{,}5 \\neq 5$$
→ <strong>SALAH</strong></p>
<p><strong>Pernyataan 2:</strong> Jika modus = 4 dan 7, maka $x = 7$.<br>
$$\\bar{x} = \\frac{2+2+4+4+4+7+7+7+10+11}{10} = \\frac{58}{10} = 5{,}8$$
→ <strong>BENAR</strong></p>
<p><strong>Pernyataan 3:</strong> Jika $\\bar{x} = 5{,}6$:<br>
$$\\frac{51 + x}{10} = 5{,}6 \\Rightarrow x = 5 \\neq 6$$
→ <strong>SALAH</strong></p>
<p><strong>Pernyataan 4:</strong> Jika median = 5, maka $\\dfrac{4 + x}{2} = 5 \\Rightarrow x = 6$.<br>
$$\\bar{x} = \\frac{2+2+4+4+4+6+7+7+10+11}{10} = \\frac{57}{10} = 5{,}7$$
→ <strong>BENAR</strong></p>
<p>Yang benar: 2 dan 4. Jawaban: <strong>C</strong>.</p>`
    }
  },
  {
    id: 7,
    kategori: "Peluang",
    soal: `Dari himpunan {1, 2, 3, 4} diambil dua bilangan sekaligus secara acak. Berdasarkan informasi tersebut, manakah di antara pilihan berikut yang memiliki peluang lebih dari $\\dfrac{1}{2}$?<ol style="margin:10px 0 0 20px;line-height:2"><li>Terambilnya dua bilangan dengan jumlah ganjil.</li><li>Terambilnya dua bilangan dengan selisih prima.</li><li>Terambilnya dua bilangan dengan hasil kali genap.</li><li>Terambilnya dua bilangan dengan jumlah yang habis dibagi 3.</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "1, 2, dan 3" },
      { huruf: "B", teks: "1 dan 3" },
      { huruf: "C", teks: "2 dan 4" },
      { huruf: "D", teks: "4" },
      { huruf: "E", teks: "1, 2, 3, dan 4" },
    ],
    jawaban: 1,
    pembahasan: {
      langkah: `<p>Total kejadian: $C_2^4 = 6$ pasangan.</p>
<p><strong>Pernyataan 1: Jumlah ganjil</strong><br>
Pasangan: (1,2), (1,4), (2,3), (3,4) → 4 pasangan.<br>
$P = \\dfrac{4}{6} = \\dfrac{2}{3} > \\dfrac{1}{2}$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 2: Selisih prima</strong><br>
Pasangan: (1,3), (1,4), (2,4) → selisih 2, 3, 2 → semua prima, tapi (2,4) selisihnya 2 (prima).<br>
3 pasangan. $P = \\dfrac{3}{6} = \\dfrac{1}{2}$ → tidak lebih dari $\\dfrac{1}{2}$ → <strong>SALAH</strong></p>
<p><strong>Pernyataan 3: Hasil kali genap</strong><br>
Pasangan: (1,2), (1,4), (2,3), (2,4), (3,4) → 5 pasangan.<br>
$P = \\dfrac{5}{6} > \\dfrac{1}{2}$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 4: Jumlah habis dibagi 3</strong><br>
Pasangan: (1,2), (2,4) → jumlah 3 dan 6 → 2 pasangan.<br>
$P = \\dfrac{2}{6} = \\dfrac{1}{3} < \\dfrac{1}{2}$ → <strong>SALAH</strong></p>
<p>Yang memiliki peluang lebih dari $\\dfrac{1}{2}$: 1 dan 3. Jawaban: <strong>B</strong>.</p>`
    }
  },
  {
    id: 8,
    kategori: "Peluang",
    soal: `Dari himpunan {5, 6, 8, 10} diambil dua bilangan sekaligus secara acak. Berdasarkan informasi tersebut, berapa banyak pernyataan berikut yang memiliki peluang lebih dari $\\dfrac{1}{2}$?<ol style="margin:10px 0 0 20px;line-height:2"><li>Terambilnya dua bilangan dengan keduanya saling prima.</li><li>Terambilnya dua bilangan dengan KPK keduanya adalah perkalian dua bilangan tersebut.</li><li>Terambilnya dua bilangan dengan KPK keduanya adalah bilangan terbesar dari dua bilangan tersebut.</li><li>Terambilnya dua bilangan dengan FPB keduanya lebih dari 1.</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "0" },
      { huruf: "B", teks: "1" },
      { huruf: "C", teks: "2" },
      { huruf: "D", teks: "3" },
      { huruf: "E", teks: "4" },
    ],
    jawaban: 1,
    pembahasan: {
      langkah: `<p>Total kejadian: $C_2^4 = 6$ pasangan.</p>
<p><strong>Pernyataan 1: Keduanya saling prima</strong><br>
Pasangan: (5,6), (5,8) → 2 pasangan. $P = \\dfrac{2}{6} = \\dfrac{1}{3} < \\dfrac{1}{2}$ → <strong>SALAH</strong></p>
<p><strong>Pernyataan 2: KPK = perkalian keduanya</strong><br>
Pasangan: (5,6), (5,8) → 2 pasangan. $P = \\dfrac{2}{6} = \\dfrac{1}{3} < \\dfrac{1}{2}$ → <strong>SALAH</strong></p>
<p><strong>Pernyataan 3: KPK = bilangan terbesar</strong><br>
Pasangan: (5,10) → 1 pasangan. $P = \\dfrac{1}{6} < \\dfrac{1}{2}$ → <strong>SALAH</strong></p>
<p><strong>Pernyataan 4: FPB lebih dari 1</strong><br>
Pasangan: (5,10), (6,8), (6,10), (8,10) → 4 pasangan. $P = \\dfrac{4}{6} = \\dfrac{2}{3} > \\dfrac{1}{2}$ → <strong>BENAR</strong></p>
<p>Hanya 1 pernyataan yang memiliki peluang lebih dari $\\dfrac{1}{2}$. Jawaban: <strong>B</strong>.</p>`
    }
  },
  {
    id: 9,
    kategori: "Statistika",
    soal: `Tabel berikut menyajikan nilai tiga kelompok belajar:<br><br><table class="soal-table" style="margin-bottom:16px"><thead><tr><th>A</th><th>B</th><th>C</th></tr></thead><tbody><tr><td>5, 6, 7, 8</td><td>6, 6, 8, 8</td><td>5, 7, 9, $k$</td></tr></tbody></table>Empat kali rata-rata nilai kelompok A ditambah dua kali median nilai kelompok B sama dengan lima kali rata-rata gabungan nilai kelompok B dan C ditambah lima.<br><br>Berdasarkan informasi yang diberikan, manakah dari tiga pernyataan berikut yang bernilai benar?<ol style="margin:10px 0 0 20px;line-height:2"><li>$k = 9$</li><li>Rata-rata gabungan nilai kelompok A dan C lebih dari $k$.</li><li>Median gabungan nilai kelompok B dan C kurang dari $k$.</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "Tidak ada pernyataan yang benar." },
      { huruf: "B", teks: "Pernyataan 1 SAJA yang benar." },
      { huruf: "C", teks: "Pernyataan 2 SAJA yang benar." },
      { huruf: "D", teks: "Pernyataan 1 dan 2 SAJA yang benar." },
      { huruf: "E", teks: "Pernyataan 1 dan 3 SAJA yang benar." },
    ],
    jawaban: 0,
    pembahasan: {
      langkah: `<p><strong>Mencari nilai k:</strong><br>
Rata-rata A $= \\dfrac{26}{4} = 6{,}5$, Median B $= \\dfrac{6+8}{2} = 7$, Rata-rata B+C $= \\dfrac{49+k}{8}$</p>
<p>$$4 \\times 6{,}5 + 2 \\times 7 = 5 \\times \\frac{49+k}{8} + 5$$
$$40 = \\frac{245+5k}{8} + 5 \\Rightarrow 35 = \\frac{245+5k}{8}$$
$$280 = 245 + 5k \\Rightarrow k = 7$$</p>
<p><strong>Pernyataan 1: $k = 9$</strong><br>
$k = 7 \\neq 9$ → <strong>SALAH</strong></p>
<p><strong>Pernyataan 2: Rata-rata A+C lebih dari k</strong><br>
$\\bar{x}_{A+C} = \\dfrac{5+6+7+8+5+7+9+7}{8} = \\dfrac{54}{8} = 6{,}75 < 7 = k$ → <strong>SALAH</strong></p>
<p><strong>Pernyataan 3: Median B+C kurang dari k</strong><br>
Gabungan B+C terurut: 5, 6, 6, 7, 7, 8, 8, 9. Median $= \\dfrac{7+7}{2} = 7 = k$, bukan kurang dari $k$ → <strong>SALAH</strong></p>
<p>Tidak ada pernyataan yang benar. Jawaban: <strong>A</strong>.</p>`
    }
  },
  {
    id: 10,
    kategori: "Statistika",
    soal: `Tabel berikut menyajikan nilai tiga kelompok belajar:<br><br><table class="soal-table" style="margin-bottom:16px"><thead><tr><th>A</th><th>B</th><th>C</th></tr></thead><tbody><tr><td>6, 6, 8, 10</td><td>5, 8, 8, 9</td><td>7, 7, 8, $x$</td></tr></tbody></table>Dua kali rata-rata nilai kelompok C ditambah empat kali median nilai kelompok B sama dengan lima kali modus gabungan nilai kelompok A dan B ditambah enam.<br><br>Berdasarkan informasi yang diberikan, manakah dari tiga pernyataan berikut yang bernilai benar?<ol style="margin:10px 0 0 20px;line-height:2"><li>$x = 6$</li><li>Rata-rata gabungan nilai kelompok A dan B kurang dari $x$.</li><li>Median gabungan nilai kelompok A dan C lebih 1 dari $x$.</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "Tidak ada pernyataan yang benar." },
      { huruf: "B", teks: "Pernyataan 1 SAJA yang benar." },
      { huruf: "C", teks: "Pernyataan 2 SAJA yang benar." },
      { huruf: "D", teks: "Pernyataan 1 dan 2 SAJA yang benar." },
      { huruf: "E", teks: "Pernyataan 1 dan 3 SAJA yang benar." },
    ],
    jawaban: 4,
    pembahasan: {
      langkah: `<p><strong>Mencari nilai x:</strong><br>
Rata-rata C $= \\dfrac{22+x}{4}$, Median B $= \\dfrac{8+8}{2} = 8$, Modus A+B $= 8$</p>
<p>$$2 \\times \\frac{22+x}{4} + 4 \\times 8 = 5 \\times 8 + 6$$
$$\\frac{22+x}{2} + 32 = 46 \\Rightarrow \\frac{22+x}{2} = 14$$
$$22 + x = 28 \\Rightarrow x = 6$$</p>
<p><strong>Pernyataan 1: $x = 6$</strong><br>
$x = 6$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 2: Rata-rata A+B kurang dari x</strong><br>
$\\bar{x}_{A+B} = \\dfrac{6+6+8+10+5+8+8+9}{8} = \\dfrac{60}{8} = 7{,}5 > 6 = x$ → <strong>SALAH</strong></p>
<p><strong>Pernyataan 3: Median A+C lebih 1 dari x</strong><br>
Gabungan A+C ($x=6$): 6, 6, 6, 7, 7, 8, 8, 10. Median $= \\dfrac{7+7}{2} = 7 = 6 + 1$ → <strong>BENAR</strong></p>
<p>Pernyataan 1 dan 3 benar. Jawaban: <strong>E</strong>.</p>`
    }
  },
];
