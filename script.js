// ============================================================
// LEARN2BUILD — script.js
// 50-lesson array + all interactive logic
// ============================================================

const lessons = [
  {
    id: 1,
    title: "Apa itu HTML",
    content: `HTML (HyperText Markup Language) adalah bahasa standar untuk membuat halaman web. HTML bukan bahasa pemrograman — ia adalah bahasa <strong>markup</strong> yang menggunakan tag untuk mendeskripsikan struktur konten. Browser membaca file HTML dan menampilkannya sebagai halaman web yang bisa kita lihat.\n\n<strong>Fakta penting:</strong>\n• HTML menggunakan tag yang ditulis dalam tanda kurung sudut, seperti <code>&lt;tag&gt;</code>\n• Setiap tag biasanya memiliki pasangan pembuka dan penutup\n• File HTML disimpan dengan ekstensi <code>.html</code>`,
    example: `<!DOCTYPE html>\n<html>\n  <head>\n    <title>Halaman Pertamaku</title>\n  </head>\n  <body>\n    <h1>Halo, Dunia!</h1>\n    <p>Ini adalah halaman web pertamaku.</p>\n  </body>\n</html>`,
    challenge: "Buat sebuah paragraf dengan teks 'Saya sedang belajar HTML!' menggunakan tag &lt;p&gt;."
  },
  {
    id: 2,
    title: "Struktur Dasar HTML",
    content: `Setiap halaman HTML yang benar memiliki struktur dasar yang wajib ada. Struktur ini terdiri dari beberapa bagian penting:\n\n• <code>&lt;!DOCTYPE html&gt;</code> — Deklarasi tipe dokumen, memberitahu browser bahwa ini HTML5\n• <code>&lt;html&gt;</code> — Elemen akar yang membungkus semua konten\n• <code>&lt;head&gt;</code> — Berisi informasi meta tentang halaman (tidak ditampilkan di browser)\n• <code>&lt;title&gt;</code> — Judul yang muncul di tab browser\n• <code>&lt;body&gt;</code> — Semua konten yang ditampilkan kepada user`,
    example: `<!DOCTYPE html>\n<html lang="id">\n  <head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Judul Halaman</title>\n  </head>\n  <body>\n    <p>Konten halaman ada di sini.</p>\n  </body>\n</html>`,
    challenge: "Buat struktur HTML dasar yang lengkap dengan title 'Halaman Latihan' dan sebuah paragraf bertuliskan 'Ini latihan saya'."
  },
  {
    id: 3,
    title: "Heading",
    content: `Heading (judul) digunakan untuk membuat hierarki judul di halaman web. HTML menyediakan 6 tingkat heading dari <code>&lt;h1&gt;</code> hingga <code>&lt;h6&gt;</code>.\n\n• <code>&lt;h1&gt;</code> — Heading paling besar & paling penting (judul utama)\n• <code>&lt;h2&gt;</code> — Sub judul\n• <code>&lt;h3&gt;</code> — Sub-sub judul\n• ... hingga &lt;h6&gt; yang paling kecil\n\n<strong>Tips:</strong> Gunakan hanya satu <code>&lt;h1&gt;</code> per halaman untuk SEO yang baik!`,
    example: `<h1>Judul Utama</h1>\n<h2>Sub Judul</h2>\n<h3>Sub-Sub Judul</h3>\n<h4>Judul Level 4</h4>\n<h5>Judul Level 5</h5>\n<h6>Judul Level 6</h6>`,
    challenge: "Buat heading h1 bertuliskan nama kamu, lalu heading h2 bertuliskan 'Hobi saya', dan heading h3 bertuliskan salah satu hobimu."
  },
  {
    id: 4,
    title: "Paragraf",
    content: `Tag <code>&lt;p&gt;</code> digunakan untuk membuat paragraf teks. Browser secara otomatis menambahkan spasi sebelum dan sesudah setiap paragraf.\n\n<strong>Penting diketahui:</strong>\n• Spasi ekstra dan baris baru dalam kode HTML diabaikan oleh browser\n• Untuk membuat baris baru di dalam paragraf, gunakan tag <code>&lt;br&gt;</code>\n• Setiap paragraf baru sebaiknya menggunakan tag <code>&lt;p&gt;</code> yang baru`,
    example: `<p>Ini adalah paragraf pertama. Teks akan mengalir dan wrap otomatis.</p>\n\n<p>Ini paragraf kedua. Browser menambahkan jarak antar paragraf secara otomatis.</p>\n\n<p>Paragraf ketiga bisa berisi teks sepanjang apapun dan browser akan mengelolanya.</p>`,
    challenge: "Buat tiga paragraf: pertama tentang nama dan asalmu, kedua tentang hobimu, ketiga tentang cita-citamu."
  },
  {
    id: 5,
    title: "Line Break",
    content: `Tag <code>&lt;br&gt;</code> (break) digunakan untuk membuat baris baru di dalam konten tanpa memulai paragraf baru. Tag <code>&lt;br&gt;</code> adalah <em>self-closing tag</em> — tidak membutuhkan tag penutup.\n\n<strong>Kapan menggunakan &lt;br&gt;?</strong>\n• Ketika kamu ingin baris baru tapi masih dalam konteks yang sama\n• Contoh: menulis alamat, puisi, atau lirik lagu\n\n<strong>Hindari menggunakan &lt;br&gt;</strong> berulang kali hanya untuk membuat spasi — gunakan CSS sebagai gantinya.`,
    example: `<p>\n  Jalan Merdeka No. 17<br>\n  Kelurahan Menteng<br>\n  Jakarta Pusat 10310<br>\n  Indonesia\n</p>\n\n<p>Baris pertama<br>Baris kedua<br>Baris ketiga</p>`,
    challenge: "Buat sebuah paragraf berisi alamat rumahmu (atau alamat fiktif) dengan setiap baris dipisah menggunakan &lt;br&gt;."
  },
  {
    id: 6,
    title: "Text Formatting",
    content: `HTML memiliki berbagai tag untuk memformat teks agar terlihat berbeda:\n\n• <code>&lt;strong&gt;</code> — Teks <strong>tebal</strong> (penting secara semantik)\n• <code>&lt;em&gt;</code> — Teks <em>miring/italic</em> (penekanan)\n• <code>&lt;u&gt;</code> — Teks <u>bergaris bawah</u>\n• <code>&lt;s&gt;</code> — Teks <s>tercoret</s>\n• <code>&lt;mark&gt;</code> — Teks <mark>ditandai/highlight</mark>\n• <code>&lt;small&gt;</code> — Teks berukuran lebih kecil\n• <code>&lt;sub&gt;</code> — Teks subscript (H₂O)\n• <code>&lt;sup&gt;</code> — Teks superscript (x²)`,
    example: `<p>Teks <strong>tebal</strong> digunakan untuk hal penting.</p>\n<p>Teks <em>miring</em> untuk penekanan.</p>\n<p>Teks <u>bergaris bawah</u>.</p>\n<p>Harga <s>Rp 100.000</s> Rp 75.000</p>\n<p>Rumus air: H<sub>2</sub>O</p>\n<p>Kuadrat: 2<sup>2</sup> = 4</p>\n<p><mark>Ini teks yang di-highlight</mark></p>`,
    challenge: "Buat kalimat yang menggunakan minimal 3 jenis formatting berbeda: tebal, miring, dan highlight."
  },
  {
    id: 7,
    title: "Komentar HTML",
    content: `Komentar HTML adalah teks yang ada di dalam kode tetapi <strong>tidak ditampilkan</strong> di browser. Komentar sangat berguna untuk:\n\n• Menjelaskan kode kepada diri sendiri atau tim\n• Menonaktifkan sementara sebagian kode (debugging)\n• Memberikan catatan atau instruksi\n\n<strong>Sintaks:</strong> <code>&lt;!-- isi komentar --&gt;</code>\n\n<strong>Ingat:</strong> Komentar tetap bisa dilihat jika user membuka "View Source" di browser, jadi jangan menaruh informasi sensitif di komentar!`,
    example: `<!-- Ini adalah komentar, tidak akan ditampilkan di browser -->\n\n<h1>Judul Website</h1>\n\n<!-- TODO: tambahkan gambar hero di sini -->\n\n<p>Selamat datang di website kami.</p>\n\n<!-- \n  Ini komentar\n  multi-baris\n-->`,
    challenge: "Buat halaman dengan sebuah heading dan paragraf, lalu tambahkan minimal 2 komentar yang menjelaskan kode tersebut."
  },
  {
    id: 8,
    title: "Link (Anchor)",
    content: `Tag <code>&lt;a&gt;</code> (anchor) digunakan untuk membuat hyperlink ke halaman lain, file, email, atau lokasi di halaman yang sama.\n\n<strong>Atribut penting:</strong>\n• <code>href</code> — URL tujuan link\n• <code>target="_blank"</code> — Buka di tab baru\n• <code>target="_self"</code> — Buka di tab yang sama (default)\n\n<strong>Jenis link:</strong>\n• Link absolut: <code>href="https://google.com"</code>\n• Link relatif: <code>href="tentang.html"</code>\n• Link email: <code>href="mailto:email@example.com"</code>\n• Link ke bagian halaman: <code>href="#section-id"</code>`,
    example: `<!-- Link ke website lain -->\n<a href="https://www.google.com" target="_blank">Buka Google</a>\n\n<!-- Link ke halaman lain di website kita -->\n<a href="tentang.html">Halaman Tentang Kami</a>\n\n<!-- Link email -->\n<a href="mailto:hello@example.com">Kirim Email</a>\n\n<!-- Link ke bagian halaman -->\n<a href="#kontak">Ke Bagian Kontak</a>`,
    challenge: "Buat 2 link: satu ke website favoritmu (buka di tab baru) dan satu link email ke alamat emailmu."
  },
  {
    id: 9,
    title: "Image",
    content: `Tag <code>&lt;img&gt;</code> digunakan untuk menampilkan gambar di halaman web. Tag ini adalah self-closing tag.\n\n<strong>Atribut penting:</strong>\n• <code>src</code> — Path/URL gambar (wajib)\n• <code>alt</code> — Teks alternatif jika gambar gagal dimuat (wajib untuk aksesibilitas)\n• <code>width</code> — Lebar gambar (px atau %)\n• <code>height</code> — Tinggi gambar\n\n<strong>Sumber gambar:</strong>\n• Gambar lokal: <code>src="gambar/foto.jpg"</code>\n• Gambar dari internet: <code>src="https://url-gambar.com/foto.jpg"</code>`,
    example: `<!-- Gambar dari URL -->\n<img src="https://via.placeholder.com/300x200" alt="Gambar Contoh" width="300">\n\n<!-- Gambar dengan ukuran tertentu -->\n<img \n  src="https://picsum.photos/400/200" \n  alt="Foto Acak"\n  width="400"\n  height="200"\n>`,
    challenge: "Tampilkan sebuah gambar dari URL https://picsum.photos/350/200 dengan alt text 'Foto Alam Indah' dan lebar 350px."
  },
  {
    id: 10,
    title: "List",
    content: `HTML memiliki dua jenis list utama:\n\n<strong>1. Unordered List (ul)</strong> — List dengan bullet point\n• Menggunakan tag <code>&lt;ul&gt;</code> sebagai container\n• Setiap item menggunakan tag <code>&lt;li&gt;</code>\n\n<strong>2. Ordered List (ol)</strong> — List dengan nomor\n• Menggunakan tag <code>&lt;ol&gt;</code> sebagai container\n• Setiap item menggunakan tag <code>&lt;li&gt;</code>\n\n<strong>3. Description List (dl)</strong> — List deskripsi (term + definition)\n\nList juga bisa di-<em>nest</em> (list di dalam list) untuk membuat sub-item.`,
    example: `<!-- Unordered List -->\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>\n\n<!-- Ordered List -->\n<ol>\n  <li>Buka browser</li>\n  <li>Ketik URL</li>\n  <li>Tekan Enter</li>\n</ol>\n\n<!-- List Bersarang -->\n<ul>\n  <li>Frontend\n    <ul>\n      <li>HTML</li>\n      <li>CSS</li>\n    </ul>\n  </li>\n  <li>Backend</li>\n</ul>`,
    challenge: "Buat sebuah ordered list berisi 5 langkah cara membuat mie instan, dan sebuah unordered list berisi 3 bahan yang dibutuhkan."
  },
  {
    id: 11,
    title: "Table Dasar",
    content: `Tabel digunakan untuk menampilkan data dalam format baris dan kolom. Komponen dasar tabel HTML:\n\n• <code>&lt;table&gt;</code> — Container tabel utama\n• <code>&lt;tr&gt;</code> — Table Row (baris)\n• <code>&lt;th&gt;</code> — Table Header (judul kolom, teks tebal & center)\n• <code>&lt;td&gt;</code> — Table Data (sel data biasa)\n\n<strong>Struktur:</strong> Tabel dibaca dari atas ke bawah. Setiap <code>&lt;tr&gt;</code> adalah satu baris, dan di dalamnya terdapat <code>&lt;td&gt;</code> atau <code>&lt;th&gt;</code> untuk setiap kolom.`,
    example: `<table border="1">\n  <tr>\n    <th>Nama</th>\n    <th>Umur</th>\n    <th>Kota</th>\n  </tr>\n  <tr>\n    <td>Budi</td>\n    <td>20</td>\n    <td>Jakarta</td>\n  </tr>\n  <tr>\n    <td>Ani</td>\n    <td>22</td>\n    <td>Bandung</td>\n  </tr>\n</table>`,
    challenge: "Buat tabel dengan 3 kolom (Mata Pelajaran, Nilai, Keterangan) dan isi dengan 3 baris data nilai pelajaran."
  },
  {
    id: 12,
    title: "Table Lanjutan",
    content: `Tabel HTML memiliki fitur lanjutan untuk pengelompokan dan penggabungan sel:\n\n<strong>Elemen pengelompokan:</strong>\n• <code>&lt;thead&gt;</code> — Kelompok header tabel\n• <code>&lt;tbody&gt;</code> — Kelompok body/isi tabel\n• <code>&lt;tfoot&gt;</code> — Kelompok footer tabel\n\n<strong>Penggabungan sel:</strong>\n• <code>colspan="2"</code> — Menggabungkan sel secara horizontal (kolom)\n• <code>rowspan="2"</code> — Menggabungkan sel secara vertikal (baris)\n\n<strong>Caption:</strong>\n• <code>&lt;caption&gt;</code> — Judul/keterangan tabel`,
    example: `<table border="1">\n  <caption>Data Nilai Siswa</caption>\n  <thead>\n    <tr>\n      <th colspan="2">Informasi Siswa</th>\n      <th>Nilai</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td rowspan="2">Budi</td>\n      <td>Matematika</td>\n      <td>85</td>\n    </tr>\n    <tr>\n      <td>Bahasa Indonesia</td>\n      <td>90</td>\n    </tr>\n  </tbody>\n  <tfoot>\n    <tr>\n      <td colspan="2">Rata-rata</td>\n      <td>87.5</td>\n    </tr>\n  </tfoot>\n</table>`,
    challenge: "Buat tabel jadwal pelajaran dengan menggunakan thead, tbody, dan minimal satu colspan atau rowspan."
  },
  {
    id: 13,
    title: "Div",
    content: `<code>&lt;div&gt;</code> (division) adalah elemen kontainer generik yang digunakan untuk mengelompokkan konten. Div adalah elemen <strong>block-level</strong>, artinya ia selalu mulai dari baris baru dan mengambil seluruh lebar yang tersedia.\n\n<strong>Kegunaan div:</strong>\n• Mengelompokkan elemen terkait\n• Membuat layout halaman dengan CSS\n• Mengatur style ke kelompok elemen sekaligus\n\n<strong>Ingat:</strong> Div tidak memiliki makna semantik — gunakan elemen semantik seperti <code>&lt;header&gt;</code>, <code>&lt;section&gt;</code>, dll. jika memungkinkan. Div cocok sebagai wrapper/container layout.`,
    example: `<div style="background: lightblue; padding: 10px; margin: 10px;">\n  <h2>Kartu Profil</h2>\n  <p>Ini adalah konten di dalam div pertama.</p>\n</div>\n\n<div style="background: lightgreen; padding: 10px; margin: 10px;">\n  <h2>Konten Lain</h2>\n  <p>Ini adalah div berbeda yang bisa di-style secara terpisah.</p>\n</div>`,
    challenge: "Buat 2 div, masing-masing dengan warna background berbeda, yang berisi heading dan paragraf."
  },
  {
    id: 14,
    title: "Span",
    content: `<code>&lt;span&gt;</code> adalah elemen kontainer generik seperti <code>&lt;div&gt;</code>, tetapi <strong>inline</strong>. Artinya, span tidak membuat baris baru — ia berada di dalam aliran teks.\n\n<strong>Perbedaan div vs span:</strong>\n• <code>&lt;div&gt;</code> — Block element, untuk membungkus elemen-elemen besar\n• <code>&lt;span&gt;</code> — Inline element, untuk membungkus teks di dalam paragraf\n\n<strong>Kegunaan span:</strong>\n• Memberi style pada sebagian teks\n• Menargetkan teks tertentu dengan JavaScript\n• Memberi warna atau formatting pada kata tertentu`,
    example: `<p>\n  Ini adalah teks biasa, dan \n  <span style="color: red; font-weight: bold;">ini teks merah tebal</span>, \n  lalu teks biasa lagi.\n</p>\n\n<p>\n  Harga: <span style="color: green;">Rp 50.000</span> \n  <span style="text-decoration: line-through; color: gray;">Rp 75.000</span>\n</p>`,
    challenge: "Buat paragraf yang memiliki beberapa kata dengan warna berbeda menggunakan tag &lt;span&gt; dengan inline style."
  },
  {
    id: 15,
    title: "Attribute HTML",
    content: `Atribut memberikan informasi tambahan tentang elemen HTML. Atribut selalu ditulis di tag pembuka dengan format: <code>nama="nilai"</code>\n\n<strong>Atribut umum (global attributes):</strong>\n• <code>id</code> — ID unik untuk elemen (harus unik di seluruh halaman)\n• <code>class</code> — Kelas untuk styling CSS / pengelompokan\n• <code>style</code> — CSS inline langsung di elemen\n• <code>title</code> — Tooltip saat hover\n• <code>lang</code> — Bahasa konten\n• <code>hidden</code> — Menyembunyikan elemen\n\n<strong>Atribut boolean</strong> adalah atribut yang cukup ditulis namanya saja tanpa nilai, contoh: <code>disabled</code>, <code>required</code>, <code>readonly</code>`,
    example: `<!-- Contoh berbagai atribut -->\n<h1 id="judul-utama" class="heading-besar" title="Ini judul utama">\n  Selamat Datang\n</h1>\n\n<p class="teks-pengantar" style="color: navy;">\n  Ini paragraf dengan class dan style.\n</p>\n\n<button disabled>Tombol Non-aktif</button>\n\n<input type="text" placeholder="Ketik di sini" required>`,
    challenge: "Buat sebuah paragraf dengan id='perkenalan', class='teks-utama', dan title='Tentang saya', berisi teks perkenalan singkat."
  },
  {
    id: 16,
    title: "Semantic HTML",
    content: `HTML Semantik menggunakan elemen yang <strong>bermakna</strong> — tag yang menjelaskan isi kontennya, bukan hanya cara menampilkannya.\n\n<strong>Mengapa penting?</strong>\n• Meningkatkan aksesibilitas (screen reader)\n• Lebih baik untuk SEO\n• Kode lebih mudah dibaca dan dipahami\n\n<strong>Elemen semantik utama:</strong>\n• <code>&lt;header&gt;</code> — Bagian kepala halaman/seksi\n• <code>&lt;nav&gt;</code> — Navigasi\n• <code>&lt;main&gt;</code> — Konten utama halaman\n• <code>&lt;section&gt;</code> — Bagian/seksi konten\n• <code>&lt;article&gt;</code> — Konten mandiri (blog post, berita)\n• <code>&lt;aside&gt;</code> — Konten sampingan (sidebar)\n• <code>&lt;footer&gt;</code> — Bagian bawah halaman`,
    example: `<header>\n  <h1>Website Saya</h1>\n  <nav>\n    <a href="/">Home</a>\n    <a href="/tentang">Tentang</a>\n  </nav>\n</header>\n\n<main>\n  <section>\n    <h2>Artikel Terbaru</h2>\n    <article>\n      <h3>Judul Artikel</h3>\n      <p>Isi artikel...</p>\n    </article>\n  </section>\n  <aside>\n    <p>Widget sidebar...</p>\n  </aside>\n</main>\n\n<footer>\n  <p>&copy; 2024 Website Saya</p>\n</footer>`,
    challenge: "Buat struktur halaman sederhana menggunakan minimal 4 elemen semantik: header, nav, main, dan footer."
  },
  {
    id: 17,
    title: "Struktur Layout Website",
    content: `Layout website modern umumnya mengikuti pola standar yang terdiri dari beberapa zona:\n\n<strong>Zona layout umum:</strong>\n1. <strong>Header</strong> — Logo dan navigasi di atas\n2. <strong>Hero / Banner</strong> — Bagian pembuka yang menonjol\n3. <strong>Content Area</strong> — Konten utama halaman\n4. <strong>Sidebar</strong> — (opsional) info tambahan di samping\n5. <strong>Footer</strong> — Info di bawah halaman\n\n<strong>Tips layout:</strong>\n• Gunakan elemen semantik untuk setiap zona\n• CSS Flexbox atau Grid untuk mengatur posisi\n• Bootstrap menyederhanakan ini dengan grid system`,
    example: `<!DOCTYPE html>\n<html>\n<body>\n\n  <!-- ZONA 1: Header -->\n  <header style="background:#333;color:white;padding:10px">\n    <h1>Logo</h1>\n    <nav>Menu | Menu | Menu</nav>\n  </header>\n\n  <!-- ZONA 2: Hero -->\n  <section style="background:#4a90d9;color:white;padding:40px;text-align:center">\n    <h2>Selamat Datang!</h2>\n    <p>Tagline website di sini</p>\n    <button>Mulai Sekarang</button>\n  </section>\n\n  <!-- ZONA 3: Content -->\n  <main style="padding:20px">\n    <p>Konten utama halaman...</p>\n  </main>\n\n  <!-- ZONA 4: Footer -->\n  <footer style="background:#333;color:white;padding:10px;text-align:center">\n    <p>Footer © 2024</p>\n  </footer>\n\n</body>\n</html>`,
    challenge: "Buat layout website lengkap dengan header (berisi nama website), hero section (berisi judul besar dan tombol), main content, dan footer."
  },
  {
    id: 18,
    title: "Header Section",
    content: `Bagian <code>&lt;header&gt;</code> biasanya berisi logo, nama brand, dan navigasi. Ini adalah bagian pertama yang dilihat user saat mengunjungi website.\n\n<strong>Elemen umum dalam header:</strong>\n• Logo atau nama brand (biasanya h1 atau img)\n• Navigasi utama (&lt;nav&gt;)\n• Mungkin juga: search bar, tombol login\n\n<strong>Tips desain header:</strong>\n• Buat header sticky (tetap di atas) untuk UX yang baik\n• Pertahankan branding yang konsisten\n• Pastikan navigasi mudah diakses`,
    example: `<header style="background:#2c3e50;color:white;padding:15px 30px;display:flex;justify-content:space-between;align-items:center">\n  \n  <!-- Brand / Logo -->\n  <div>\n    <h1 style="margin:0;font-size:1.5rem">🚀 MyWebsite</h1>\n    <small>Belajar Coding Bersama</small>\n  </div>\n\n  <!-- Navigasi -->\n  <nav>\n    <a href="#" style="color:white;margin:0 10px;text-decoration:none">Home</a>\n    <a href="#" style="color:white;margin:0 10px;text-decoration:none">Tentang</a>\n    <a href="#" style="color:white;margin:0 10px;text-decoration:none">Kontak</a>\n  </nav>\n\n</header>`,
    challenge: "Buat header website dengan logo teks di sebelah kiri dan 3 link navigasi di sebelah kanan, dengan latar belakang gelap."
  },
  {
    id: 19,
    title: "Navigation Bar",
    content: `Navigasi bar (navbar) adalah elemen penting yang membantu user berpindah antar halaman atau bagian website. Gunakan tag <code>&lt;nav&gt;</code> untuk membungkus navigasi.\n\n<strong>Jenis navigasi:</strong>\n• <strong>Horizontal navbar</strong> — Link berjajar horizontal (paling umum)\n• <strong>Vertical navbar</strong> — Link berjajar vertikal (sidebar)\n• <strong>Dropdown menu</strong> — Menu yang muncul saat hover/klik\n\n<strong>Best practice:</strong>\n• Gunakan <code>&lt;ul&gt;</code> dan <code>&lt;li&gt;</code> untuk struktur semantik yang baik\n• Tandai halaman aktif dengan class 'active'\n• Pastikan accessible dengan keyboard`,
    example: `<nav style="background:#34495e;padding:0 20px">\n  <ul style="list-style:none;margin:0;padding:0;display:flex">\n    <li>\n      <a href="index.html" \n         style="display:block;color:white;padding:15px 20px;text-decoration:none;background:#2c3e50">\n        Home\n      </a>\n    </li>\n    <li>\n      <a href="about.html" \n         style="display:block;color:white;padding:15px 20px;text-decoration:none">\n        Tentang\n      </a>\n    </li>\n    <li>\n      <a href="contact.html" \n         style="display:block;color:white;padding:15px 20px;text-decoration:none">\n        Kontak\n      </a>\n    </li>\n  </ul>\n</nav>`,
    challenge: "Buat navbar horizontal dengan setidaknya 4 menu item menggunakan ul/li, dan tandai salah satunya sebagai 'aktif' dengan warna berbeda."
  },
  {
    id: 20,
    title: "Section & Article",
    content: `<strong>&lt;section&gt;</strong> dan <strong>&lt;article&gt;</strong> keduanya adalah elemen semantik, tapi dengan tujuan berbeda:\n\n<strong>&lt;section&gt;</strong>\n• Mengelompokkan konten yang tematik terkait\n• Biasanya memiliki heading (&lt;h2&gt;, &lt;h3&gt;, dll.)\n• Contoh: seksi "Tentang Kami", seksi "Produk"\n\n<strong>&lt;article&gt;</strong>\n• Konten yang berdiri sendiri dan bisa dipublikasikan secara independen\n• Contoh: posting blog, berita, review produk, komentar\n• Konten di dalam &lt;article&gt; masih bermakna di luar konteks halaman induk`,
    example: `<main>\n  <!-- Section: seksi bertema -->\n  <section id="berita-terbaru">\n    <h2>Berita Terbaru</h2>\n    \n    <!-- Article: konten mandiri -->\n    <article>\n      <h3>HTML 5.1 Dirilis!</h3>\n      <p>Tanggal: 1 Januari 2024</p>\n      <p>Versi terbaru HTML menghadirkan fitur-fitur baru yang menakjubkan...</p>\n    </article>\n\n    <article>\n      <h3>CSS Grid Makin Populer</h3>\n      <p>Tanggal: 15 Januari 2024</p>\n      <p>Developer semakin banyak menggunakan CSS Grid untuk layout...</p>\n    </article>\n  </section>\n</main>`,
    challenge: "Buat sebuah section 'Blog Saya' yang berisi 2 article, masing-masing dengan judul, tanggal, dan paragraf isi."
  },
  {
    id: 21,
    title: "Footer",
    content: `<code>&lt;footer&gt;</code> adalah bagian paling bawah halaman web. Footer biasanya berisi informasi tambahan yang tidak masuk ke konten utama.\n\n<strong>Isi umum footer:</strong>\n• Copyright notice\n• Link ke halaman penting (Privacy Policy, Terms of Service)\n• Kontak singkat\n• Link media sosial\n• Peta situs sederhana\n\n<strong>Catatan:</strong> Footer bisa digunakan di dalam <code>&lt;article&gt;</code> atau <code>&lt;section&gt;</code> juga, bukan hanya di level halaman utama.`,
    example: `<footer style="background:#2c3e50;color:#ecf0f1;padding:30px;text-align:center">\n  \n  <!-- Kolom Info -->\n  <div style="margin-bottom:20px">\n    <h3 style="color:white">MyWebsite</h3>\n    <p>Platform belajar coding terbaik untuk pemula.</p>\n  </div>\n\n  <!-- Link Cepat -->\n  <div style="margin-bottom:20px">\n    <a href="#" style="color:#bdc3c7;margin:0 10px;text-decoration:none">Home</a>\n    <a href="#" style="color:#bdc3c7;margin:0 10px;text-decoration:none">Tentang</a>\n    <a href="#" style="color:#bdc3c7;margin:0 10px;text-decoration:none">Kontak</a>\n  </div>\n\n  <!-- Copyright -->\n  <p style="margin:0;font-size:0.85rem;color:#95a5a6">\n    &copy; 2024 MyWebsite. Semua Hak Dilindungi.\n  </p>\n\n</footer>`,
    challenge: "Buat footer website dengan nama brand, 3 link navigasi, dan teks copyright."
  },
  {
    id: 22,
    title: "Grouping Content",
    content: `Mengelompokkan konten adalah teknik penting dalam HTML untuk mengorganisasi elemen-elemen yang berhubungan. Ada beberapa cara:\n\n<strong>Elemen pengelompokan:</strong>\n• <code>&lt;div&gt;</code> — Pengelompokan block umum\n• <code>&lt;span&gt;</code> — Pengelompokan inline umum\n• <code>&lt;figure&gt;</code> — Konten mandiri seperti gambar atau diagram\n• <code>&lt;figcaption&gt;</code> — Keterangan untuk elemen figure\n• <code>&lt;details&gt;</code> — Konten yang bisa di-expand/collapse\n• <code>&lt;summary&gt;</code> — Judul untuk elemen details`,
    example: `<!-- Figure & Figcaption untuk gambar dengan keterangan -->\n<figure>\n  <img src="https://picsum.photos/300/200" alt="Foto alam" width="300">\n  <figcaption>Gambar 1: Pemandangan alam yang indah</figcaption>\n</figure>\n\n<!-- Details & Summary untuk konten accordion -->\n<details>\n  <summary>Klik untuk melihat penjelasan lebih lanjut</summary>\n  <p>Ini adalah konten tersembunyi yang muncul saat kamu klik summary.</p>\n  <p>Sangat berguna untuk FAQ atau informasi tambahan!</p>\n</details>`,
    challenge: "Buat sebuah figure dengan gambar dan figcaption, serta sebuah details/summary berisi informasi tentang dirimu."
  },
  {
    id: 23,
    title: "Best Practice HTML",
    content: `Menulis HTML yang baik bukan hanya soal membuatnya bekerja — tapi juga soal kualitas kode. Berikut best practice yang wajib diikuti:\n\n<strong>1. Selalu gunakan DOCTYPE</strong>\n<code>&lt;!DOCTYPE html&gt;</code> di baris pertama\n\n<strong>2. Tutup semua tag</strong>\nJangan biarkan tag terbuka kecuali self-closing tags\n\n<strong>3. Gunakan atribut alt pada gambar</strong>\nPenting untuk aksesibilitas dan SEO\n\n<strong>4. Tulis HTML kecil (lowercase)</strong>\nMeski browser maklum, konvensinya lowercase\n\n<strong>5. Setting charset dan viewport</strong>\nSelalu tambahkan meta charset dan viewport\n\n<strong>6. Indent kode dengan konsisten</strong>\nGunakan 2 atau 4 spasi untuk indentasi\n\n<strong>7. Gunakan semantic HTML</strong>\nPilih tag yang tepat secara semantik`,
    example: `<!DOCTYPE html>\n<html lang="id">\n  <head>\n    <!-- Wajib: charset & viewport -->\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Judul Deskriptif Halaman</title>\n    \n    <!-- Meta deskripsi untuk SEO -->\n    <meta name="description" content="Deskripsi singkat halaman ini">\n  </head>\n  <body>\n    <!-- Satu h1 per halaman -->\n    <h1>Judul Utama</h1>\n    \n    <!-- Alt text pada semua gambar -->\n    <img src="foto.jpg" alt="Deskripsi foto">\n    \n    <!-- Gunakan label untuk form input -->\n    <label for="nama">Nama:</label>\n    <input id="nama" type="text" name="nama">\n  </body>\n</html>`,
    challenge: "Buat halaman HTML yang mengikuti semua best practice: DOCTYPE, charset, viewport, lang, satu h1, gambar dengan alt, dan gunakan elemen semantik."
  },
  {
    id: 24,
    title: "Form Dasar",
    content: `Form HTML digunakan untuk mengumpulkan input dari user. Tag <code>&lt;form&gt;</code> adalah container untuk semua elemen form.\n\n<strong>Atribut penting pada &lt;form&gt;:</strong>\n• <code>action</code> — URL tujuan pengiriman data form\n• <code>method</code> — Metode HTTP: <code>GET</code> atau <code>POST</code>\n\n<strong>Elemen-elemen di dalam form:</strong>\n• <code>&lt;input&gt;</code> — Field input (berbagai tipe)\n• <code>&lt;textarea&gt;</code> — Area teks multi-baris\n• <code>&lt;select&gt;</code> — Dropdown menu\n• <code>&lt;button&gt;</code> — Tombol\n• <code>&lt;label&gt;</code> — Keterangan input`,
    example: `<form action="/kirim" method="POST">\n  \n  <div>\n    <label for="nama">Nama Lengkap:</label><br>\n    <input type="text" id="nama" name="nama" placeholder="Masukkan nama">\n  </div>\n\n  <br>\n\n  <div>\n    <label for="email">Email:</label><br>\n    <input type="email" id="email" name="email" placeholder="nama@email.com">\n  </div>\n\n  <br>\n\n  <button type="submit">Kirim</button>\n  <button type="reset">Reset</button>\n\n</form>`,
    challenge: "Buat form sederhana dengan 3 field: nama, email, dan nomor telepon, lengkap dengan tombol Submit dan Reset."
  },
  {
    id: 25,
    title: "Input Text",
    content: `<code>&lt;input type=\"text\"&gt;</code> adalah elemen paling dasar untuk menerima input teks satu baris dari user.\n\n<strong>Atribut penting input text:</strong>\n• <code>name</code> — Nama field (digunakan saat submit)\n• <code>id</code> — ID untuk dihubungkan dengan label\n• <code>placeholder</code> — Teks petunjuk (ghost text)\n• <code>value</code> — Nilai default\n• <code>maxlength</code> — Maksimal karakter\n• <code>minlength</code> — Minimal karakter\n• <code>readonly</code> — Tidak bisa diedit\n• <code>disabled</code> — Dinonaktifkan\n• <code>autocomplete</code> — Auto-complete browser`,
    example: `<!-- Input text dasar -->\n<label for="username">Username:</label>\n<input type="text" id="username" name="username" placeholder="Masukkan username">\n\n<br><br>\n\n<!-- Input dengan value dan maxlength -->\n<label for="kota">Kota:</label>\n<input type="text" id="kota" name="kota" value="Jakarta" maxlength="50">\n\n<br><br>\n\n<!-- Input readonly -->\n<label for="kode">Kode Referral:</label>\n<input type="text" id="kode" name="kode" value="LEARN2BUILD" readonly>\n\n<br><br>\n\n<!-- Input disabled -->\n<label for="status">Status:</label>\n<input type="text" id="status" name="status" value="Aktif" disabled>`,
    challenge: "Buat form dengan 3 input text: nama (dengan placeholder), kode pos (maxlength 5), dan kode referral (readonly dengan nilai 'HTML2024')."
  },
  {
    id: 26,
    title: "Input Type Lain",
    content: `Selain <code>type="text"</code>, HTML memiliki banyak tipe input lain yang memudahkan user memasukkan data spesifik:\n\n• <code>type="email"</code> — Validasi format email otomatis\n• <code>type="password"</code> — Karakter tersembunyi (bintang)\n• <code>type="number"</code> — Hanya angka\n• <code>type="date"</code> — Date picker\n• <code>type="time"</code> — Time picker\n• <code>type="color"</code> — Color picker\n• <code>type="range"</code> — Slider angka\n• <code>type="file"</code> — Upload file\n• <code>type="search"</code> — Input pencarian`,
    example: `<form>\n  <label>Email: <input type="email" placeholder="email@domain.com"></label><br><br>\n\n  <label>Password: <input type="password" placeholder="Min. 8 karakter"></label><br><br>\n\n  <label>Umur: <input type="number" min="1" max="120" value="17"></label><br><br>\n\n  <label>Tanggal Lahir: <input type="date"></label><br><br>\n\n  <label>Warna Favorit: <input type="color" value="#4a90d9"></label><br><br>\n\n  <label>Nilai (0-100): <input type="range" min="0" max="100" value="75"></label><br><br>\n\n  <label>Upload File: <input type="file" accept=".jpg,.png"></label>\n</form>`,
    challenge: "Buat form registrasi dengan field: email, password, tanggal lahir, dan color picker untuk warna favorit."
  },
  {
    id: 27,
    title: "Button",
    content: `Tag <code>&lt;button&gt;</code> digunakan untuk membuat tombol interaktif. Ada 3 tipe button:\n\n• <code>type="submit"</code> — Mengirim form (default jika dalam form)\n• <code>type="reset"</code> — Mereset semua field form\n• <code>type="button"</code> — Tombol biasa tanpa aksi default (digunakan dengan JavaScript)\n\n<strong>Perbedaan &lt;button&gt; vs &lt;input type="button"&gt;:</strong>\n• <code>&lt;button&gt;</code> bisa berisi HTML (ikon, gambar)\n• <code>&lt;input type="button"&gt;</code> hanya teks\n\n<strong>Best practice:</strong> Selalu tentukan <code>type</code> pada button untuk mencegah perilaku tidak terduga!`,
    example: `<!-- Button biasa -->\n<button type="button" onclick="alert('Halo!')">\n  Klik Saya!\n</button>\n\n<!-- Button submit dan reset dalam form -->\n<form>\n  <input type="text" placeholder="Nama">\n  <br><br>\n  <button type="submit">✅ Kirim</button>\n  <button type="reset">🔄 Reset</button>\n</form>\n\n<!-- Button dengan style -->\n<button type="button" \n  style="background:#e74c3c;color:white;padding:10px 20px;border:none;border-radius:5px;cursor:pointer">\n  ❌ Hapus\n</button>`,
    challenge: "Buat 3 tombol dengan fungsi berbeda: tombol yang menampilkan alert, tombol submit dalam form, dan tombol reset dalam form yang sama."
  },
  {
    id: 28,
    title: "Textarea",
    content: `<code>&lt;textarea&gt;</code> adalah elemen form untuk input teks multi-baris. Berbeda dengan <code>&lt;input type=\"text\"&gt;</code> yang hanya satu baris, textarea bisa menampung banyak baris teks.\n\n<strong>Atribut penting:</strong>\n• <code>rows</code> — Jumlah baris yang terlihat (tinggi default)\n• <code>cols</code> — Jumlah kolom karakter (lebar)\n• <code>placeholder</code> — Teks petunjuk\n• <code>maxlength</code> — Batas maksimal karakter\n• <code>resize</code> — Dikontrol via CSS (<code>resize: none</code> untuk nonaktifkan)\n\n<strong>Catatan:</strong> Nilai default textarea ditaruh di antara tag pembuka dan penutup (bukan di value).`,
    example: `<label for="pesan">Pesan:</label><br>\n<textarea \n  id="pesan"\n  name="pesan"\n  rows="5"\n  cols="40"\n  placeholder="Tulis pesanmu di sini..."\n  maxlength="500"\n></textarea>\n\n<br><br>\n\n<!-- Textarea dengan teks default -->\n<label for="bio">Bio:</label><br>\n<textarea id="bio" rows="3" style="width:300px;resize:none">Halo, saya suka belajar coding!</textarea>\n\n<p id="counter">500 karakter tersisa</p>`,
    challenge: "Buat form kontak dengan textarea untuk pesan, dengan minimal 5 baris, placeholder, batas 300 karakter, dan label yang tepat."
  },
  {
    id: 29,
    title: "Label",
    content: `<code>&lt;label&gt;</code> adalah teks keterangan yang terhubung dengan elemen input. Label sangat penting untuk aksesibilitas dan UX yang baik.\n\n<strong>Cara menghubungkan label dengan input:</strong>\n\n<strong>1. Menggunakan atribut for & id (direkomendasikan):</strong>\n<code>&lt;label for="namaId"&gt;...&lt;/label&gt;</code>\n<code>&lt;input id="namaId"&gt;</code>\n\n<strong>2. Menyarangkan input di dalam label:</strong>\n<code>&lt;label&gt;Teks &lt;input ...&gt;&lt;/label&gt;</code>\n\n<strong>Manfaat label:</strong>\n• Mengklik label akan fokuskan ke input yang terkait\n• Screen reader bisa membaca label untuk input (aksesibilitas)\n• Meningkatkan area klik (UX lebih baik)`,
    example: `<!-- Cara 1: for & id (direkomendasikan) -->\n<label for="nama">Nama Lengkap:</label>\n<input type="text" id="nama" name="nama">\n\n<br><br>\n\n<!-- Cara 2: Nested -->\n<label>\n  Email:\n  <input type="email" name="email">\n</label>\n\n<br><br>\n\n<!-- Label + Checkbox -->\n<label for="setuju">\n  <input type="checkbox" id="setuju"> \n  Saya setuju dengan syarat dan ketentuan\n</label>`,
    challenge: "Buat form dengan 4 field (nama, email, password, umur) masing-masing dengan label yang terhubung menggunakan for dan id."
  },
  {
    id: 30,
    title: "Required & Validation",
    content: `HTML5 menyediakan validasi form bawaan browser tanpa memerlukan JavaScript! Ini disebut <em>client-side validation</em>.\n\n<strong>Atribut validasi HTML5:</strong>\n• <code>required</code> — Field wajib diisi\n• <code>minlength</code> / <code>maxlength</code> — Batas panjang teks\n• <code>min</code> / <code>max</code> — Batas nilai angka/tanggal\n• <code>pattern</code> — Regex pattern yang harus dipenuhi\n• <code>type="email"</code> — Validasi format email otomatis\n• <code>type="url"</code> — Validasi format URL\n\n<strong>CSS pseudo-class untuk styling validasi:</strong>\n• <code>:valid</code> — Input yang valid\n• <code>:invalid</code> — Input yang tidak valid`,
    example: `<form>\n  <!-- Required -->\n  <label for="nama">Nama*:</label>\n  <input type="text" id="nama" required placeholder="Wajib diisi"><br><br>\n\n  <!-- Email validation -->\n  <label for="email">Email*:</label>\n  <input type="email" id="email" required placeholder="format@email.com"><br><br>\n\n  <!-- Min/Max length -->\n  <label for="pass">Password* (min 8):</label>\n  <input type="password" id="pass" required minlength="8"><br><br>\n\n  <!-- Pattern -->\n  <label for="telp">Telepon (08xx):</label>\n  <input type="text" id="telp" pattern="08[0-9]{8,11}" \n         placeholder="08xxxxxxxxxx"><br><br>\n\n  <!-- Number with min/max -->\n  <label for="umur">Umur (17-60):</label>\n  <input type="number" id="umur" min="17" max="60"><br><br>\n\n  <button type="submit">Daftar</button>\n</form>`,
    challenge: "Buat form registrasi dengan validasi: nama (required, minlength 3), email (required, type email), password (required, minlength 8), dan umur (required, min 17, max 100)."
  },
  {
    id: 31,
    title: "Dropdown (Select)",
    content: `Elemen <code>&lt;select&gt;</code> digunakan untuk membuat menu dropdown yang memungkinkan user memilih satu atau lebih opsi dari daftar.\n\n<strong>Struktur dasar:</strong>\n• <code>&lt;select&gt;</code> — Container dropdown\n• <code>&lt;option&gt;</code> — Setiap pilihan dalam dropdown\n• <code>&lt;optgroup&gt;</code> — Mengelompokkan option\n\n<strong>Atribut penting:</strong>\n• <code>value</code> pada option — Nilai yang dikirim saat submit\n• <code>selected</code> — Pilihan default\n• <code>multiple</code> — Memungkinkan multi-pilih\n• <code>size</code> — Jumlah opsi yang terlihat sekaligus`,
    example: `<!-- Dropdown sederhana -->\n<label for="kota">Pilih Kota:</label>\n<select id="kota" name="kota">\n  <option value="">-- Pilih kota --</option>\n  <option value="jakarta">Jakarta</option>\n  <option value="bandung" selected>Bandung</option>\n  <option value="surabaya">Surabaya</option>\n</select>\n\n<br><br>\n\n<!-- Dropdown dengan optgroup -->\n<label for="provinsi">Provinsi:</label>\n<select id="provinsi" name="provinsi">\n  <optgroup label="Jawa">\n    <option value="dki">DKI Jakarta</option>\n    <option value="jabar">Jawa Barat</option>\n  </optgroup>\n  <optgroup label="Sumatra">\n    <option value="sumut">Sumatra Utara</option>\n    <option value="sumsel">Sumatra Selatan</option>\n  </optgroup>\n</select>`,
    challenge: "Buat form dengan 2 dropdown: satu untuk memilih jurusan kuliah (minimal 5 opsi) dan satu untuk semester (1-8)."
  },
  {
    id: 32,
    title: "Checkbox & Radio",
    content: `<strong>Checkbox</strong> dan <strong>Radio button</strong> adalah dua jenis input pilihan dalam form:\n\n<strong>Checkbox (<code>type="checkbox"</code>)</strong>\n• Untuk memilih <em>nol atau lebih</em> opsi dari beberapa pilihan\n• Setiap checkbox independen satu sama lain\n• Atribut <code>checked</code> untuk default terpilih\n\n<strong>Radio Button (<code>type="radio"</code>)</strong>\n• Untuk memilih <em>tepat satu</em> opsi dari beberapa pilihan\n• Radio button harus memiliki <code>name</code> yang sama agar saling exclusive\n• Atribut <code>checked</code> untuk default terpilih`,
    example: `<!-- Checkbox: bisa pilih banyak -->\n<p><strong>Pilih hobi kamu:</strong></p>\n<label><input type="checkbox" name="hobi" value="coding" checked> 💻 Coding</label><br>\n<label><input type="checkbox" name="hobi" value="music"> 🎵 Musik</label><br>\n<label><input type="checkbox" name="hobi" value="travel"> ✈️ Travel</label><br>\n<label><input type="checkbox" name="hobi" value="gaming"> 🎮 Gaming</label>\n\n<br><br>\n\n<!-- Radio: hanya bisa pilih satu -->\n<p><strong>Jenis kelamin:</strong></p>\n<label><input type="radio" name="gender" value="pria" checked> Pria</label><br>\n<label><input type="radio" name="gender" value="wanita"> Wanita</label>`,
    challenge: "Buat kuis sederhana dengan 1 pertanyaan radio button (4 pilihan jawaban) dan 3 checkbox untuk memilih topik yang diminati."
  },
  {
    id: 33,
    title: "Embed Image Lanjutan",
    content: `Selain atribut dasar img, HTML modern menyediakan cara-cara canggih untuk menampilkan gambar yang lebih responsif dan optimal:\n\n<strong>Atribut lanjutan &lt;img&gt;:</strong>\n• <code>loading="lazy"</code> — Gambar dimuat saat mendekati viewport (performa)\n• <code>srcset</code> — Gambar berbeda untuk resolusi berbeda\n• <code>sizes</code> — Ukuran gambar tergantung viewport\n\n<strong>Tag &lt;picture&gt;:</strong>\nMemungkinkan browser memilih sumber gambar yang paling sesuai berdasarkan kondisi tertentu (ukuran layar, format gambar yang didukung, dll.)`,
    example: `<!-- Loading lazy untuk performa -->\n<img src="https://picsum.photos/400/300" \n     alt="Foto indah"\n     width="400"\n     loading="lazy">\n\n<br><br>\n\n<!-- Gambar dengan object-fit via style -->\n<img src="https://picsum.photos/600/400" \n     alt="Landscape"\n     style="width:100%;max-width:500px;height:200px;object-fit:cover;border-radius:8px">\n\n<br><br>\n\n<!-- Tag picture untuk berbagai kondisi -->\n<picture>\n  <source media="(max-width: 600px)" srcset="https://picsum.photos/300/200">\n  <source media="(max-width: 1200px)" srcset="https://picsum.photos/600/400">\n  <img src="https://picsum.photos/900/500" alt="Gambar responsif">\n</picture>`,
    challenge: "Tampilkan 3 gambar dari picsum.photos dengan ukuran berbeda, gunakan loading='lazy' pada setiap gambar, dan terapkan object-fit:cover dengan tinggi tetap 200px."
  },
  {
    id: 34,
    title: "Video",
    content: `Tag <code>&lt;video&gt;</code> digunakan untuk menyematkan video langsung di halaman web tanpa plugin tambahan.\n\n<strong>Atribut penting:</strong>\n• <code>src</code> — Sumber video (atau gunakan &lt;source&gt;)\n• <code>controls</code> — Tampilkan kontrol player\n• <code>autoplay</code> — Putar otomatis (perlu muted di kebanyakan browser)\n• <code>muted</code> — Tanpa suara\n• <code>loop</code> — Ulangi terus menerus\n• <code>poster</code> — Gambar thumbnail sebelum video diputar\n• <code>width/height</code> — Ukuran player\n\n<strong>Format video yang didukung:</strong> MP4 (paling umum), WebM, OGG`,
    example: `<!-- Video dengan kontrol dasar -->\n<video width="400" controls>\n  <source src="video.mp4" type="video/mp4">\n  <source src="video.webm" type="video/webm">\n  Browser kamu tidak mendukung video HTML5.\n</video>\n\n<br><br>\n\n<!-- Video autoplay, muted, loop (biasanya untuk background) -->\n<video width="400" autoplay muted loop\n  poster="https://picsum.photos/400/225"\n  style="border-radius:8px">\n  <source src="video.mp4" type="video/mp4">\n  Browser tidak mendukung video.\n</video>`,
    challenge: "Buat sebuah elemen video dengan kontrol, poster image dari picsum.photos, ukuran 400px, dan teks fallback jika browser tidak mendukung."
  },
  {
    id: 35,
    title: "Audio",
    content: `Tag <code>&lt;audio&gt;</code> digunakan untuk menyematkan konten audio di halaman web.\n\n<strong>Atribut penting:</strong>\n• <code>controls</code> — Tampilkan kontrol (play, pause, volume)\n• <code>autoplay</code> — Putar otomatis (banyak browser memblok ini)\n• <code>muted</code> — Tanpa suara\n• <code>loop</code> — Ulangi terus\n• <code>preload</code> — Cara pre-loading: <code>none</code>, <code>metadata</code>, <code>auto</code>\n\n<strong>Format audio yang didukung:</strong>\n• MP3 — Paling kompatibel\n• WAV — Kualitas tinggi, ukuran besar\n• OGG — Format open source`,
    example: `<!-- Audio player dasar -->\n<h3>Podcast Episode 1</h3>\n<audio controls>\n  <source src="podcast.mp3" type="audio/mpeg">\n  <source src="podcast.ogg" type="audio/ogg">\n  Browser kamu tidak mendukung audio HTML5.\n</audio>\n\n<br><br>\n\n<!-- Audio dengan multiple format dan preload -->\n<audio controls preload="metadata">\n  <source src="musik.mp3" type="audio/mpeg">\n  <source src="musik.wav" type="audio/wav">\n  <p>Untuk memutar audio, download <a href="audio.mp3">file MP3</a>.</p>\n</audio>`,
    challenge: "Buat sebuah 'pemutar podcast' dengan elemen audio yang memiliki kontrol, preload metadata, dan teks link download sebagai fallback."
  },
  {
    id: 36,
    title: "Iframe",
    content: `Tag <code>&lt;iframe&gt;</code> (Inline Frame) digunakan untuk menyematkan halaman web lain atau konten eksternal di dalam halaman kita.\n\n<strong>Atribut penting:</strong>\n• <code>src</code> — URL halaman yang akan di-embed\n• <code>width</code> / <code>height</code> — Ukuran iframe\n• <code>title</code> — Deskripsi untuk aksesibilitas\n• <code>allowfullscreen</code> — Izin fullscreen\n• <code>loading="lazy"</code> — Lazy loading\n• <code>sandbox</code> — Keamanan (batasi aksi dalam iframe)\n\n<strong>Kegunaan iframe:</strong>\n• Embed video YouTube\n• Embed Google Maps\n• Embed widget (kalender, form, dll.)`,
    example: `<!-- Google Maps -->\n<iframe \n  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.5209993899897!2d106.82702!3d-6.17511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTAnMzAuNCJTIDEwNsKwNDknNDMuMiJF!5e0!3m2!1sid!2sid!4v1000000000000"\n  width="450"\n  height="300"\n  style="border:0;border-radius:8px"\n  allowfullscreen\n  loading="lazy"\n  title="Peta Jakarta"\n></iframe>`,
    challenge: "Buat iframe yang menampilkan halaman web lain (misalnya https://example.com) dengan ukuran 600x400 pixel, border bulat, dan title yang deskriptif."
  },
  {
    id: 37,
    title: "Embed YouTube",
    content: `YouTube menyediakan kode embed resmi yang menggunakan <code>&lt;iframe&gt;</code>. Ini adalah cara yang benar dan didukung untuk menyematkan video YouTube.\n\n<strong>Cara mendapatkan kode embed YouTube:</strong>\n1. Buka video YouTube\n2. Klik tombol Share/Bagikan\n3. Pilih Embed\n4. Copy kode iframe\n\n<strong>Format URL embed YouTube:</strong>\n<code>https://www.youtube.com/embed/VIDEO_ID</code>\n\n<strong>Parameter URL yang berguna:</strong>\n• <code>?autoplay=1</code> — Autoplay\n• <code>?mute=1</code> — Mute\n• <code>?loop=1</code> — Loop\n• <code>?controls=0</code> — Sembunyikan kontrol`,
    example: `<!-- Embed video YouTube -->\n<iframe \n  width="560" \n  height="315" \n  src="https://www.youtube.com/embed/dQw4w9WgXcQ" \n  title="YouTube video player" \n  frameborder="0" \n  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" \n  allowfullscreen\n></iframe>\n\n<br><br>\n\n<!-- YouTube dengan parameter: autostart muted -->\n<iframe \n  width="560" height="315" \n  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1"\n  title="Demo video"\n  frameborder="0" \n  allowfullscreen\n></iframe>`,
    challenge: "Embed sebuah video YouTube favoritmu dengan ukuran 560x315, dan modifikasi URL-nya untuk loop tanpa kontrol (tambahkan ?loop=1&controls=0)."
  },
  {
    id: 38,
    title: "HTML Entities",
    content: `HTML Entities adalah cara untuk menampilkan karakter khusus yang memiliki arti dalam HTML atau karakter yang tidak ada di keyboard.\n\n<strong>Format entities:</strong>\n• Named: <code>&amp;nama;</code> (contoh: <code>&amp;amp;</code>)\n• Numeric: <code>&amp;#nomor;</code> (contoh: <code>&amp;#38;</code>)\n\n<strong>Entities paling sering digunakan:</strong>\n• <code>&amp;lt;</code> → < (less than)\n• <code>&amp;gt;</code> → > (greater than)\n• <code>&amp;amp;</code> → & (ampersand)\n• <code>&amp;quot;</code> → " (double quote)\n• <code>&amp;nbsp;</code> → non-breaking space\n• <code>&amp;copy;</code> → © (copyright)\n• <code>&amp;reg;</code> → ® (registered)\n• <code>&amp;trade;</code> → ™ (trademark)`,
    example: `<p>Tag HTML ditulis dengan &lt;tanda kurung sudut&gt;</p>\n<p>Gunakan &amp; untuk ampersand</p>\n<p>Harga: Rp 50.000&nbsp;&nbsp;&nbsp;(non-breaking space)</p>\n<p>&copy; 2024 MyBrand&reg; - All&trade; Rights Reserved</p>\n<p>Simbol matematika: &plusmn; &times; &divide; &sum;</p>\n<p>Tanda kutip: &ldquo;Hello World&rdquo;</p>`,
    challenge: "Buat paragraf yang menampilkan: contoh tag HTML (misal &lt;h1&gt;), simbol copyright, dan tanda kutip yang benar menggunakan HTML entities."
  },
  {
    id: 39,
    title: "Special Characters",
    content: `Selain HTML entities standar, ada banyak karakter Unicode dan simbol khusus yang bisa digunakan dalam HTML. Ada beberapa cara menampilkannya:\n\n<strong>1. Langsung ketik</strong> (jika charset UTF-8 sudah diset):\n• Emoji: 🚀 ❤️ 🎉\n• Simbol: © ® ™\n\n<strong>2. HTML Entity name:</strong>\n• <code>&amp;hearts;</code> → ♥\n• <code>&amp;star;</code> → ☆\n\n<strong>3. HTML Entity number (Unicode):</strong>\n• <code>&amp;#9829;</code> → ♥\n• <code>&amp;#x1F600;</code> → 😀 (hex)\n\n<strong>Tips:</strong> Pastikan <code>&lt;meta charset="UTF-8"&gt;</code> ada di head agar karakter khusus tampil dengan benar!`,
    example: `<!-- Emoji langsung -->\n<p>Selamat datang! 🎉 Senang bertemu kamu 👋</p>\n\n<!-- Simbol via entities -->\n<p>Rating: ★★★★☆ (4/5)</p>\n<p>Cuaca: ☀️ Cerah | 🌧️ Hujan | ❄️ Dingin</p>\n\n<!-- Karakter matematis -->\n<p>Suhu: 25&deg;C</p>\n<p>Pecahan: &frac12; + &frac14; = &frac34;</p>\n<p>Panah: &larr; &uarr; &rarr; &darr;</p>\n\n<!-- Karakter khusus dalam teks -->\n<p>Harga: Rp&nbsp;150.000,-</p>`,
    challenge: "Buat paragraf tentang cuaca atau makanan favorit yang menggunakan minimal 5 emoji berbeda langsung di teks, dan satu simbol HTML entity (misal derajat untuk suhu)."
  },
  {
    id: 40,
    title: "Favicon",
    content: `Favicon adalah ikon kecil yang ditampilkan di tab browser, bookmark, dan shortcut halaman web. Favicon membuat website terlihat lebih profesional.\n\n<strong>Cara menambahkan favicon:</strong>\nTaruh kode ini di dalam <code>&lt;head&gt;</code>:\n<code>&lt;link rel="icon" type="image/png" href="favicon.png"&gt;</code>\n\n<strong>Format favicon yang umum:</strong>\n• <code>.ico</code> — Format klasik (16x16, 32x32 pixel)\n• <code>.png</code> — Rekomendasi modern\n• <code>.svg</code> — Scalable, kualitas terbaik\n\n<strong>Tips:</strong>\n• Ukuran standar: 16x16 atau 32x32 pixel\n• Bisa menggunakan emoji sebagai favicon dengan data URL\n• Gunakan beberapa link untuk berbagai perangkat`,
    example: `<head>\n  <meta charset="UTF-8">\n  <title>WebsiteKu</title>\n\n  <!-- Favicon standar -->\n  <link rel="icon" type="image/png" href="favicon.png">\n  \n  <!-- Favicon untuk berbagai ukuran -->\n  <link rel="icon" type="image/png" sizes="16x16" href="favicon-16.png">\n  <link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">\n  \n  <!-- Apple Touch Icon (untuk iOS) -->\n  <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">\n\n  <!-- Emoji sebagai favicon (tanpa perlu file) -->\n  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🚀</text></svg>">\n</head>\n\n<body>\n  <p>Lihat tab browser - ada favicon rocket! 🚀</p>\n</body>`,
    challenge: "Buat halaman HTML lengkap dengan berbagai jenis meta tag favicon: standar PNG, Apple Touch Icon, dan emoji favicon."
  },
  {
    id: 41,
    title: "Meta Tag",
    content: `Meta tag memberikan informasi tentang halaman web kepada browser, mesin pencari, dan media sosial. Semua meta tag ditulis di dalam <code>&lt;head&gt;</code>.\n\n<strong>Meta tag penting:</strong>\n• <code>charset</code> — Encoding karakter (selalu UTF-8)\n• <code>viewport</code> — Responsif di mobile\n• <code>description</code> — Deskripsi halaman untuk SEO\n• <code>keywords</code> — Kata kunci (tidak terlalu relevan sekarang)\n• <code>author</code> — Penulis halaman\n• <code>robots</code> — Instruksi untuk web crawler\n\n<strong>Open Graph meta (untuk share di media sosial):</strong>\n• <code>og:title</code> — Judul saat di-share\n• <code>og:description</code> — Deskripsi saat di-share\n• <code>og:image</code> — Gambar thumbnail saat di-share`,
    example: `<head>\n  <!-- Encoding (SELALU di baris pertama head) -->\n  <meta charset="UTF-8">\n  \n  <!-- Responsif di semua device -->\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  \n  <!-- SEO basics -->\n  <title>Learn2Build - Belajar HTML dari Nol</title>\n  <meta name="description" content="Platform belajar HTML interaktif untuk pemula. Mulai dari dasar hingga mahir!">\n  <meta name="author" content="Nama Developer">\n  <meta name="keywords" content="belajar html, coding pemula, tutorial web">\n  \n  <!-- Open Graph (untuk sosial media) -->\n  <meta property="og:title" content="Learn2Build">\n  <meta property="og:description" content="Belajar HTML interaktif">\n  <meta property="og:image" content="https://example.com/thumbnail.jpg">\n  <meta property="og:url" content="https://learn2build.com">\n</head>`,
    challenge: "Buat bagian head yang lengkap dengan: charset, viewport, title, description, author, dan 3 Open Graph meta tags."
  },
  {
    id: 42,
    title: "Link CSS",
    content: `Ada 3 cara menghubungkan CSS ke HTML:\n\n<strong>1. External CSS (Rekomendasi ✅)</strong>\nFile CSS terpisah, dihubungkan dengan tag <code>&lt;link&gt;</code>:\n<code>&lt;link rel="stylesheet" href="style.css"&gt;</code>\n\n<strong>2. Internal CSS (Kadang digunakan)</strong>\nCSS ditulis di dalam tag <code>&lt;style&gt;</code> di bagian <code>&lt;head&gt;</code>\n\n<strong>3. Inline CSS (Hindari jika bisa)</strong>\nCSS langsung di atribut <code>style</code> elemen\n\n<strong>CSS dari CDN:</strong>\nBootstrap, Font Awesome, dan library CSS lain bisa di-link dari CDN tanpa download local.`,
    example: `<head>\n  <!-- 1. External CSS (file lokal) -->\n  <link rel="stylesheet" href="style.css">\n  \n  <!-- 2. CSS dari CDN (Bootstrap) -->\n  <link rel="stylesheet" \n    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">\n  \n  <!-- 3. Google Fonts (juga via link) -->\n  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" \n        rel="stylesheet">\n\n  <!-- 4. Internal CSS -->\n  <style>\n    body {\n      font-family: 'Inter', sans-serif;\n      background: #f5f5f5;\n    }\n  </style>\n</head>\n\n<!-- 5. Inline CSS (di elemen langsung) -->\n<p style="color: red;">Teks merah dengan inline CSS</p>`,
    challenge: "Buat halaman HTML yang menggunakan ketiga metode CSS: external (link ke style.css), internal (tag style di head), dan inline (atribute style di elemen)."
  },
  {
    id: 43,
    title: "Link JavaScript",
    content: `Ada 2 cara menambahkan JavaScript ke halaman HTML:\n\n<strong>1. External JS (Rekomendasi ✅)</strong>\nFile JS terpisah, dihubungkan dengan tag <code>&lt;script src="..."&gt;</code>:\n<code>&lt;script src="script.js"&gt;&lt;/script&gt;</code>\n\n<strong>2. Internal JS</strong>\nJS ditulis di dalam tag <code>&lt;script&gt;</code>\n\n<strong>Di mana menaruh &lt;script&gt;?</strong>\n• Di akhir <code>&lt;body&gt;</code> — Paling umum, halaman load dulu baru JS\n• Di <code>&lt;head&gt;</code> dengan <code>defer</code> — Juga baik\n• Di <code>&lt;head&gt;</code> dengan <code>async</code> — Untuk script eksternal independen\n\n<strong>Atribut script:</strong>\n• <code>defer</code> — Eksekusi setelah HTML selesai parse\n• <code>async</code> — Eksekusi async, tidak menunggu HTML`,
    example: `<head>\n  <!-- Script di head dengan defer -->\n  <script src="analytics.js" defer></script>\n  \n  <!-- Script dari CDN (Bootstrap JS) -->\n  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js" defer></script>\n</head>\n\n<body>\n  <h1 id="judul">Halo Dunia</h1>\n  <button onclick="ubahJudul()">Ubah Judul</button>\n\n  <!-- Internal JS -->\n  <script>\n    function ubahJudul() {\n      document.getElementById('judul').textContent = 'Judul Berubah!';\n    }\n  </script>\n\n  <!-- External JS di akhir body (cara paling umum) -->\n  <script src="script.js"></script>\n\n</body>`,
    challenge: "Buat halaman dengan link ke external JS (src='app.js'), sebuah internal script yang mendefinisikan fungsi untuk mengubah teks, dan tombol yang memanggil fungsi tersebut."
  },
  {
    id: 44,
    title: "Inline vs External",
    content: `Perbandingan lengkap antara gaya penulisan <strong>Inline</strong>, <strong>Internal</strong>, dan <strong>External</strong> untuk CSS dan JavaScript:\n\n<strong>EXTERNAL (✅ Terbaik)</strong>\n• Kode terpisah di file sendiri\n• Reusable (bisa digunakan banyak halaman)\n• Mudah di-maintain\n• Browser caching lebih efisien\n\n<strong>INTERNAL (🟡 Situasional)</strong>\n• CSS/JS di dalam file HTML yang sama\n• Cocok untuk halaman tunggal atau email HTML\n• Tidak bisa di-reuse\n\n<strong>INLINE (❌ Hindari jika bisa)</strong>\n• Style/script langsung di atribut elemen\n• Sulit di-maintain\n• Tidak bisa di-reuse\n• Tapi berguna untuk override cepat atau email`,
    example: `<!DOCTYPE html>\n<html>\n<head>\n  <!-- EXTERNAL CSS -->\n  <link rel="stylesheet" href="style.css">\n\n  <!-- INTERNAL CSS -->\n  <style>\n    .highlight { background: yellow; }\n  </style>\n</head>\n<body>\n\n  <!-- INLINE CSS (langsung di elemen) -->\n  <h1 style="color: navy; text-align: center;">Judul</h1>\n\n  <p class="highlight">Ini di-highlight lewat internal CSS</p>\n  <p>Ini menggunakan external CSS untuk font dan warna dasar</p>\n\n  <!-- INTERNAL JavaScript -->\n  <script>\n    console.log("Script internal berjalan!");\n  </script>\n\n  <!-- EXTERNAL JavaScript -->\n  <script src="script.js"></script>\n\n</body>\n</html>`,
    challenge: "Buat halaman yang mendemonstrasikan ketiga metode CSS di atas dengan 3 paragraf berbeda, masing-masing distyle menggunakan inline, internal, dan external CSS."
  },
  {
    id: 45,
    title: "Struktur File Web",
    content: `Mengorganisasi file project web dengan baik sangat penting untuk kemudahan pengembangan dan maintenance.\n\n<strong>Struktur folder yang direkomendasikan:</strong>\n\n<code>\nproject/\n├── index.html         ← Halaman utama\n├── about.html\n├── contact.html\n├── css/\n│   ├── style.css      ← CSS utama\n│   └── responsive.css\n├── js/\n│   ├── main.js        ← JS utama\n│   └── utils.js\n├── images/\n│   ├── logo.png\n│   └── hero.jpg\n└── fonts/\n    └── custom-font.woff2\n</code>\n\n<strong>Prinsip organisasi:</strong>\n• File HTML di root (atau dalam folder halaman)\n• CSS, JS, gambar di folder terpisah\n• Nama file lowercase, pisah dengan tanda hubung`,
    example: `<!-- index.html: path relatif ke aset -->\n<!DOCTYPE html>\n<html>\n<head>\n  <!-- CSS dari folder css/ -->\n  <link rel="stylesheet" href="css/style.css">\n  <link rel="stylesheet" href="css/responsive.css">\n  \n  <!-- Favicon dari root -->\n  <link rel="icon" href="favicon.ico">\n</head>\n<body>\n  <!-- Gambar dari folder images/ -->\n  <img src="images/logo.png" alt="Logo">\n  <img src="images/hero.jpg" alt="Hero Banner">\n\n  <!-- JS dari folder js/ di akhir body -->\n  <script src="js/utils.js"></script>\n  <script src="js/main.js"></script>\n</body>\n</html>`,
    challenge: "Buat halaman HTML yang menggunakan path relatif untuk: CSS di folder 'css/', gambar di folder 'images/', dan JS di folder 'js/'."
  },
  {
    id: 46,
    title: "Struktur Landing Page",
    content: `Landing page adalah halaman tunggal yang dirancang untuk satu tujuan spesifik (konversi pengunjung menjadi pelanggan/user).\n\n<strong>Anatomi landing page yang efektif:</strong>\n1. <strong>Navbar</strong> — Navigasi sederhana, tidak mengalihkan perhatian\n2. <strong>Hero Section</strong> — Headline utama, sub-headline, CTA button\n3. <strong>Features/Benefits</strong> — Kenapa memilih produk ini\n4. <strong>Social Proof</strong> — Testimoni, logo klien, rating\n5. <strong>Pricing</strong> (opsional) — Paket harga\n6. <strong>FAQ</strong> (opsional) — Pertanyaan umum\n7. <strong>Final CTA</strong> — Ajakan terakhir sebelum footer\n8. <strong>Footer</strong> — Info singkat + link`,
    example: `<!DOCTYPE html>\n<html lang="id">\n<head>\n  <title>SuperApp - Produktivitas Lebih Tinggi</title>\n</head>\n<body>\n\n  <!-- 1. NAVBAR -->\n  <header>\n    <nav>Logo | Features | Pricing | Login | <button>Coba Gratis</button></nav>\n  </header>\n\n  <!-- 2. HERO -->\n  <section id="hero">\n    <h1>Tingkatkan Produktivitas 3x Lipat</h1>\n    <p>SuperApp membantu tim kamu bekerja lebih cepat dan cerdas.</p>\n    <button>Mulai Gratis Sekarang →</button>\n  </section>\n\n  <!-- 3. FEATURES -->\n  <section id="features">\n    <h2>Kenapa SuperApp?</h2>\n    <div>⚡ Fitur 1</div>\n    <div>🔒 Fitur 2</div>\n    <div>🚀 Fitur 3</div>\n  </section>\n\n  <!-- 4. FOOTER -->\n  <footer>\n    <p>&copy; 2024 SuperApp</p>\n  </footer>\n\n</body>\n</html>`,
    challenge: "Buat kerangka (skeleton) landing page lengkap dengan semua 5 section dasar: navbar, hero, features (3 fitur), social proof, dan footer."
  },
  {
    id: 47,
    title: "Hero Section",
    content: `Hero section adalah bagian paling atas setelah navbar — bagian pertama yang dilihat pengunjung. Ini adalah komponen paling penting dalam landing page.\n\n<strong>Elemen hero yang efektif:</strong>\n• <strong>Headline (H1)</strong> — Pernyataan nilai utama yang kuat dan singkat\n• <strong>Sub-headline</strong> — Penjelasan singkat yang memperkuat headline\n• <strong>CTA Button</strong> — Ajakan bertindak yang jelas dan kontras\n• <strong>Visual</strong> — Gambar, illustration, atau video yang relevan\n\n<strong>Tips copywriting hero:</strong>\n• Headline langsung ke manfaat, bukan deskripsi produk\n• Sub-headline menjelaskan bagaimana/kenapa\n• CTA menggunakan kata aksi yang spesifik (Mulai, Daftar, Download)`,
    example: `<section style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:80px 40px;text-align:center">\n\n  <!-- Headline utama -->\n  <h1 style="font-size:2.5rem;margin-bottom:16px">\n    Belajar Coding dari Nol hingga Siap Kerja\n  </h1>\n\n  <!-- Sub-headline -->\n  <p style="font-size:1.2rem;opacity:0.9;max-width:600px;margin:0 auto 32px">\n    Platform interaktif dengan 50 materi terstruktur, latihan coding langsung, \n    dan panduan praktis yang bisa langsung dipraktikkan.\n  </p>\n\n  <!-- CTA Buttons -->\n  <div>\n    <a href="/daftar" style="background:white;color:#667eea;padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:bold;margin:8px">\n      🚀 Mulai Belajar Gratis\n    </a>\n    <a href="/demo" style="border:2px solid white;color:white;padding:14px 32px;border-radius:8px;text-decoration:none;margin:8px">\n      ▶️ Lihat Demo\n    </a>\n  </div>\n\n  <!-- Social proof kecil -->\n  <p style="margin-top:24px;opacity:0.8;font-size:0.9rem">\n    ⭐ Dipercaya 10.000+ pelajar di Indonesia\n  </p>\n\n</section>`,
    challenge: "Buat hero section yang menarik dengan gradient background, headline besar, sub-headline, 2 CTA button (utama dan sekunder), dan mini social proof."
  },
  {
    id: 48,
    title: "CTA (Call to Action)",
    content: `CTA (Call to Action) adalah elemen yang mendorong pengunjung untuk melakukan aksi tertentu. CTA yang baik adalah kunci konversi.\n\n<strong>Elemen CTA yang efektif:</strong>\n• <strong>Kata kerja aksi</strong>: Mulai, Daftar, Download, Coba, Beli\n• <strong>Manfaat spesifik</strong>: "Coba Gratis 14 Hari"\n• <strong>Urgensi</strong>: "Daftar Sekarang - Terbatas!"\n• <strong>Desain kontras</strong>: Warna berbeda dari background\n• <strong>Ukuran yang pas</strong>: Mudah diklik, tidak terlalu besar\n\n<strong>Jenis CTA:</strong>\n• Primary CTA — Aksi utama (warna mencolok)\n• Secondary CTA — Aksi alternatif (outline/ghost button)\n• Inline CTA — Di dalam teks atau konten`,
    example: `<!-- Section CTA Banner -->\n<section style="background:#2c3e50;color:white;padding:60px 40px;text-align:center">\n  <h2 style="font-size:2rem">Siap Mulai Perjalananmu?</h2>\n  <p style="font-size:1.1rem;opacity:0.8;margin-bottom:30px">\n    Bergabung dengan ribuan developer yang sudah belajar bersama kami.\n  </p>\n  \n  <!-- Primary CTA -->\n  <a href="/daftar" style="background:#e74c3c;color:white;padding:15px 40px;border-radius:50px;text-decoration:none;font-size:1.1rem;font-weight:bold;margin:8px;display:inline-block">\n    🚀 Daftar Gratis Sekarang\n  </a>\n  \n  <!-- Secondary CTA -->\n  <a href="/demo" style="border:2px solid white;color:white;padding:15px 40px;border-radius:50px;text-decoration:none;font-size:1.1rem;margin:8px;display:inline-block">\n    ▶️ Lihat Demo Dulu\n  </a>\n\n  <p style="margin-top:16px;font-size:0.85rem;opacity:0.6">\n    Tidak perlu kartu kredit. Gratis selamanya untuk fitur dasar.\n  </p>\n</section>`,
    challenge: "Buat section CTA yang menarik dengan headline ajakan, sub-teks, primary button (warna mencolok), dan secondary button (ghost/outline style)."
  },
  {
    id: 49,
    title: "Layout Bootstrap",
    content: `Bootstrap adalah framework CSS yang menyederhanakan pembuatan layout responsif. Bootstrap menggunakan sistem grid 12 kolom.\n\n<strong>Konsep Grid Bootstrap:</strong>\n• <code>.container</code> — Membungkus konten dengan max-width dan auto margin\n• <code>.row</code> — Satu baris grid (wrapper untuk kolom)\n• <code>.col-*</code> — Kolom (dari 1-12)\n\n<strong>Breakpoint responsif:</strong>\n• <code>col-sm-*</code> — ≥576px (mobile landscape)\n• <code>col-md-*</code> — ≥768px (tablet)\n• <code>col-lg-*</code> — ≥992px (desktop)\n• <code>col-xl-*</code> — ≥1200px (wide desktop)\n\n<strong>Contoh:</strong> <code>col-12 col-md-6 col-lg-4</code> = 1 kolom di mobile, 2 di tablet, 3 di desktop`,
    example: `<!-- Perlu Bootstrap CSS di head -->\n<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">\n\n<div class="container mt-4">\n  <h2 class="text-center mb-4">Fitur Kami</h2>\n  \n  <div class="row g-3">\n    <!-- Di mobile: 1 kolom. Di tablet: 2. Di desktop: 3 -->\n    <div class="col-12 col-md-6 col-lg-4">\n      <div class="card p-3 h-100">\n        <h5>⚡ Cepat</h5>\n        <p>Performa tinggi untuk pengalaman terbaik</p>\n      </div>\n    </div>\n    <div class="col-12 col-md-6 col-lg-4">\n      <div class="card p-3 h-100">\n        <h5>🔒 Aman</h5>\n        <p>Keamanan data terjamin setiap saat</p>\n      </div>\n    </div>\n    <div class="col-12 col-md-6 col-lg-4">\n      <div class="card p-3 h-100">\n        <h5>🚀 Mudah</h5>\n        <p>Interface intuitif untuk semua pengguna</p>\n      </div>\n    </div>\n  </div>\n</div>`,
    challenge: "Buat layout Bootstrap dengan 4 kartu yang responsif: 1 kolom di mobile, 2 kolom di tablet, dan 4 kolom di desktop. Setiap kartu berisi icon, judul, dan deskripsi."
  },
  {
    id: 50,
    title: "Mini Project: Landing Page",
    content: `Selamat! 🎉 Kamu telah menyelesaikan semua 50 materi HTML! Sekarang saatnya menerapkan semua yang telah dipelajari dalam sebuah mini project landing page yang lengkap.\n\n<strong>Yang akan kita buat:</strong>\n• Landing page produk/jasa fiksi\n• Menggunakan Bootstrap untuk layout\n• Semua section: Navbar, Hero, Features, Testimonial, CTA, Footer\n• Responsif di semua ukuran layar\n• Menggunakan semantic HTML\n• Meta tags lengkap\n\n<strong>Checklist final project:</strong>\n✅ Struktur HTML5 yang benar\n✅ Meta tags (charset, viewport, description)\n✅ Favicon\n✅ Navbar dengan Bootstrap\n✅ Hero section dengan CTA\n✅ Features section (3 kolom)\n✅ Testimonial\n✅ Footer\n✅ Semantic HTML (header, nav, main, section, footer)`,
    example: `<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <meta name="description" content="CodeMaster - Platform belajar coding interaktif terbaik di Indonesia">\n  <title>CodeMaster - Belajar Coding</title>\n  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">\n  <style>\n    .hero { background: linear-gradient(135deg,#0f2027,#203a43,#2c5364); color:white; padding:100px 0; }\n    .feature-icon { font-size: 2.5rem; }\n    .testimonial-card { border-left: 4px solid #0d6efd; }\n  </style>\n</head>\n<body>\n\n  <!-- NAVBAR -->\n  <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">\n    <div class="container">\n      <a class="navbar-brand fw-bold" href="#">🚀 CodeMaster</a>\n      <div class="collapse navbar-collapse">\n        <ul class="navbar-nav ms-auto">\n          <li class="nav-item"><a class="nav-link" href="#features">Fitur</a></li>\n          <li class="nav-item"><a class="nav-link" href="#testimonial">Testimoni</a></li>\n          <li class="nav-item"><a class="btn btn-primary ms-2" href="#daftar">Mulai Gratis</a></li>\n        </ul>\n      </div>\n    </div>\n  </nav>\n\n  <!-- HERO -->\n  <header class="hero text-center">\n    <div class="container">\n      <h1 class="display-4 fw-bold">Kuasai Coding dalam 30 Hari</h1>\n      <p class="lead mt-3 mb-4">Belajar HTML, CSS, dan JavaScript dengan metode interaktif yang menyenangkan.</p>\n      <a href="#daftar" class="btn btn-primary btn-lg me-2">🚀 Mulai Gratis</a>\n      <a href="#features" class="btn btn-outline-light btn-lg">Pelajari Lebih</a>\n      <p class="mt-3 small opacity-75">⭐ 10.000+ pelajar aktif</p>\n    </div>\n  </header>\n\n  <!-- FEATURES -->\n  <main>\n  <section id="features" class="py-5">\n    <div class="container">\n      <h2 class="text-center mb-5">Kenapa CodeMaster?</h2>\n      <div class="row g-4">\n        <div class="col-md-4 text-center">\n          <div class="feature-icon">📚</div>\n          <h4 class="mt-2">50+ Materi Terstruktur</h4>\n          <p>Kurikulum dari nol hingga siap kerja, disusun oleh praktisi industri.</p>\n        </div>\n        <div class="col-md-4 text-center">\n          <div class="feature-icon">💻</div>\n          <h4 class="mt-2">Editor Interaktif</h4>\n          <p>Langsung coding di browser, lihat hasilnya seketika tanpa setup.</p>\n        </div>\n        <div class="col-md-4 text-center">\n          <div class="feature-icon">🏆</div>\n          <h4 class="mt-2">Challenge & Project</h4>\n          <p>Uji kemampuan di setiap materi dan bangun portfolio nyata.</p>\n        </div>\n      </div>\n    </div>\n  </section>\n\n  <!-- TESTIMONIAL -->\n  <section id="testimonial" class="py-5 bg-light">\n    <div class="container">\n      <h2 class="text-center mb-5">Kata Mereka</h2>\n      <div class="row g-4">\n        <div class="col-md-4">\n          <div class="card testimonial-card p-4 h-100">\n            <p>"Dalam 2 bulan saya bisa bikin website sendiri!"</p>\n            <strong>— Andi, 19 tahun</strong>\n          </div>\n        </div>\n        <div class="col-md-4">\n          <div class="card testimonial-card p-4 h-100">\n            <p>"Materinya sangat mudah dipahami, perfect untuk pemula."</p>\n            <strong>— Sari, Mahasiswa D3</strong>\n          </div>\n        </div>\n        <div class="col-md-4">\n          <div class="card testimonial-card p-4 h-100">\n            <p>"Berhasil dapat kerja pertama setelah 3 bulan belajar!"</p>\n            <strong>— Budi, Fresh Graduate</strong>\n          </div>\n        </div>\n      </div>\n    </div>\n  </section>\n  </main>\n\n  <!-- FOOTER -->\n  <footer class="bg-dark text-white text-center py-4">\n    <p>&copy; 2024 CodeMaster. Made with ❤️ for learners</p>\n  </footer>\n\n  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>\n</body>\n</html>`,
    challenge: "Buat landing page lengkap untuk brand/produk apapun yang kamu mau, menggunakan semua skill HTML yang sudah dipelajari: semantic HTML, meta tags, Bootstrap, hero section, features, dan footer."
  }
];

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

