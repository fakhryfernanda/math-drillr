const CONFIG = {
  website:  "Latihan SNBT",
  topik:    "Pengetahuan Kuantitatif",
  subtopik: "SNBT · Latihan Mirip 2024",
  judul:    "Latihan Mirip SNBT PK 2024 — Pengetahuan Kuantitatif",
  nav: [
    { label: "Beranda", href: "/index.html" },
    { label: "PK 2023", href: "/contents/matematika/pk-2023.html" },
    { label: "PK 2024", href: "/contents/matematika/pk-2024.html", active: true },
    { label: "Kalimat Efektif", href: "/contents/bahasa-indonesia/kalimat-efektif.html" },
    { label: "Kalimat Inti", href: "/contents/bahasa-indonesia/kalimat-inti.html" },
  ],
};

const soalData = [
  {
    id: 1,
    kategori: "Perbandingan Bilangan",
    soal: `Urutan bilangan $\\dfrac{2}{3}$; $\\left(\\dfrac{2}{3}\\right)^2$; 0,666; dan 66,66% dari yang terkecil hingga yang terbesar adalah ...`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "$0{,}666$; $66{,}66\\%$; $\\dfrac{2}{3}$; $\\left(\\dfrac{2}{3}\\right)^2$" },
      { huruf: "B", teks: "$66{,}66\\%$; $0{,}666$; $\\dfrac{2}{3}$; $\\left(\\dfrac{2}{3}\\right)^2$" },
      { huruf: "C", teks: "$0{,}666$; $66{,}66\\%$; $\\left(\\dfrac{2}{3}\\right)^2$; $\\dfrac{2}{3}$" },
      { huruf: "D", teks: "$\\left(\\dfrac{2}{3}\\right)^2$; $0{,}666$; $66{,}66\\%$; $\\dfrac{2}{3}$" },
      { huruf: "E", teks: "$\\left(\\dfrac{2}{3}\\right)^2$; $66{,}66\\%$; $0{,}666$; $\\dfrac{2}{3}$" },
    ],
    jawaban: 3,
    pembahasan: {
      langkah: `<p>Ubah semua ke bentuk desimal untuk dibandingkan:<br>
$\\dfrac{2}{3} = 0{,}666\\ldots$ (berulang tak hingga)<br>
$\\left(\\dfrac{2}{3}\\right)^2 = \\dfrac{4}{9} = 0{,}444\\ldots$ (berulang)<br>
$0{,}666$ (tepat, berhenti di tiga desimal)<br>
$66{,}66\\% = 0{,}6666$ (empat desimal)</p>
<p>Urutan dari terkecil:
$$0{,}444\\ldots < 0{,}666 < 0{,}6666 < 0{,}666\\ldots$$</p>
<p>Jadi urutan yang benar: $\\left(\\dfrac{2}{3}\\right)^2$; $0{,}666$; $66{,}66\\%$; $\\dfrac{2}{3}$. Jawaban: <strong>D</strong>.</p>`
    }
  },
  {
    id: 2,
    kategori: "Operasi Tabel",
    soal: `Tabel berikut menyatakan hasil operasi untuk simbol $\\boxplus$ dan $\\otimes$.<br><br>
<table class="soal-table" style="display:inline-table;margin-right:24px;margin-bottom:16px">
<thead><tr><th>$\\boxplus$</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead>
<tbody>
<tr><td><strong>0</strong></td><td>2</td><td>1</td><td>0</td><td>3</td></tr>
<tr><td><strong>1</strong></td><td>1</td><td>0</td><td>3</td><td>2</td></tr>
<tr><td><strong>2</strong></td><td>0</td><td>3</td><td>2</td><td>1</td></tr>
<tr><td><strong>3</strong></td><td>3</td><td>2</td><td>1</td><td>0</td></tr>
</tbody>
</table>
<table class="soal-table" style="display:inline-table;margin-bottom:16px">
<thead><tr><th>$\\otimes$</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead>
<tbody>
<tr><td><strong>0</strong></td><td>1</td><td>0</td><td>3</td><td>2</td></tr>
<tr><td><strong>1</strong></td><td>0</td><td>2</td><td>1</td><td>3</td></tr>
<tr><td><strong>2</strong></td><td>3</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td><strong>3</strong></td><td>2</td><td>3</td><td>1</td><td>3</td></tr>
</tbody>
</table><br>
Jika $p \\otimes (1 \\boxplus 2) = 2$, nilai dari $p$ adalah ...`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "0" },
      { huruf: "B", teks: "1" },
      { huruf: "C", teks: "2" },
      { huruf: "D", teks: "3" },
      { huruf: "E", teks: "tidak dapat ditentukan" },
    ],
    jawaban: 0,
    pembahasan: {
      langkah: `<p><strong>Langkah 1: Hitung $1 \\boxplus 2$</strong><br>
Dari tabel $\\boxplus$, baris 1 kolom 2: $1 \\boxplus 2 = 3$</p>
<p><strong>Langkah 2: Substitusi</strong><br>
$p \\otimes 3 = 2$</p>
<p><strong>Langkah 3: Cari $p$ dari tabel $\\otimes$ kolom 3</strong><br>
Baris 0: $0 \\otimes 3 = 2$ ✓<br>
Baris 1: $1 \\otimes 3 = 3$<br>
Baris 2: $2 \\otimes 3 = 1$<br>
Baris 3: $3 \\otimes 3 = 3$</p>
<p>Hanya baris 0 yang menghasilkan 2, jadi $p = 0$. Jawaban: <strong>A</strong>.</p>`
    }
  },
  {
    id: 3,
    kategori: "Diagram Alur",
    soal: `Perhatikan diagram alur berikut! Diagram memiliki input $n$. Jika $n$ habis dibagi 3, maka $x = \\dfrac{n}{3}$ dan $y = x + 2k$. Jika tidak habis dibagi 3 tetapi habis dibagi 2, maka $x = \\dfrac{n}{2}$ dan $y = x + k$. Jika tidak keduanya, maka $x = n$ dan $y = x + k$. Output: $z = \\max(x^2, y)$.<br><br>Apabila diberikan input $n = 12$, diperoleh output $z = 20$.<br><br>Nilai dari $k$ adalah ...`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "4" },
      { huruf: "B", teks: "8" },
      { huruf: "C", teks: "12" },
      { huruf: "D", teks: "16" },
      { huruf: "E", teks: "20" },
    ],
    jawaban: 1,
    pembahasan: {
      langkah: `<p>Untuk $n = 12$: 12 habis dibagi 3, maka:<br>
$x = \\dfrac{12}{3} = 4$<br>
$y = x + 2k = 4 + 2k$<br>
$z = \\max(x^2, y) = \\max(16, 4 + 2k)$</p>
<p>Karena $z = 20$:
$$\\max(16, 4 + 2k) = 20 \\Rightarrow 4 + 2k = 20 \\Rightarrow k = 8$$</p>
<p>Jawaban: <strong>B</strong>.</p>`
    }
  },
  {
    id: 4,
    kategori: "Diagram Alur",
    soal: `Menggunakan diagram alur dan nilai $k$ yang sama seperti soal nomor 3 ($k = 8$). Jika diberikan input $n = 4$, output yang diperoleh adalah ...`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "$z = 4$" },
      { huruf: "B", teks: "$z = 8$" },
      { huruf: "C", teks: "$z = 10$" },
      { huruf: "D", teks: "$z = 16$" },
      { huruf: "E", teks: "$z = 18$" },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p>Dari nomor 3, $k = 8$.</p>
