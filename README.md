# V-Class Gunadarma Quiz Capture

Userscript Tampermonkey untuk mengambil seluruh soal kuis di **V-Class Universitas Gunadarma** (`v-class.gunadarma.ac.id`) dan menggabungkannya ke dalam satu halaman siap cetak (**Save as PDF**) atau file HTML.

## Latar Belakang

Di V-Class Gunadarma, banyak kuis yang menggunakan pengaturan **Review not permitted** setelah kuis selesai dikerjakan. Akibatnya, mahasiswa tidak bisa melihat kembali soal-soal yang sudah dikerjakan untuk bahan belajar UTS/UAS. 

Karena V-Class biasanya menampilkan 1 soal per halaman, melakukan `Ctrl + P` atau *screenshot* secara manual untuk puluhan soal (misalnya 70 soal) sangat memakan waktu. Script ini mengotomatisasi pengambilan seluruh soal melalui navigasi kuis di latar belakang.

## Fitur

- **Satu Klik untuk Semua Soal:** Mengambil semua halaman soal secara berurutan tanpa perlu membuka satu per satu.
- **Siap Print / Save as PDF:** Menghasilkan halaman baru yang rapi dengan CSS asli V-Class dan *page-break* otomatis agar soal tidak terpotong antar halaman.
- **Ekspor ke HTML:** Opsi untuk mengunduh seluruh soal sebagai file `.html` lokal.
- **Aman & Read-Only:** Hanya membaca konten halaman kuis. Tidak mengubah jawaban, tidak menekan tombol navigasi secara paksa, dan tidak men-submit kuis.

## Cara Instalasi

1. Install ekstensi **Tampermonkey** di browser (Chrome, Edge, Firefox, atau Brave).
   - *Khusus pengguna Chrome/Edge terbaru:* Aktifkan **Developer Mode** di halaman `chrome://extensions` agar Tampermonkey dapat berjalan.
2. Klik ikon Tampermonkey -> pilih **Create a new script...**
3. Hapus seluruh kode bawaan, lalu *copy-paste* kode dari file `vclass-quiz-capture.user.js` di repository ini.
4. Tekan `Ctrl + S` untuk menyimpan.

## Cara Penggunaan

1. Buka halaman kuis di V-Class Gunadarma (`attempt.php` atau `review.php`).
2. Pastikan panel **Quiz navigation** terlihat di layar.
3. Klik tombol **Capture Semua Soal** yang muncul di pojok kanan bawah.
4. Tunggu hingga progres pengambilan selesai (terdapat jeda 250ms per halaman agar tidak membebani server V-Class).
5. Setelah selesai, pilih:
   - **Buka & Print:** Membuka tab baru berisi seluruh soal, lalu tekan `Ctrl + P` -> pilih **Save as PDF** (aktifkan *Background graphics* agar kotak soal tetap rapi).
   - **Download HTML:** Menyimpan seluruh soal ke komputer dalam format `.html`.

## Catatan

- **Timer Tetap Berjalan:** Gunakan script ini saat masih memiliki waktu yang cukup sebelum menekan *Finish attempt*.
- **Tujuan Penggunaan:** Dibuat murni untuk keperluan arsip dan bahan belajar pribadi (persiapan UTS/UAS). Gunakan secara bijak.

## Lisensi

MIT License