function getLessonById(id) {
  return lessons.find(l => l.id === parseInt(id)) || null;
}

function getIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id')) || 1;
}

// ============================================================
// INTERACTIVE CODING EDITOR
// ============================================================

function runCode() {
  const code = document.getElementById('code-editor').value;
  const preview = document.getElementById('preview-frame');
  const doc = preview.contentDocument || preview.contentWindow.document;
  doc.open();
  doc.write(code);
  doc.close();
}

// ============================================================
// CHALLENGE VALIDATION
// ============================================================

function validateChallenge() {
  const userCode = document.getElementById('challenge-editor').value.trim();
  const resultEl = document.getElementById('challenge-result');

  if (!userCode) {
    showResult(resultEl, false, 'Kode masih kosong. Tulis kode HTML kamu dulu!');
    return;
  }

  // Run the user's code in the iframe first
  runChallengeCode();

  // Basic presence checks (DOM string analysis)
  const lower = userCode.toLowerCase();
  const lessonId = getIdFromURL();
  const lesson = getLessonById(lessonId);

  const checks = getChallengeChecks(lessonId, lower, userCode);

  if (checks.pass) {
    showResult(resultEl, true, checks.message || '✅ Hebat! Tantangan berhasil diselesaikan!');
  } else {
    showResult(resultEl, false, checks.message || '❌ Hmm, coba cek lagi kode kamu.');
  }
}

