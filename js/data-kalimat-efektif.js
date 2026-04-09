const CONFIG = {
  website:  "Latihan Bahasa Indonesia",
  topik:    "Kalimat Efektif",
  subtopik: "SNBT · Kalimat Efektif",
  judul:    "Kuis Kalimat Efektif — Bahasa Indonesia",
  nav: [
    { label: "Beranda", href: "/index.html" },
    { label: "PK 2023", href: "/contents/matematika/pk-2023.html" },
    { label: "PK 2024", href: "/contents/matematika/pk-2024.html" },
    { label: "Kalimat Efektif", href: "/contents/bahasa-indonesia/kalimat-efektif.html", active: true },
    { label: "Kalimat Inti", href: "/contents/bahasa-indonesia/kalimat-inti.html" },
  ],
};

const soalData = [
  {
    id: 1,
    kategori: "Kalimat Efektif",
    soal: `Perhatikan kalimat berikut!

> Semalam ada maling ditangkap oleh warga karena mencuri kotak amal.

Manakah yang merupakan hasil perbaikan kalimat tersebut yang paling tepat?`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "Semalam warga menangkap maling ditangkap karena mencuri kotak amal." },
      { huruf: "B", teks: "Semalam ada maling yang ditangkap oleh warga karena mencuri kotak amal." },
      { huruf: "C", teks: "Ada maling ditangkap oleh warga karena mencuri kotak amal." },
      { huruf: "D", teks: "Tadi malam ada maling ditangkap warga karena mencuri kotak amal." },
      { huruf: "E", teks: "Tadi malam warga ditangkap maling karena mencuri kotak amal." },
    ],
    jawaban: 1,
    pembahasan: {
      langkah: `<p>Kalimat asli tidak efektif karena penggunaan "ada maling ditangkap" yang tidak paralel. Perbaikan yang tepat adalah menambahkan kata "yang" sehingga menjadi "ada maling <strong>yang</strong> ditangkap oleh warga".</p>
<p>Jawaban yang tepat adalah <strong>B</strong>.</p>`
    }
  },
  {
    id: 2,
    kategori: "Kalimat Efektif",
    soal: `> (3) Kebingungan tersebut karena mereka masih belum mengetahui perbedaan dari kedua program tersebut.

Kalimat (3) perlu disempurnakan dengan cara ….`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "mengganti kata *karena* dengan *dikarenakan*" },
      { huruf: "B", teks: "mengganti kata *kebingungan* dengan *rasa bingung*" },
      { huruf: "C", teks: "menghilangkan kata *dari* setelah *perbedaan*" },
      { huruf: "D", teks: "menambahkan kata *terjadi* setelah kata *tersebut*" },
      { huruf: "E", teks: "menghilangkan kata *masih* sebelum kata *belum*" },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p>Kata "dari" setelah "perbedaan" tidak diperlukan karena membuat kalimat tidak efektif. Struktur yang benar adalah "perbedaan kedua program tersebut" tanpa kata "dari".</p>
<p>Jawaban yang tepat adalah <strong>C</strong>.</p>`
    }
  },
  {
    id: 3,
    kategori: "Kalimat Efektif",
    soal: `> (4) Oleh karena itu, penting bagi calon mahasiswa untuk mengetahui perbedaan antara D-3 dan S-1.

Kalimat (4) seharusnya ….`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "dibiarkan saja (sudah benar)" },
      { huruf: "B", teks: "Oleh karena itu, sangat penting untuk calon mahasiswa mengetahui perbedaan antara D-3 dan S-1." },
      { huruf: "C", teks: "Oleh karena itu, kita sangat penting untuk mengetahui perbedaan antara D-3 dan S-1 calon mahasiswa." },
      { huruf: "D", teks: "Oleh karena itu, mengetahui perbedaan antara D-3 dan S-1 penting bagi calon mahasiswa." },
      { huruf: "E", teks: "Oleh karena itu, bagi calon mahasiswa penting untuk mengetahui perbedaan antara D-3 dan S-1." },
    ],
    jawaban: 0,
    pembahasan: {
      langkah: `<p>Kalimat (4) sudah efektif dan tepat strukturnya. Frasa "penting bagi calon mahasiswa untuk mengetahui" sudah benar secara tata bahasa.</p>
