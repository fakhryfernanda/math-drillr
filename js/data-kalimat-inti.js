const CONFIG = {
  website:  "Latihan Bahasa Indonesia",
  topik:    "Kalimat Inti",
  subtopik: "SNBT · Kalimat Inti",
  judul:    "Latihan Kalimat Inti — Bahasa Indonesia",
  nav: [
    { label: "Beranda", href: "/index.html" },
    { label: "PK 2023", href: "/contents/matematika/pk-2023.html" },
    { label: "PK 2024", href: "/contents/matematika/pk-2024.html" },
    { label: "Kalimat Efektif", href: "/contents/bahasa-indonesia/kalimat-efektif.html" },
    { label: "Kalimat Inti", href: "/contents/bahasa-indonesia/kalimat-inti.html", active: true },
  ],
};

const soalData = [
  {
    id: 1,
    kategori: "Kalimat Inti",
    soal: `> Akibatnya, nasi merah diproses secara lebih lambat dalam tubuh sehingga energi yang dihasilkan dari pemrosesan itu pun akan diberikan kepada tubuh secara bertahap.

Manakah kalimat yang paling tepat sebagai inti kalimat di atas?`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "Nasi diproses." },
      { huruf: "B", teks: "Nasi diproses lebih lambat." },
      { huruf: "C", teks: "Nasi merah diproses lambat dalam tubuh." },
      { huruf: "D", teks: "Nasi merah diproses sehingga energi dihasilkan." },
      { huruf: "E", teks: "Nasi diproses sehingga energi diberikan bertahap." },
    ],
    jawaban: 3,
    pembahasan: {
      langkah: `<p>Inti kalimat adalah bagian paling pokok yang menyampaikan pesan utama. Kalimat tersebut memiliki dua klausa utama yang dihubungkan dengan "sehingga": (1) nasi merah diproses lebih lambat, (2) energi diberikan secara bertahap.</p>
<p>Inti yang paling tepat mencakup kedua gagasan pokok tersebut: "Nasi merah diproses sehingga energi dihasilkan".</p>
<p>Jawaban yang tepat adalah <strong>D</strong>.</p>`
    }
  },
  {
    id: 2,
    kategori: "Kalimat Inti",
    soal: `> Dalam laporan berjudul "What a Difference a Dad Makes: Paternal Involvement and Its Effects on Children's Education (PIECE) Study" yang diterbitkan pada 2023, para peneliti menemukan sesuatu yang menarik, yakni anak-anak akan berprestasi lebih baik di sekolah dasar jika ayah mereka secara teratur menghabiskan waktu bersama dalam aktivitas interaktif, seperti membaca, bermain, bercerita, menggambar, dan bernyanyi.

Inti kalimat (5) dalam teks tersebut adalah …`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "Laporan diterbitkan pada 2023." },
      { huruf: "B", teks: "Peneliti menemukan sesuatu." },
      { huruf: "C", teks: "Ayah menghabiskan waktu bersama anak." },
      { huruf: "D", teks: "Peneliti menemukan anak berprestasi." },
      { huruf: "E", teks: "Anak berprestasi menghabiskan waktu bersama ayah." },
    ],
    jawaban: 3,
    pembahasan: {
      langkah: `<p>Inti kalimat adalah pokok pikiran utama. Kalimat ini memiliki struktur: "para peneliti menemukan sesuatu yang menarik, yakni anak-anak akan berprestasi lebih baik ..."</p>
<p>Inti utamanya adalah: subjek (peneliti) + predikat (menemukan) + objek/keterangan (anak berprestasi).</p>
<p>Jawaban yang tepat adalah <strong>D</strong>.</p>`
    }
  },
  {
    id: 3,
    kategori: "Kalimat Inti",
    soal: `> INTP biasanya memiliki imajinasi yang luas, rasa ingin tahu yang tinggi, dan kemampuan analisis yang tajam.

Inti kalimat tersebut adalah ...`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "INTP biasanya memiliki imajinasi." },
      { huruf: "B", teks: "INTP memiliki imajinasi luas." },
      { huruf: "C", teks: "INTP memiliki imajinasi yang luas." },
      { huruf: "D", teks: "INTP memiliki imajinasi." },
      { huruf: "E", teks: "INTP memiliki imajinasi, rasa ingin tahu, dan kemampuan analisis." },
    ],
    jawaban: 4,
    pembahasan: {
      langkah: `<p>Inti kalimat mencakup unsur subjek, predikat, dan objek/pelengkap yang paling pokok. Kalimat ini memiliki subjek "INTP", predikat "memiliki", dan tiga objek: imajinasi yang luas, rasa ingin tahu yang tinggi, dan kemampuan analisis yang tajam.</p>
<p>Inti yang paling lengkap mencakup ketiga objek tersebut.</p>
<p>Jawaban yang tepat adalah <strong>E</strong>.</p>`
    }
  },
  {
    id: 4,
    kategori: "Kalimat Inti",
    soal: `> Akhir-akhir ini, makin tampak penurunan nilai sopan santun yang dimiliki generasi masa kini.

Kalimat manakah yang paling tepat sebagai kalimat inti nomor (2)?`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "Penurunan nilai sopan santun yang dimiliki generasi masa kini." },
      { huruf: "B", teks: "Generasi masa kini memiliki penurunan sopan santun." },
      { huruf: "C", teks: "Penurunan nilai sopan santun generasi masa kini." },
      { huruf: "D", teks: "Penurunan nilai sopan santun tampak." },
      { huruf: "E", teks: "Nilai sopan santun generasi masa kini." },
    ],
    jawaban: 3,
    pembahasan: {
      langkah: `<p>Inti kalimat adalah unsur paling pokok: subjek + predikat (+ objek jika diperlukan). Kalimat ini memiliki subjek "penurunan nilai sopan santun" dan predikat "tampak". Keterangan "akhir-akhir ini" dan "yang dimiliki generasi masa kini" bukan inti.</p>
<p>Inti paling pokok: "Penurunan nilai sopan santun tampak."</p>
<p>Jawaban yang tepat adalah <strong>D</strong>.</p>`
    }
  },
  {
    id: 5,
    kategori: "Kalimat Inti",
    soal: `> Luka pada penderita diabetes sulit sembuh karena ada gangguan pada sistem peredaran darah yang membuat aliran oksigen dan nutrisi menuju area luka menjadi terhambat.

Manakah yang paling tepat sebagai inti kalimat (1)?`,
    soalIsHtml: false,
    tabel: null,
    opsi: [
      { huruf: "A", teks: "Penderita diabetes sulit sembuh." },
      { huruf: "B", teks: "Penderita diabetes sulit sembuh karena ada gangguan." },
      { huruf: "C", teks: "Diabetes sulit sembuh." },
      { huruf: "D", teks: "Luka sulit sembuh." },
      { huruf: "E", teks: "Luka sembuh." },
    ],
    jawaban: 3,
    pembahasan: {
      langkah: `<p>Inti kalimat adalah bagian paling pokok. Subjek kalimat ini adalah "luka" (bukan "penderita diabetes"), predikatnya "sulit sembuh". Keterangan "pada penderita diabetes" dan klausa "karena ..." bukan inti.</p>
<p>Inti paling pokok: "Luka sulit sembuh."</p>
<p>Jawaban yang tepat adalah <strong>D</strong>.</p>`
    }
  },
];