function getChallengeChecks(id, lower, raw) {
  const checks = {
    1:  () => lower.includes('<p') ? pass('Keren! Kamu berhasil membuat paragraf!') : fail('Pastikan kamu menggunakan tag <p>...'),
    2:  () => lower.includes('<!doctype') && lower.includes('<html') && lower.includes('<head') && lower.includes('<body') ? pass() : fail('Pastikan semua elemen wajib ada: !DOCTYPE, html, head, body.'),
    3:  () => lower.includes('<h1') && lower.includes('<h2') && lower.includes('<h3') ? pass() : fail('Buat heading h1, h2, dan h3.'),
    4:  () => (lower.match(/<p/g) || []).length >= 3 ? pass() : fail('Buat setidaknya 3 tag <p>.'),
    5:  () => lower.includes('<br') ? pass() : fail('Gunakan tag <br> untuk memisahkan baris.'),
    6:  () => (lower.includes('<strong') || lower.includes('<b') ) && (lower.includes('<em') || lower.includes('<i')) && lower.includes('<mark') ? pass() : fail('Gunakan <strong>, <em>, dan <mark> sekaligus.'),
    7:  () => lower.includes('<!--') && (lower.match(/<!--/g)||[]).length >= 2 ? pass() : fail('Tambahkan minimal 2 komentar HTML menggunakan <!-- -->.'),
    8:  () => lower.includes('href=') && lower.includes('target="_blank"') ? pass() : fail('Pastikan ada link dengan target="_blank".'),
    9:  () => lower.includes('<img') && lower.includes('alt=') ? pass() : fail('Gunakan tag <img> dengan atribut alt.'),
    10: () => lower.includes('<ol') && lower.includes('<ul') && lower.includes('<li') ? pass() : fail('Buat satu <ol> dan satu <ul> dengan <li>.'),
    11: () => lower.includes('<table') && lower.includes('<th') && lower.includes('<td') ? pass() : fail('Buat tabel dengan <table>, <th>, dan <td>.'),
    12: () => lower.includes('<thead') && lower.includes('<tbody') ? pass() : fail('Gunakan <thead> dan <tbody>.'),
    13: () => (lower.match(/<div/g)||[]).length >= 2 ? pass() : fail('Buat minimal 2 tag <div>.'),
    14: () => lower.includes('<span') ? pass() : fail('Gunakan tag <span>.'),
    15: () => lower.includes('id=') && lower.includes('class=') && lower.includes('title=') ? pass() : fail('Gunakan atribut id, class, dan title sekaligus.'),
    16: () => lower.includes('<header') && lower.includes('<nav') && lower.includes('<main') && lower.includes('<footer') ? pass() : fail('Gunakan <header>, <nav>, <main>, dan <footer>.'),
    17: () => lower.includes('<header') && lower.includes('<section') && lower.includes('<main') && lower.includes('<footer') ? pass() : fail('Buat layout dengan header, hero section, main, footer.'),
    18: () => lower.includes('<header') && lower.includes('<nav') && lower.includes('<a') ? pass() : fail('Buat header dengan nav dan link.'),
    19: () => lower.includes('<nav') && lower.includes('<ul') && (lower.match(/<li/g)||[]).length >= 4 ? pass() : fail('Navbar harus menggunakan <nav>, <ul>, dan minimal 4 <li>.'),
    20: () => lower.includes('<section') && (lower.match(/<article/g)||[]).length >= 2 ? pass() : fail('Buat 1 section yang berisi minimal 2 article.'),
    21: () => lower.includes('<footer') && lower.includes('<a') ? pass() : fail('Buat <footer> dengan link navigasi.'),
    22: () => lower.includes('<figure') && lower.includes('<figcaption') && lower.includes('<details') ? pass() : fail('Gunakan <figure>, <figcaption>, dan <details>.'),
    23: () => lower.includes('<!doctype') && lower.includes('charset') && lower.includes('viewport') && lower.includes('alt=') ? pass() : fail('Pastikan ada DOCTYPE, charset, viewport, dan alt pada gambar.'),
    24: () => lower.includes('<form') && (lower.match(/<input/g)||[]).length >= 3 && lower.includes('type="submit"') ? pass() : fail('Form harus punya 3 input dan tombol submit.'),
    25: () => lower.includes('maxlength') && lower.includes('readonly') ? pass() : fail('Gunakan atribut maxlength dan readonly.'),
    26: () => lower.includes('type="email"') && lower.includes('type="password"') && lower.includes('type="date"') ? pass() : fail('Gunakan type email, password, dan date.'),
    27: () => lower.includes('type="submit"') && lower.includes('type="reset"') && lower.includes('onclick') ? pass() : fail('Buat 3 tombol: onclick, submit, dan reset.'),
    28: () => lower.includes('<textarea') && lower.includes('placeholder') && lower.includes('rows=') ? pass() : fail('Buat textarea dengan placeholder dan rows.'),
    29: () => lower.includes('for=') && (lower.match(/<label/g)||[]).length >= 4 ? pass() : fail('Buat minimal 4 label dengan atribut for.'),
    30: () => lower.includes('required') && lower.includes('minlength') && lower.includes('type="email"') ? pass() : fail('Gunakan required, minlength, dan type email.'),
    31: () => lower.includes('<select') && (lower.match(/<option/g)||[]).length >= 5 ? pass() : fail('Buat dropdown dengan minimal 5 option.'),
    32: () => lower.includes('type="checkbox"') && lower.includes('type="radio"') ? pass() : fail('Gunakan checkbox DAN radio button.'),
    33: () => lower.includes('loading="lazy"') && lower.includes('object-fit') ? pass() : fail('Gunakan loading="lazy" dan object-fit:cover.'),
    34: () => lower.includes('<video') && lower.includes('controls') && lower.includes('poster') ? pass() : fail('Buat video dengan controls dan poster.'),
    35: () => lower.includes('<audio') && lower.includes('controls') && lower.includes('preload') ? pass() : fail('Buat audio dengan controls dan preload.'),
    36: () => lower.includes('<iframe') && lower.includes('title=') ? pass() : fail('Buat iframe dengan atribut title.'),
    37: () => lower.includes('youtube.com/embed') ? pass() : fail('Embed video YouTube menggunakan youtube.com/embed.'),
    38: () => lower.includes('&lt;') && lower.includes('&copy;') ? pass() : fail('Gunakan entity &lt; dan &copy;.'),
    39: () => {
      const emojis = raw.match(/[\u{1F300}-\u{1FFFF}]/gu) || [];
      return emojis.length >= 5 ? pass() : fail('Gunakan minimal 5 emoji berbeda langsung dalam teks.');
    },
    40: () => lower.includes('<link rel="icon"') ? pass() : fail('Tambahkan favicon menggunakan <link rel="icon">.'),
    41: () => lower.includes('og:title') && lower.includes('og:description') && lower.includes('og:image') ? pass() : fail('Tambahkan meta og:title, og:description, og:image.'),
    42: () => lower.includes('<link rel="stylesheet"') && lower.includes('<style') && lower.includes('style=') ? pass() : fail('Gunakan ketiga metode CSS: link, style, dan inline.'),
    43: () => lower.includes('src=') && lower.includes('<script') && lower.includes('onclick') ? pass() : fail('Gunakan external script, internal script, dan onclick.'),
    44: () => lower.includes('<link rel="stylesheet"') && lower.includes('<style') && lower.includes('style=') ? pass() : fail('Demonstrasikan ketiga metode CSS.'),
    45: () => lower.includes('css/') && lower.includes('images/') && lower.includes('js/') ? pass() : fail('Gunakan path relatif ke folder css/, images/, dan js/.'),
    46: () => lower.includes('<header') && lower.includes('hero') && lower.includes('features') && lower.includes('<footer') ? pass() : fail('Buat skeleton dengan header, #hero, #features, dan footer.'),
    47: () => lower.includes('gradient') && (lower.match(/<a|<button/g)||[]).length >= 2 ? pass() : fail('Hero harus punya gradient dan minimal 2 CTA button/link.'),
    48: () => lower.includes('btn') || (lower.match(/<a|<button/g)||[]).length >= 2 ? pass() : fail('Buat primary dan secondary CTA button.'),
    49: () => lower.includes('col-md-') && lower.includes('col-lg-') && (lower.match(/col-/g)||[]).length >= 4 ? pass() : fail('Gunakan class Bootstrap col-md- dan col-lg- pada minimal 4 kolom.'),
    50: () => lower.includes('<header') && lower.includes('<footer') && lower.includes('<section') && lower.includes('bootstrap') ? pass() : fail('Buat landing page lengkap dengan Bootstrap, header, section, dan footer.')
  };

  const fn = checks[id];
  if (fn) return fn();
  return pass('Challenge selesai!');

  function pass(msg) { return { pass: true, message: msg || '✅ Luar biasa! Tantangan berhasil!' }; }
  function fail(msg) { return { pass: false, message: '❌ ' + msg }; }
}

