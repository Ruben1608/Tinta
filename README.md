# NoteFlow — Your Learning Space

_(sebelumnya bernama Tinta)_

NoteFlow adalah aplikasi catatan tulisan tangan buatanmu sendiri: buku catatan, papan tak terbatas, pena peka tekanan, stabilo, laso, bentuk otomatis, catatan tempel, ekspor PNG/PDF, dan bisa dibuka **tanpa internet**.

## Isi folder

| File | Gunanya |
|---|---|
| `index.html` | Seluruh aplikasi (tampilan + kode) |
| `manifest.webmanifest` | Nama, ikon, dan warna aplikasi saat di-install |
| `sw.js` | *Service worker*: menyimpan aplikasi supaya bisa dibuka offline |
| `icon-192.png`, `icon-512.png`, `maskable-512.png` | Ikon aplikasi |

Semua file harus ada di **satu folder yang sama**.

---

## Langkah 1 — Taruh di internet pakai GitHub Pages (gratis)

Paling gampang pakai laptop atau PC, tapi bisa juga dari tablet (buka github.com di Chrome, pilih "Situs desktop").

1. Buka **github.com** → login (atau daftar dulu).
2. Klik **+** di kanan atas → **New repository**.
   - Repository name: `tinta`
   - Pilih **Public** (GitHub Pages gratis hanya untuk repo publik).
   - Klik **Create repository**.
3. Di halaman repo, klik **uploading an existing file**.
4. Pilih **semua file** di folder ini sekaligus (termasuk README.md) → tunggu selesai → klik **Commit changes**.
5. Buka tab **Settings** → menu **Pages** (di kiri).
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)** → **Save**.
6. Tunggu 1–2 menit, lalu refresh halaman itu. Muncul alamat seperti:
   **`https://namakamu.github.io/tinta/`**

> Repo publik artinya **kode** aplikasinya bisa dilihat orang. **Catatanmu tidak ikut terupload**: catatan tersimpan di tablet masing-masing.

## Langkah 2 — Install di tablet

1. Buka alamat tadi di **Chrome** di tablet.
2. Ketuk **⋮** (kanan atas) → **Install app** / **Tambahkan ke layar utama**.
   Bisa juga lewat tombol **Install aplikasi** di sidebar Tinta (muncul kalau Chrome mengizinkan).
3. Ikon Tinta muncul di layar utama. Buka dari situ: tampil layar penuh, tanpa bilah Chrome.
4. Coba matikan internet lalu buka lagi: tetap jalan.

## Langkah 3 (opsional) — Jadikan file APK

1. Buka **pwabuilder.com**, tempel alamat GitHub Pages-mu → **Start**.
2. Pilih **Android** → **Generate Package** → unduh zip-nya.
3. Di dalamnya ada file `.apk` untuk dipasang langsung di tablet (izinkan "Instal dari sumber tidak dikenal").
   Ikuti juga petunjuk di zip itu soal file `assetlinks.json` supaya bilah alamat tidak muncul.

---

## Baru di v19: perbaikan ∑ Jadi rumus + tombol update

- Kotak LaTeX tidak lagi berisi contoh abu-abu yang mirip perintah. Selama AI membaca, kotaknya terkunci dan bertuliskan "Hasil dari AI akan muncul di sini otomatis".
- Kalau AI tidak menjawab dalam **40 detik**, muncul pesan jelas dan tombol **Coba lagi** (dulu berputar terus).
- **⋯ → Periksa update** (paling bawah): menampilkan versi NoteFlow dan memaksa mengambil versi terbaru. Catatanmu tidak terhapus.

## v18: ∑ Jadi rumus lebih kilat

- **Mode Kilat** (bawaan): menyalin rumus memakai model ringan (Gemini 3.5 Flash-Lite dengan berpikir minimal, atau Claude Haiku), karena tugasnya cuma menyalin, bukan menyelesaikan. Ganti ke **Teliti** di **⋯ → Pengaturan AI** kalau tulisanmu sering salah dibaca.
- Pembuat notasi rumus (± 680 KB) sekarang **diunduh duluan** begitu kamu melingkari sesuatu, jadi tidak menunggu lagi saat menekan ∑.
- Gambar yang dikirim untuk rumus lebih kecil (cukup untuk dibaca), dan ada **penghitung detik** saat AI membaca.

## v17: jawaban AI lebih cepat, tetap benar