<p>Jawaban yang tepat adalah <strong>A</strong> — kalimat sudah benar.</p>`
    }
  },
  {
    id: 4,
    kategori: "Kalimat Efektif",
    soal: `> (2) Sementara itu, dalam nasi putih dengan porsi yang sama dengan satu bungkus mi instan hanya memiliki jumlah kalori sekitar 45–50 kalori.`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "Sementara itu, dalam nasi putih dengan porsi yang sama dengan satu bungkus mi instan memuat jumlah kalori sekitar 45–50 kalori." },
      { huruf: "B", teks: "Namun, dalam nasi putih dengan porsi yang sama dengan satu bungkus mi instan hanya memiliki jumlah kalori sekitar 45–50 kalori." },
      { huruf: "C", teks: "Sementara itu, dalam nasi putih dengan porsi yang sama dengan satu bungkus mi instan hanya memiliki jumlah kalori sekitar 45–50 gram kalori." },
      { huruf: "D", teks: "Sementara itu, nasi putih dengan porsi yang sama dengan satu bungkus mi instan hanya memiliki jumlah kalori sekitar 45–50 kalori." },
      { huruf: "E", teks: "Sementara itu, dalam seporsi nasi putih dengan porsi yang sama dengan satu bungkus mi instan hanya memiliki jumlah kalori sekitar 45–50 kalori." },
    ],
    jawaban: 3,
    pembahasan: {
      langkah: `<p>Kalimat asli tidak efektif karena penggunaan "dalam nasi putih ... hanya memiliki" yang tidak memiliki subjek jelas. Perbaikan yang tepat adalah menghilangkan kata "dalam" sehingga "nasi putih" menjadi subjek yang jelas.</p>
<p>Jawaban yang tepat adalah <strong>D</strong>.</p>`
    }
  },
  {
    id: 5,
    kategori: "Kalimat Efektif",
    soal: `> (6) Jika dikonsumsi terlalu sering tanpa tambahan makanan sehat lainnya, tubuh kekurangan nutrisi akibat mi instan.

Agar logis, kalimat (6) perlu diperbaiki dengan ….`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "menghilangkan kata *jika*" },
      { huruf: "B", teks: "mengganti kata *mi* dengan *mie*" },
      { huruf: "C", teks: "menambahkan kata *mi instan* setelah *jika*" },
      { huruf: "D", teks: "menghilangkan kata *terlalu*" },
      { huruf: "E", teks: "mengganti kata *dikonsumsi* dengan *mengonsumsi*" },
    ],
    jawaban: 2,
    pembahasan: {
      langkah: `<p>Kalimat asli tidak logis karena tidak jelas apa yang dikonsumsi. Perlu menambahkan objek "mi instan" setelah "jika" sehingga kalimat menjadi: "Jika <strong>mi instan</strong> dikonsumsi terlalu sering ..."</p>
<p>Jawaban yang tepat adalah <strong>C</strong>.</p>`
    }
  },
  {
    id: 6,
    kategori: "Kalimat Efektif",
    soal: `> Hasilnya menunjukkan puncak performa setiap orang berbeda-beda dan hal itu bergantung pada waktu tidur mereka.

Kata *menunjukkan* pada kalimat (5) seharusnya ….`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "dibiarkan saja (sudah benar)" },
      { huruf: "B", teks: "diganti dengan *menunjukan*" },
      { huruf: "C", teks: "diikuti kata *bahwa*" },
      { huruf: "D", teks: "didahului kata *akan*" },
      { huruf: "E", teks: "didahului kata *adalah*" },
    ],
    jawaban: 0,
    pembahasan: {
      langkah: `<p>Kata "menunjukkan" sudah benar secara ejaan dan penggunaannya dalam kalimat tersebut sudah tepat. Kata "menunjukan" adalah bentuk yang salah.</p>
<p>Jawaban yang tepat adalah <strong>A</strong> — kata sudah benar.</p>`
    }
  },
];