function showResult(el, isCorrect, message) {
  el.className = 'challenge-result ' + (isCorrect ? 'result-correct' : 'result-wrong');
  el.innerHTML = message;
  el.style.display = 'block';
}

function runChallengeCode() {
  const code = document.getElementById('challenge-editor').value;
  const preview = document.getElementById('challenge-preview');
  if (!preview) return;
  const doc = preview.contentDocument || preview.contentWindow.document;
  doc.open();
  doc.write(code);
  doc.close();
}

// ============================================================
// NAVIGATION
// ============================================================

function navigateLesson(direction) {
  const currentId = getIdFromURL();
  const newId = currentId + direction;
  if (newId >= 1 && newId <= lessons.length) {
    window.location.href = `lesson.html?id=${newId}`;
  }
}

// ============================================================
// DASHBOARD: Generate lesson cards
// ============================================================

function generateDashboard() {
  const container = document.getElementById('lessons-grid');
  if (!container) return;

  const CATEGORIES = [
    { label: 'HTML Dasar', color: '#4361ee', start: 1, end: 10 },
    { label: 'Tabel & Elemen', color: '#3a86ff', start: 11, end: 22 },
    { label: 'Best Practice', color: '#06d6a0', start: 23, end: 23 },
    { label: 'Form & Input', color: '#f77f00', start: 24, end: 32 },
    { label: 'Media', color: '#e63946', start: 33, end: 37 },
    { label: 'Karakter & Meta', color: '#8338ec', start: 38, end: 45 },
    { label: 'Project', color: '#ff006e', start: 46, end: 50 },
  ];

  let html = '';
  CATEGORIES.forEach(cat => {
    html += `<div class="category-block">
      <div class="category-header" style="border-left: 4px solid ${cat.color}">
        <span class="category-label" style="color: ${cat.color}">${cat.label}</span>
        <span class="category-count">${cat.end - cat.start + 1} materi</span>
      </div>
      <div class="lesson-cards-grid">`;

    for (let i = cat.start; i <= cat.end; i++) {
      const lesson = getLessonById(i);
      if (!lesson) continue;
      html += `
        <a href="lesson.html?id=${i}" class="lesson-card" id="lesson-card-${i}">
          <div class="lesson-number" style="background:${cat.color}20;color:${cat.color}">
            ${String(i).padStart(2, '0')}
          </div>
          <div class="lesson-info">
            <div class="lesson-title">${lesson.title}</div>
          </div>
          <div class="lesson-arrow">→</div>
        </a>`;
    }

    html += `</div></div>`;
  });

  container.innerHTML = html;
}