- AI diminta menjawab **ringkas tapi langkahnya tetap lengkap** (tanpa pembuka, tanpa mengulang soal), dan **mengecek ulang hitungannya** sebelum menulis hasil. Jawaban lebih pendek = selesai lebih cepat.
- Saat menunggu, jendela AI menampilkan **berapa detik** AI sudah berpikir.
- Tips: lingkari **satu soal saja**, bukan satu halaman — gambar lebih kecil, AI lebih cepat dan lebih fokus.

## v16: Claude + Gemini sekaligus

- **⋯ → Pengaturan AI** sekarang berisi daftar AI: **Gemini** (gratis), **Claude** (kunci API), dan **Server Claude** (lanjutan).
- **Claude dengan kunci API**: buat kunci di platform.claude.com → API Keys (isi kredit dulu di Billing, minimal $5) → tempel di **Claude (Anthropic) → Atur** → **Tes kunci** → centang → **Simpan**. Tidak perlu Cloudflare.
  - Model **Haiku 5.5** (cepat & murah, $0,10 / $0,50 per 1 juta token) atau **Sonnet 5.5** (lebih tajam, $2 / $10).
  - Kunci hanya tersimpan di perangkat ini. Jangan kirim kunci ke siapa pun. Kalau perangkat hilang, hapus kuncinya di platform.claude.com.
- Pilih AI per fitur: **✦ AI Math** (jelaskan, petunjuk, periksa) bawaannya **Claude**, **∑ Jadi rumus** bawaannya **Gemini** (cepat & gratis). Bisa diganti di Pengaturan AI.

## v15: AI lebih cepat

- **Mode Cepat** (bawaan) untuk Gemini: AI berpikir lebih singkat, jadi jawaban muncul jauh lebih cepat. Bisa diganti ke **Teliti** di **⋯ → Pengaturan AI** untuk soal sulit.
- Gambar catatan yang dikirim ke AI dibuat lebih ringan supaya cepat terkirim, tapi tetap jelas terbaca.
- Paling cepat: pilih model **3.5 Flash-Lite** di Pengaturan AI.

## v14: ∑ Jadi rumus (tulisan tangan → notasi matematika)

1. Lingkari rumus tulisan tanganmu dengan **laso**.
2. Ketuk **∑ Jadi rumus** (tombol hijau). AI membaca tulisanmu dan menampilkan pratinjau notasinya (∫, pecahan, akar, limit, matriks, dll.).
3. Kalau ada yang salah baca, koreksi kode LaTeX di bawah pratinjau — pratinjaunya ikut berubah.
4. Pilih **Ganti tulisan** atau **Taruh di bawahnya**, lalu **Sisipkan rumus**.
5. Mau mengubah rumus nanti? Lingkari rumusnya → **∑ Edit rumus**.

Butuh AI yang sudah tersambung (Gemini gratis, server Claude, atau NoteFlow versi Claude). Warna rumus mengikuti warna tinta yang dilingkari.

## v13: tambah warna pena

- Di bilah atas (pena, bentuk, stabilo) ada tombol **+** setelah warna. Ketuk untuk menambah slot warna (maks. **8**), lalu pilih warnanya di jendela yang muncul.
- Ketuk warna yang sedang aktif sekali lagi untuk menggantinya, atau **Hapus warna ini dari bilah**.
- Slot warna tersimpan, jadi tidak perlu diatur ulang.

## v12: ✂ Potong jadi gambar + kertas hitam

**Potong jadi gambar (buat slide TikTok/Instagram)**
1. Buka buku → menu **⋯ → Potong jadi gambar (slide)**.
2. Seret stylus di atas catatan untuk memotong satu bagian (jari tetap untuk geser & zoom). Ulangi untuk bagian berikutnya — tiap potongan diberi nomor urut slide.
3. **Lebar penuh** (nyala) = potongan selalu selebar halaman, seperti slide catatan di TikTok. Matikan untuk memotong kotak bebas.
4. **+ Halaman ini** = tambahkan satu halaman utuh (cocok untuk slide pembuka).
5. **Bagikan** = kirim semua gambar sekaligus (pilih TikTok di daftar bagikan) · **Simpan** = unduh ke galeri. Resolusinya tajam (± 2460 px lebar).

**Semua halaman sebagai gambar**: menu **⋯ → Semua halaman sebagai gambar**.

**Kertas hitam + ukuran kotak**: menu **⋯ → Template & warna kertas** → pilih **Kotak**, warna **Hitam**, lalu ukuran kotak **Kecil / Sedang / Besar**. Garis grid di kertas hitam dibuat lebih jelas. Tips: pilih kotak **Besar** supaya satu baris tulisan pas satu kotak.