<p>Untuk $n = 4$:<br>
4 tidak habis dibagi 3 → lanjut cek.<br>
4 habis dibagi 2 → $x = \\dfrac{4}{2} = 2$<br>
$y = x + k = 2 + 8 = 10$<br>
$z = \\max(x^2, y) = \\max(4, 10) = 10$</p>
<p>Jawaban: <strong>C</strong>.</p>`
    }
  },
  {
    id: 5,
    kategori: "Barisan",
    soal: `Barisan bilangan real $u_1, u_2, u_3, \\ldots$ memenuhi persamaan $u_{n+1} = 3u_n - 7$ untuk setiap bilangan asli $n$ dengan $u_3 = 8$. Berapakah banyaknya dari empat pernyataan berikut yang bernilai benar?<ol style="margin:10px 0 0 20px;line-height:2"><li>$u_1 < 4$</li><li>$u_6 = k^3$ dengan $k$ adalah suatu bilangan bulat.</li><li>$u_{2025}$ merupakan bilangan bulat positif.</li><li>$u_{2025}$ habis dibagi 3.</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "0" },
      { huruf: "B", teks: "1" },
      { huruf: "C", teks: "2" },
      { huruf: "D", teks: "3" },
      { huruf: "E", teks: "4" },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p><strong>Mencari suku-suku awal:</strong><br>