// ============================================================
// LESSON PAGE: Load lesson content
// ============================================================

function loadLesson() {
  const id = getIdFromURL();
  const lesson = getLessonById(id);
  if (!lesson) { document.body.innerHTML = '<p>Materi tidak ditemukan.</p>'; return; }

  // Update page elements
  setTextIfExists('lesson-id', `Materi ${lesson.id} dari ${lessons.length}`);
  setHTMLIfExists('lesson-title', lesson.title);
  setHTMLIfExists('lesson-content', lesson.content.replace(/\n/g, '<br>'));
  setTextIfExists('lesson-challenge', lesson.challenge);

  // Code editor default
  const editor = document.getElementById('code-editor');
  if (editor) editor.value = lesson.example;

  // Update nav buttons
  const prevBtn = document.getElementById('btn-prev');
  const nextBtn = document.getElementById('btn-next');
  if (prevBtn) prevBtn.disabled = id <= 1;
  if (nextBtn) nextBtn.disabled = id >= lessons.length;

  // Progress bar
  const prog = document.getElementById('progress-bar');
  if (prog) {
    const pct = Math.round((id / lessons.length) * 100);
    prog.style.width = pct + '%';
    prog.setAttribute('aria-valuenow', pct);
  }

  // Run initial code
  setTimeout(runCode, 100);

  // Update page title
  document.title = `Materi ${id}: ${lesson.title} — Learn2Build`;
}