## v10: ✦ AI Math gratis pakai Gemini

AI Math sekarang bisa langsung jalan di NoteFlow yang terpasang di tablet, **gratis**, pakai Google Gemini:

1. Buka **aistudio.google.com** (masuk pakai akun Google) → **Get API key** → **Create API key** → salin kuncinya.
2. Di NoteFlow: lingkari tulisan dengan laso → **✦ AI Math** → **Sambungkan Gemini (gratis)** (atau menu **⋯ → Pengaturan AI**).
3. Tempel kunci → **Tes kunci** sampai muncul *Kunci berfungsi ✓* → centang persetujuan → **Simpan**.

- Model: **3.8 Flash** (bawaan, paling pintar di versi gratis) atau **3.5 Flash-Lite** (lebih ringan).
- Versi gratis punya batas pemakaian. Kalau muncul "kuota habis", tunggu sebentar atau besok.
- Di versi gratis, Google boleh memakai data yang dikirim untuk meningkatkan produknya. Jangan lingkari catatan pribadi.
- Kunci hanya tersimpan di perangkat ini. Kalau bocor, hapus kuncinya di AI Studio lalu buat yang baru.

## v9: ✦ AI Math langsung tersambung

- Tombol laso sekarang bernama **✦ AI Math** (tetap bisa untuk pelajaran lain juga).
- **Paling gampang: buka NoteFlow lewat aplikasi Claude** (link artifact NoteFlow di akun Claude-mu). Di sana AI Math **langsung jalan pakai akun Claude-mu**: tanpa server, tanpa kunci API, tanpa bayar terpisah. Pemakaiannya ikut batas paket Claude-mu. Saat pertama dipakai, Claude akan minta izin sekali.
- Jawaban muncul sambil diketik (streaming). Pengaturan AI Math: mode **Cepat** atau **Teliti**.
- Catatan di versi Claude dan versi yang dipasang dari GitHub disimpan terpisah. Pindahkan dengan **Cadangkan** di satu versi lalu **Pulihkan** di versi lainnya.
- Di versi GitHub (yang dipasang di layar utama), AI Math tetap butuh server sendiri (lihat v8 di bawah), atau ketuk **Buka NoteFlow di Claude**.

## v8: ✦ Tanya AI langsung di NoteFlow

Lingkari tulisan dengan **laso** → ketuk **✦ Tanya AI** → jendela kecil muncul di samping (di HP: di bawah) dan Claude menjelaskan bagian itu. Tidak perlu pindah aplikasi.

- Tombol cepat: **Jelaskan**, **Kasih petunjuk** (tanpa langsung kasih jawaban), **Periksa langkahku**, **Ringkas**, **Ubah jadi teks**, **Buat soal mirip**.
- Bisa tanya lanjutan di kolom bawah, atau ketuk **Petunjuk berikutnya / Lebih sederhana / Contoh lain**.
- Rumus tampil rapi (LaTeX). **Sisipkan ke catatan** menaruh jawabannya sebagai kotak ungu **✦ Jawaban AI**.
- Tombol **✦** di bilah atas: bertanya tentang seluruh halaman yang sedang dibuka.
- Jendelanya bisa digeser (tarik judulnya), dikecilkan (–), atau ditutup (×).

### Sekali saja: sambungkan AI (± 15 menit)

Kenapa perlu server sendiri? Kunci API Anthropic itu seperti kartu ATM: kalau ditaruh di dalam aplikasi web, siapa pun bisa mengambilnya dan memakai kreditmu. Jadi kuncinya disimpan di **Cloudflare Worker** (server kecil gratis) milikmu, dan NoteFlow hanya bicara ke server itu.

**A. Kunci API Anthropic (berbayar sesuai pemakaian)**
1. Buka **platform.claude.com** dan daftar/masuk.
2. Menu **Billing** → beli kredit (minimal **$5**; tidak ada versi gratis).
3. Menu **API Keys** → **Create Key** → salin kuncinya (diawali `sk-ant-`). **Jangan kirim kunci ini ke siapa pun, termasuk ke chat.**