Dari $u_3 = 8$: $u_2 = \\dfrac{8+7}{3} = 5$, $u_1 = \\dfrac{5+7}{3} = 4$<br>
$u_4 = 3(8)-7 = 17$, $u_5 = 3(17)-7 = 44$, $u_6 = 3(44)-7 = 125 = 5^3$</p>
<p><strong>Pernyataan 1: $u_1 < 4$</strong><br>
$u_1 = 4$, bukan kurang dari 4 → <strong>SALAH</strong></p>
<p><strong>Pernyataan 2: $u_6 = k^3$ dengan $k$ bilangan bulat</strong><br>
$u_6 = 125 = 5^3$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 3: $u_{2025}$ bilangan bulat positif</strong><br>
Karena $u_1, u_2, u_3$ bilangan bulat dan $u_{n+1} = 3u_n - 7$ mempertahankan bilangan bulat, semua suku bilangan bulat. Semua suku positif dan terus membesar. → <strong>BENAR</strong></p>
<p><strong>Pernyataan 4: $u_{2025}$ habis dibagi 3</strong><br>
Pola modulo 3: $u_1 \\equiv 1$, $u_2 \\equiv 2$, $u_n \\equiv 2 \\pmod{3}$ untuk $n \\geq 2$.<br>
$u_{2025} \\equiv 2 \\pmod{3}$, tidak habis dibagi 3 → <strong>SALAH</strong></p>
<p>Pernyataan yang benar: 2 dan 3, jadi ada 2 pernyataan. Jawaban: <strong>C</strong>.</p>`
    }
  },
  {
    id: 6,
    kategori: "Transformasi Fungsi",
    soal: `Fungsi $f$ dan $g$ didefinisikan dengan $f(x) = (x + 2)^2 - 1$ dan $g(x) = f(x - 6)$. Berdasarkan informasi di atas, tentukan nilai kebenaran dari pernyataan-pernyataan berikut:<ol style="margin:10px 0 0 20px;line-height:2"><li>$g(3) > f(3)$</li><li>Grafik fungsi $g$ dapat diperoleh dari pergeseran grafik fungsi $f$ sejauh 6 satuan ke kiri.</li><li>Grafik fungsi $g$ berpotongan dengan sumbu-$x$ di dua titik.</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "SBB" },
      { huruf: "B", teks: "SBS" },
      { huruf: "C", teks: "SSB" },
      { huruf: "D", teks: "BBS" },
      { huruf: "E", teks: "BSB" },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p>$g(x) = f(x-6) = ((x-6)+2)^2 - 1 = (x-4)^2 - 1$</p>