// ============================================================
// CHALLENGE PAGE: Load challenge content
// ============================================================

function loadChallenge() {
  const id = getIdFromURL();
  const lesson = getLessonById(id);
  if (!lesson) return;

  setHTMLIfExists('challenge-lesson-title', `Materi ${id}: ${lesson.title}`);
  setHTMLIfExists('challenge-question', lesson.challenge);

  const editor = document.getElementById('challenge-editor');
  if (editor) editor.value = '';

  document.title = `Challenge ${id}: ${lesson.title} — Learn2Build`;
}

// ============================================================
// HELPERS
// ============================================================

function setTextIfExists(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function setHTMLIfExists(id, val) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = val;
}

// ============================================================
// PROJECT PAGE logic
// ============================================================

const projectSteps = [
  {
    title: 'Langkah 1: Struktur HTML Dasar',
    instruction: 'Buat struktur HTML5 yang lengkap dengan DOCTYPE, html, head (charset, viewport, title), dan body.',
    starter: `<!DOCTYPE html>\n<html lang="id">\n<head>\n  <!-- Tambahkan meta charset dan viewport di sini -->\n  <title>Website Saya</title>\n</head>\n<body>\n  <!-- Konten akan ditambahkan di langkah berikutnya -->\n</body>\n</html>`,
    check: (code) => {
      const l = code.toLowerCase();
      return l.includes('<!doctype') && l.includes('charset') && l.includes('viewport');
    },
    checkMsg: 'Pastikan ada !DOCTYPE, charset UTF-8, dan meta viewport.'
  },
  {
    title: 'Langkah 2: Tambahkan Konten',
    instruction: 'Tambahkan header dengan nama website, sebuah section hero dengan heading besar dan paragraf, dan footer.',
    starter: `<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Website Saya</title>\n</head>\n<body>\n\n  <header>\n    <!-- Tambahkan nama website di sini -->\n  </header>\n\n  <section>\n    <!-- Tambahkan heading dan paragraf di sini -->\n  </section>\n\n  <footer>\n    <!-- Tambahkan copyright di sini -->\n  </footer>\n\n</body>\n</html>`,
    check: (code) => {
      const l = code.toLowerCase();
      return l.includes('<header') && l.includes('<section') && l.includes('<footer') && l.includes('<h1');
    },
    checkMsg: 'Pastikan ada <header>, <section>, <footer>, dan setidaknya <h1>.'
  },
  {
    title: 'Langkah 3: Tambahkan Bootstrap Button',
    instruction: 'Tambahkan link Bootstrap CDN di head, lalu buat tombol Bootstrap di hero section.',
    starter: `<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Website Saya</title>\n  <!-- Tambahkan link Bootstrap CDN di sini -->\n</head>\n<body>\n\n  <header>\n    <h2>Website Saya</h2>\n  </header>\n\n  <section style="padding:40px;text-align:center">\n    <h1>Selamat Datang!</h1>\n    <p>Ini adalah website pertama saya.</p>\n    <!-- Tambahkan tombol Bootstrap di sini -->\n  </section>\n\n  <footer style="padding:20px;text-align:center">\n    <p>&copy; 2024 Website Saya</p>\n  </footer>\n\n</body>\n</html>`,
    check: (code) => {
      const l = code.toLowerCase();
      return l.includes('bootstrap') && l.includes('btn');
    },
    checkMsg: 'Tambahkan Bootstrap CDN dan gunakan class btn Bootstrap.'
  },
  {
    title: 'Langkah 4: Layout Bootstrap Lengkap',
    instruction: 'Tambahkan section features dengan Bootstrap grid (3 kolom), masing-masing berisi card sederhana.',
    starter: `<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Website Saya</title>\n  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">\n</head>\n<body>\n\n  <header class="bg-dark text-white p-3">\n    <h2>Website Saya</h2>\n  </header>\n\n  <section class="py-5 text-center">\n    <h1>Selamat Datang!</h1>\n    <p>Ini adalah website pertama saya.</p>\n    <a href="#" class="btn btn-primary">Mulai Sekarang</a>\n  </section>\n\n  <!-- Tambahkan section features dengan Bootstrap grid di sini -->\n  <!-- Hint: gunakan .container > .row > .col-md-4 -->\n\n  <footer class="bg-dark text-white text-center p-3 mt-5">\n    <p>&copy; 2024 Website Saya</p>\n  </footer>\n\n  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>\n</body>\n</html>`,
    check: (code) => {
      const l = code.toLowerCase();
      return l.includes('col-md-4') && l.includes('row') && l.includes('container');
    },
    checkMsg: 'Gunakan class Bootstrap: container, row, dan col-md-4.'
  }
];