**B. Server AI di Cloudflare (gratis)**
1. Buka **dash.cloudflare.com** → daftar gratis.
2. **Workers & Pages** → **Create** → **Create Worker** → beri nama `noteflow-ai` → **Deploy**.
3. **Edit code** → hapus semua isinya → tempel isi file [`worker/noteflow-ai.js`](worker/noteflow-ai.js) → **Deploy**.
4. Kembali ke halaman worker → **Settings** → **Variables and Secrets** → **Add**:
   - `ANTHROPIC_API_KEY` — tipe **Secret** — kunci dari langkah A.
   - `ACCESS_CODE` — tipe **Secret** — kata sandi buatanmu sendiri (minimal 6 karakter, misal `ben-belajar-2026`).
   - `ALLOWED_ORIGIN` — tipe **Text** — `https://ruben1608.github.io`
   - (opsional) `MODEL` — `claude-haiku-5-5` atau `claude-sonnet-5-5`
   Lalu **Deploy**.
5. Salin alamat worker-mu, bentuknya `https://noteflow-ai.<namamu>.workers.dev`.

**C. Di NoteFlow**
1. Buka buku → menu **⋯** → **Pengaturan AI** (atau ikon ⚙ di jendela Tanya AI).
2. Isi **Alamat server AI** dan **Kode akses** → **Tes koneksi** sampai muncul *Tersambung ✓*.
3. Pilih model, centang persetujuan, → **Simpan**.

**Model & perkiraan biaya** (harga resmi per 1 juta token: Haiku 5.5 $0,10 masuk / $0,50 keluar; Sonnet 5.5 $2 / $10)
- **Hemat — Claude Haiku 5.5**: kira-kira $0,002 per pertanyaan, jadi $5 cukup untuk ± 2.000+ pertanyaan.
- **Teliti — Claude Sonnet 5.5**: kira-kira $0,03–0,04 per pertanyaan, jadi $5 cukup untuk ± 130–170 pertanyaan.
Angka ini perkiraan (tergantung besar gambar dan panjang jawaban). Pantau pemakaian di platform.claude.com bagian **Usage**.

Privasi: gambar bagian catatan hanya dikirim saat kamu menekan tombol atau mengirim pertanyaan, langsung ke Claude (Anthropic) lewat worker-mu. Kunci API tidak pernah ada di HP/tablet. Kalau HP hilang atau kode bocor, ganti `ACCESS_CODE` di Cloudflare.

Tidak mau pakai server? **⋯ → Kirim halaman ke aplikasi Claude** tetap ada (cara v7, gratis lewat aplikasi Claude-mu).

## v7: ✦ AI Study (kirim ke aplikasi Claude)

Sekarang ada di menu **⋯ → Kirim halaman ke aplikasi Claude**.

1. Pilih **halaman** (maks. 6), atau lingkari dulu bagian catatan dengan **laso** lalu pilih *Bagian yang dipilih laso*.
2. Pilih aksi: **Ringkas**, **Jelaskan konsep**, **Buat kuis**, **Buat flashcard**, **Ubah jadi teks**, atau **Periksa jawabanku**. Boleh tambah arahan sendiri.
3. Ketuk **Bagikan ke Claude**, lalu pilih aplikasi **Claude** di menu Bagikan. Gambar halaman dan instruksinya ikut terkirim (instruksi juga disalin, jadi tinggal tempel kalau tidak muncul).
4. Salin jawaban Claude, lalu kembali ke NoteFlow: **✦ → Tempel jawaban AI ke catatan** (atau menu ⋯ → *Tempel jawaban AI*). Jawabannya jadi kotak ungu berlabel **✦ Jawaban AI**, terpisah dari tulisan aslimu.

Privasi: NoteFlow tidak mengirim apa pun sendiri. Gambar hanya dikirim ke aplikasi yang kamu pilih di menu Bagikan.

## Baru di v6: NoteFlow

- Nama aplikasi menjadi **NoteFlow** dengan logo **N** ungu.
- Warna mengikuti sistem desain NoteFlow: Midnight Navy `#171923`, Warm Ivory `#F5F3EE`, Soft Lavender `#9A87D7`, Sage Green `#82A99B`. Huruf: Manrope (judul) dan Inter (teks).
- Data lama **tetap aman**: penyimpanan di perangkat dan file cadangan lama (`tinta-cadangan-….json`) tetap bisa dibuka. Cadangan baru bernama `noteflow-cadangan-….json`.
- Ikon di layar utama baru berganti setelah Chrome memperbarui aplikasinya (bisa beberapa jam). Untuk langsung ganti: cadangkan dulu, hapus pintasan, lalu install ulang dari alamat yang sama.

## Baru di v5