<p><strong>Pernyataan 1: $g(3) > f(3)$</strong><br>
$g(3) = (3-4)^2 - 1 = 0$<br>
$f(3) = (3+2)^2 - 1 = 24$<br>
$0 \\not> 24$ → <strong>SALAH</strong></p>
<p><strong>Pernyataan 2: Pergeseran ke kiri 6 satuan</strong><br>
$g(x) = f(x-6)$ artinya geser ke <strong>kanan</strong> 6 satuan, bukan ke kiri → <strong>SALAH</strong></p>
<p><strong>Pernyataan 3: Berpotongan sumbu-$x$ di dua titik</strong><br>
$g(x) = 0 \\Rightarrow (x-4)^2 = 1 \\Rightarrow x = 3$ atau $x = 5$<br>
Ada dua titik potong → <strong>BENAR</strong></p>
<p>Pola: S, S, B → SSB. Jawaban: <strong>C</strong>.</p>`
    }
  },
  {
    id: 7,
    kategori: "Aritmatika",
    soal: `Diketahui $8 + \\sqrt{36} \\div 3 - a = 7$. Nilai dari $a$ adalah ...`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "3" },
      { huruf: "B", teks: "1" },
      { huruf: "C", teks: "$-1$" },
      { huruf: "D", teks: "$-3$" },
      { huruf: "E", teks: "$-4$" },
    ],
    jawaban: 0,
    pembahasan: {
      langkah: `<p>Kerjakan sesuai urutan operasi (akar dan pembagian lebih dulu):
$$8 + \\sqrt{36} \\div 3 - a = 7$$
$$8 + 6 \\div 3 - a = 7$$
$$8 + 2 - a = 7$$
$$10 - a = 7$$
$$a = 3$$</p>
<p>Jawaban: <strong>A</strong>.</p>`
    }
  },
  {
    id: 8,
    kategori: "Fungsi Invers",
    soal: `Didefinisikan fungsi $f$ dengan $f(x) = x - 4w$ untuk suatu bilangan real $w$. Fungsi tersebut memiliki invers $f^{-1}$ yang memenuhi $f^{-1}(w^2 + 7) = 3$. Berdasarkan informasi yang diberikan, manakah hubungan antara kuantitas $P$ dan $Q$ berikut yang benar?`,
    soalIsHtml: false,
    tabel: { P: "$w$", Q: "$0$" },
    opsi: [
      { huruf: "A", teks: "$P > Q$" },
      { huruf: "B", teks: "$P < Q$" },
      { huruf: "C", teks: "$P = Q$" },
      { huruf: "D", teks: "Tidak dapat ditentukan hubungan $P$ dan $Q$." },
    ],
    jawaban: 1,
    pembahasan: {
      langkah: `<p><strong>Mencari invers $f$:</strong><br>