let currentProjectStep = 0;

function loadProjectStep(step) {
  currentProjectStep = step;
  const s = projectSteps[step];
  if (!s) return;

  setHTMLIfExists('project-step-title', s.title);
  setHTMLIfExists('project-instruction', s.instruction);

  const editor = document.getElementById('project-editor');
  if (editor) editor.value = s.starter;

  // Update step indicators
  document.querySelectorAll('.step-indicator').forEach((el, idx) => {
    el.classList.toggle('active', idx === step);
    el.classList.toggle('done', idx < step);
  });

  const resultEl = document.getElementById('project-result');
  if (resultEl) { resultEl.style.display = 'none'; }

  setTimeout(runProjectCode, 100);
}

function runProjectCode() {
  const code = document.getElementById('project-editor').value;
  const preview = document.getElementById('project-preview');
  if (!preview) return;
  const doc = preview.contentDocument || preview.contentWindow.document;
  doc.open();
  doc.write(code);
  doc.close();
}

function checkProjectStep() {
  const code = document.getElementById('project-editor').value;
  const s = projectSteps[currentProjectStep];
  const resultEl = document.getElementById('project-result');
  if (!s || !resultEl) return;

  runProjectCode();

  if (s.check(code)) {
    showResult(resultEl, true, `✅ Langkah ${currentProjectStep + 1} selesai! ${currentProjectStep < projectSteps.length - 1 ? 'Klik "Langkah Berikutnya" untuk melanjutkan.' : '🎉 Proyek selesai! Selamat!'}`);

    const nextBtn = document.getElementById('btn-next-step');
    if (nextBtn) nextBtn.disabled = false;
  } else {
    showResult(resultEl, false, `❌ ${s.checkMsg}`);
  }
}

function nextProjectStep() {
  if (currentProjectStep < projectSteps.length - 1) {
    loadProjectStep(currentProjectStep + 1);
  }
}