- **Pensil** dengan tekstur grafit (pilih di pil pena, ikon keempat).
- Pengaturan pena (ikon ⚙ di pil pena): **Ketajaman ujung** (ujung goresan meruncing), **Sensitivitas tekanan**, **Opasitas**, dan **Pola garis** (solid, putus-putus, titik-titik).
- Rak: **Terakhir dibuka** di sidebar, dan tombol **grid/list** di sebelah tombol Baru.
- Editor: **thumbnail halaman di sidebar kiri**. Buka/tutup lewat ikon panel di sebelah judul, lalu ketuk thumbnail untuk pindah halaman.

## Tinta & pena (v4)

- **Prediksi goresan**: tinta digambar sedikit di depan ujung stylus, jadi terasa tanpa jeda. Bisa dimatikan di pengaturan pena (ketuk ikon ⚙ di pil pena).
- **Penghalus tulisan**: tulisan yang gemetar otomatis dihaluskan. Atur 0–100% di pengaturan pena (bawaan 50%).
- **Tekanan & kemiringan**: pena tinta dan kuas ikut menebal saat stylus ditekan atau dimiringkan (kemiringan hanya terbaca kalau stylus-mu mendukung). Pena tinta juga meniru mata pena miring: garis ke arah tertentu lebih tebal.
- **Stabilo lurus otomatis**: goresan stabilo yang hampir lurus diluruskan sendiri (dan dibuat datar kalau hampir mendatar). Ada juga opsi "Selalu garis lurus".
- **Ukuran kertas**: A4, Letter, atau A5, dipilih saat membuat buku atau lewat ⋯ → Template & warna kertas.
- **Balik halaman**: ⋯ → Tampilan halaman → *Balik halaman*. Geser ke samping (2 jari, atau 1 jari dalam mode stylus) atau pakai tombol ‹ › untuk membalik halaman seperti buku.

## ⚠️ Penting: jaga catatanmu

- Catatan disimpan **di tablet itu saja** (IndexedDB browser), tidak tersinkron ke perangkat lain.
- **Jangan** "Hapus data situs" / "Clear storage" untuk Tinta di pengaturan Chrome: catatanmu ikut terhapus.
- Rajin pakai **Cadangkan** di sidebar: hasilnya file `tinta-cadangan-TANGGAL.json` di folder Download. Simpan ke Google Drive.
- Pindah tablet atau install ulang? Buka Tinta → **Pulihkan** → pilih file cadangan itu.
- Sidebar menampilkan kapan terakhir mencadangkan (merah kalau sudah lebih dari 7 hari).

## Kalau mau mengubah aplikasinya

1. Edit `index.html` (bisa langsung di GitHub: klik file → ikon pensil).
2. Buka `sw.js`, naikkan versi di baris `const VERSION = 'tinta-v1';` jadi `'tinta-v2'`, dan seterusnya setiap kali mengubah file.
3. Commit. Setelah 1–2 menit, buka Tinta **dua kali** (tutup lalu buka lagi) supaya versi baru terpasang.

## Ide pengembangan berikutnya

- **Sinkron antarperangkat** pakai Firebase atau Supabase (gratis untuk pemakaian pribadi).
- **Impor PDF** untuk dicoret-coret (pakai pustaka pdf.js).
- **Pengenalan tulisan tangan** biar bisa dicari.

## Folder

- Buat folder lewat **Folder baru** di sidebar, misalnya satu folder per mata kuliah atau per semester.
- Masukkan buku: menu **⋯** pada buku → **Pindah ke folder**. Tekan **Baru** saat sedang di dalam folder untuk membuat buku langsung di folder itu.
- Di **Dokumen** tampil folder dan buku yang belum masuk folder. Pencarian di Dokumen tetap mencari di semua folder.
- **Hapus folder** tidak menghapus bukunya: buku di dalamnya kembali ke Dokumen.
- Folder ikut tersimpan di file **Cadangkan**. Cadangan lama (sebelum ada folder) tetap bisa dipulihkan.

## Gestur & pintasan

- Stylus aktif: menulis · Jari: geser & zoom (mode stylus menyala otomatis)
- Cubit 2 jari: zoom · Ketuk 2 jari: urungkan · Ketuk 3 jari: ulangi
- Selesai menggambar lalu **tahan**: jadi bentuk rapi (lingkaran, kotak, segitiga, garis)
- Keyboard: `P` pena, `H` stabilo, `E` penghapus, `L` laso, `S` bentuk, `T` teks, `N` catatan tempel, `Ctrl+Z` urungkan