$y = x - 4w \\Rightarrow x = y + 4w \\Rightarrow f^{-1}(y) = y + 4w$</p>
<p><strong>Substitusi:</strong>
$$f^{-1}(w^2 + 7) = 3$$
$$w^2 + 7 + 4w = 3$$
$$w^2 + 4w + 4 = 0$$
$$(w+2)^2 = 0 \\Rightarrow w = -2$$</p>
<p>Karena $w = -2 < 0 = Q$, maka $P < Q$. Jawaban: <strong>B</strong>.</p>`
    }
  },
  {
    id: 9,
    kategori: "Kecukupan Data",
    soal: `Fungsi $f$ dan $g$ didefinisikan sebagai $f(x) = px^2 + 2$ dan $g(x) = \\dfrac{x - q}{x + 2}$. Apakah $f(1) \\cdot g(1) > 0$?<br><br>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.<ol style="margin:10px 0 0 20px;line-height:2"><li>$p > 1$ dan $q < 1$</li><li>$p < 2$ dan $q > 0$</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup." },
      { huruf: "B", teks: "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup." },
      { huruf: "C", teks: "Pernyataan (1) dan (2) cukup, tetapi salah satu dari keduanya tidak cukup." },
      { huruf: "D", teks: "Pernyataan (1) ataupun pernyataan (2) SAJA sudah cukup." },
      { huruf: "E", teks: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p>$f(1) = p + 2$, $g(1) = \\dfrac{1-q}{3}$<br>
$f(1) \\cdot g(1) = \\dfrac{(p+2)(1-q)}{3}$<br>
Agar positif, perlu $(p+2)(1-q) > 0$.</p>
<p><strong>Pernyataan (1) saja: $p > 1$ dan $q < 1$</strong><br>
$p > 1 \\Rightarrow p+2 > 3 > 0$ dan $q < 1 \\Rightarrow 1-q > 0$, jadi hasilkali positif.<br>
Namun perlu diverifikasi apakah (1) saja cukup tanpa (2) — ya, (1) saja sudah menjamin positif.<br>
Tapi kita cek (2) sendiri:</p>
<p><strong>Pernyataan (2) saja: $p < 2$ dan $q > 0$</strong><br>
$p$ bisa $-3$ (maka $p+2 = -1 < 0$) dan $q = 0{,}5$ (maka $1-q > 0$) → hasil negatif.<br>
Atau $p = 1$, $q = 0{,}5$ → positif. Tidak dapat ditentukan → (2) saja tidak cukup.</p>
<p><strong>Gabungan (1) dan (2):</strong><br>
$1 < p < 2$ dan $0 < q < 1$ → $p+2 > 0$ dan $1-q > 0$ → pasti positif. Cukup bersama-sama.</p>
<p>Jawaban: <strong>C</strong>.</p>`
    }
  },
  {
    id: 10,
    kategori: "Sistem Persamaan Linear",
    soal: `Perhatikan sistem persamaan berikut!<br><br>$3x - y + z = 7$<br>$2x - 2y = t$<br>$y - z = 5$<br><br>Sistem persamaan tersebut memiliki solusi $x = p$, $y = q$, dan $z = r$. Pernyataan mana saja yang bernilai benar?<ol style="margin:10px 0 0 20px;line-height:2"><li>$p = 2$</li><li>$p = r$ jika $t = -10$</li><li>$p + q + r = 4$ jika $t = -3$</li><li>$3p + q - r = 17$</li></ol>`,
    soalIsHtml: true,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "(1), (2), dan (3) SAJA yang benar." },
      { huruf: "B", teks: "(1) dan (3) SAJA yang benar." },
      { huruf: "C", teks: "(2) dan (4) SAJA yang benar." },
      { huruf: "D", teks: "HANYA (4) yang benar." },
      { huruf: "E", teks: "SEMUA pilihan benar." },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p>Dari persamaan (3): $z = y - 5$. Substitusi ke (1):<br>
$3x - y + (y-5) = 7 \\Rightarrow 3x = 12 \\Rightarrow p = x = 4$</p>
<p>Dari (2): $2(4) - 2y = t \\Rightarrow y = q = \\dfrac{8-t}{2}$<br>
$r = z = y - 5 = \\dfrac{8-t}{2} - 5 = \\dfrac{-2-t}{2}$</p>
<p><strong>Pernyataan 1: $p = 2$</strong><br>
$p = 4 \\neq 2$ → <strong>SALAH</strong></p>
<p><strong>Pernyataan 2: $p = r$ jika $t = -10$</strong><br>
$r = \\dfrac{-2-(-10)}{2} = \\dfrac{8}{2} = 4 = p$ → <strong>BENAR</strong></p>
<p><strong>Pernyataan 3: $p+q+r=4$ jika $t=-3$</strong><br>
$q = \\dfrac{8-(-3)}{2} = \\dfrac{11}{2}$, $r = \\dfrac{-2-(-3)}{2} = \\dfrac{1}{2}$<br>
$p+q+r = 4 + \\dfrac{11}{2} + \\dfrac{1}{2} = 4 + 6 = 10 \\neq 4$ → <strong>SALAH</strong></p>
<p><strong>Pernyataan 4: $3p+q-r=17$</strong><br>
$3(4) + \\dfrac{8-t}{2} - \\dfrac{-2-t}{2} = 12 + \\dfrac{8-t+2+t}{2} = 12 + 5 = 17$ → <strong>BENAR</strong></p>
<p>Yang benar: (2) dan (4). Jawaban: <strong>C</strong>.</p>`
    }
  },
];
