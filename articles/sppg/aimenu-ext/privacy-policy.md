# Kebijakan Privasi & Ketentuan Layanan — Asisten Menu PLO Gizi

**Terakhir Diperbarui:** 28 Oktober 2026

---

## 1. Gambaran Umum & Penafian Pihak Ketiga (Disclaimer)

**Asisten Menu PLO Gizi** ("Ekstensi") adalah ekstensi peramban (*browser extension*) produktivitas independen yang dirancang untuk mempermudah tenaga gizi, perencana menu, dan tim operasional dapur dalam mengelola perencanaan menu dan menyalin rincian nilai gizi bahan makanan ke spreadsheet (Microsoft Excel / Google Sheets) pada portal SIPGN BGN (`sipgn-aimenu.bgn.go.id`).

### Penafian Pihak Ketiga (Third-Party Disclaimer)
* **Bukan Aplikasi Resmi Pemerintah**: Ekstensi ini dikembangkan secara independen oleh pihak ketiga sebagai alat bantu kerja dan **TIDAK berafiliasi, didukung, disponsori, atau disetujui secara resmi oleh Badan Gizi Nasional (BGN), Kementerian, maupun instansi pemerintah Republik Indonesia manapun**.
* **Hak Kekayaan Intelektual**: Semua nama merek, logo, dan hak cipta portal SIPGN BGN adalah milik masing-masing pemilik hak yang sah.
* **Tanggung Jawab Pengguna**: Pengguna bertanggung jawab penuh untuk melakukan verifikasi akhir dan validasi kebenaran data nilai gizi, bahan makanan, serta gramatur sebelum digunakan dalam pelaporan atau keperluan resmi.

Privasi dan keamanan data Anda adalah komitmen utama kami. Dokumen ini menjelaskan jenis data yang diproses, mekanisme penyimpanan lokal, izin peramban (*permissions*), syarat penggunaan, serta jaminan perlindungan data sesuai kebijakan resmi **Google Chrome Web Store Developer Program Policies**.

---

## 2. Ketentuan Penggunaan (Terms of Use)

1. **Prinsip "Apa Adanya" (AS IS)**: Perangkat lunak ini disediakan atas dasar "SEBAGAIMANA ADANYA" (*AS IS*) tanpa jaminan dalam bentuk apa pun, baik tersurat maupun tersirat. Pengembang tidak menjamin bahwa operasional ekstensi akan selalu bebas dari gangguan atau kesalahan jika terjadi perubahan struktur kode pada portal pihak ketiga.
2. **Batasan Tanggung Jawab (*Limitation of Liability*)**: Pengembang tidak bertanggung jawab atas kerugian langsung, tidak langsung, insidental, atau konsekuensial yang timbul dari penggunaan atau ketidakmampuan menggunakan ekstensi ini.
3. **Penggunaan yang Sah**: Pengguna setuju untuk hanya menggunakan ekstensi ini sesuai dengan hukum yang berlaku dan kebijakan penggunaan portal yang bersangkutan.

---

## 3. Informasi yang Diproses & Dikumpulkan

Asisten Menu PLO Gizi beroperasi dengan prinsip minimasi data (*data minimization*) dan privasi sejak perancangan (*privacy by design*):

### A. Data Preferensi Format & Koleksi Lokal (Tersimpan Lokal)
* **Urutan Kolom Ekspor Gizi**: Pengaturan urutan kolom salin Excel (misal: ENERGY, PROTEIN, LEMAK, KARBOHIDRAT, SERAT), status aktif kolom, label nama kolom kustom, serta format desimal (koma atau titik) disimpan **100% secara lokal pada peramban Anda** menggunakan API `chrome.storage.local`.
* **Koleksi Menu & Bahan Makanan Tersimpan**: Data koleksi menu dan catatan bahan makanan yang Anda simpan melalui ekstensi disimpan di penyimpanan lokal peramban perangkat Anda.
* **Fitur Cadangan Ekspor & Impor JSON**: Berkas ekspor dan impor JSON (koleksi menu dan bahan makanan) diproses secara lokal di komputer pengguna tanpa pernah dikirimkan ke server luar.
* **Tidak Ada Sinkronisasi ke Pihak Ketiga**: Data preferensi dan koleksi menu Anda tidak pernah dikirimkan atau disinkronkan ke server publik pihak ketiga tanpa persetujuan Anda.

### B. Otentikasi & Verifikasi Akun Asisten SPPG
Ekstensi mendukung otentikasi ke backend pendukung Asisten SPPG dengan fleksibilitas pemilihan server (*multi-host support*):
* **Server Default (Bawaan)**: Secara default, ekstensi terhubung ke server utama `https://dapursppg.web.id`.
* **Dukungan Server Mandiri / Host Lain yang Kompatibel**: Pengguna memiliki kendali penuh untuk menghubungkan ekstensi ke host lain yang kompatibel (misalnya instalasi server internal dapur, server lokal instansi, atau *self-hosted backend*) melalui menu pengaturan ekstensi.
* **Kredensial Saat Masuk (Login)**: Alamat email dan kata sandi dikirimkan secara aman melalui protokol terenkripsi HTTPS ke endpoint otentikasi server aktif yang sedang dipilih pengguna (secara default: `https://dapursppg.web.id/api/v1/login`, atau `<host-pilihan-pengguna>/api/v1/login`). Apabila pengguna mengaktifkan host kustom, kredensial login **hanya dikirimkan langsung ke host yang ditentukan tersebut** dan tidak pernah dikirimkan ke server default.
* **Data yang Disimpan di Peramban**: Token otentikasi (*Bearer Token*), profil ringkas (nama & email), alamat host aktif, serta status unit dapur aktif disimpan di penyimpanan lokal peramban (`chrome.storage.local`). Kata sandi Anda **tidak pernah disimpan secara permanen** di peramban.
* **Pengecekan Status Berkala**: Ekstensi melakukan panggilan HTTPS ke endpoint profil (misal: `/api/v1/me`) pada server aktif secara berkala untuk memvalidasi sesi aktif pengguna dan konteks unit dapur.
* **Izin Dinamis untuk Host Tambahan**: Saat pengguna menambahkan atau beralih ke host kustom di luar server default, ekstensi akan meminta konfirmasi izin host peramban (*optional host permissions*) secara eksplisit sebelum melakukan permintaan jaringan ke host tersebut.

### C. Pemrosesan Data di Sisi Klien (In-Memory Processing)
* Saat Anda mengeklik tombol "Salin" pada tabel bahan makanan, data baris nilai gizi diekstrak langsung dari elemen DOM halaman portal yang sedang Anda buka, diformat ke format tab-delimited (TSV) di memori peramban, lalu disalin ke clipboard sistem Anda.
* Tidak ada data nilai gizi yang disalin yang dikirim ke server luar saat proses salin ke clipboard dilakukan.

### D. Data yang TIDAK PERNAH Kami Kumpulkan
* **Bebas Pelacak & Analitik**: Ekstensi tidak menggunakan Google Analytics, tracking pixel, pustaka telemetri, maupun skrip pelacak pihak ketiga.
* **Tidak Ada Pemantauan Riwayat Penjelajahan**: Ekstensi tidak memantau, mencatat, atau membaca aktivitas penjelajahan Anda di luar portal SIPGN.
* **Tidak Ada Penjualan Data**: Kami **tidak pernah menjual, menyewakan, membagikan, atau memperdagangkan** data pengguna kepada pihak mana pun untuk tujuan apa pun.

---

## 4. Izin Peramban (*Permissions*) & Justifikasi Penggunaan

Ekstensi hanya meminta izin minimum (*least privilege*) yang esensial untuk menjalankan fitur produktivitasnya:

| Izin (*Permission*) | Tipe | Tujuan & Justifikasi Penggunaan |
| :--- | :--- | :--- |
| `storage` | Izin API | Menyimpan sesi otentikasi token, preferensi urutan kolom gizi Excel, status aktif ekstensi, serta koleksi menu di penyimpanan lokal komputer pengguna. |
| `activeTab` | Izin API | Mengizinkan ekstensi berinteraksi secara aman dengan tab portal SIPGN yang sedang dibuka saat pengguna membuka popup atau menyinkronkan status ekstensi. |
| `tabs` | Izin API | Mendeteksi perpindahan rute URL pada portal SIPGN untuk menampilkan atau menyembunyikan bilah pendamping (*companion toolbar*) secara tepat. |
| `https://sipgn-aimenu.bgn.go.id/*` | *Host Permissions* | Membatasi pembacaan tabel dan injeksi tombol pembantu salin gizi Excel **hanya** pada portal resmi SIPGN BGN. Ekstensi tidak berjalan pada domain lain. |
| `https://dapursppg.web.id/*` | *Host Permissions* | Memungkinkan komunikasi HTTPS yang aman ke server backend default Asisten SPPG untuk proses autentikasi akun dan sinkronisasi profil dapur. |
| `optional_host_permissions` (`https://*/*`, `http://*/*`) | *Optional Host Permissions* | Memungkinkan pengguna menghubungkan ekstensi ke host lain atau server mandiri (*self-hosted*) yang kompatibel melalui izin peramban dinamis (*runtime permission request*) yang disetujui secara sadar oleh pengguna. |

---

## 5. Keamanan Data & Transmisi Jaringan

* Seluruh komunikasi jaringan ke server backend dienkripsi menggunakan protokol standar industri **HTTPS (Transport Layer Security / TLS)**.
* Ekstensi tidak mengeksekusi skrip dari jarak jauh (*remote code execution*). Seluruh logika aplikasi telah dibundel secara lokal di dalam paket ekstensi terverifikasi sesuai kebijakan Manifest V3.

---

## 6. Kendali Pengguna & Penghapusan Data

Anda memiliki kendali penuh atas data Anda setiap saat:
* **Keluar Akun (Logout)**: Anda dapat keluar dari sesi kapan saja melalui popup ekstensi, yang akan langsung menghapus token otentikasi dan sesi aktif dari penyimpanan lokal peramban.
* **Reset Preferensi**: Anda dapat mereset urutan kolom gizi Excel ke konfigurasi standar kapan saja melalui modal pengaturan kolom.
* **Penghapusan Total**: Menghapus (*uninstall*) ekstensi dari Google Chrome (`chrome://extensions`) akan **secara permanen dan otomatis menghapus seluruh data lokal ekstensi** dari komputer Anda.

---

## 7. Kepatuhan Kebijakan Google Chrome Web Store

Asisten Menu PLO Gizi mematuhi secara menyeluruh:
1. **Kebijakan Tujuan Tunggal (*Single Purpose Policy*)**: Ekstensi hanya berfokus pada satu tujuan, yaitu membantu pengelolaan menu dan penyalinan data gizi bahan makanan pada portal SIPGN BGN.
2. **Kebijakan Data Pengguna (*User Data Privacy Policy*)**: Memenuhi syarat pembatasan penggunaan data (*Limited Use*), transparansi penuh, dan jaminan non-penjualan data pengguna.
3. **Kebijakan Anti-Peniruan Identitas (*Anti-Impersonation Policy*)**: Menegaskan secara jujur dan transparan identitas sebagai perangkat lunak pihak ketiga independen.

---

## 8. Pembaruan Dokumen

Kebijakan Privasi dan Ketentuan Layanan ini dapat diperbarui sewaktu-waktu seiring dengan peningkatan fitur atau penyesuaian regulasi peramban. Tanggal pembaruan terbaru akan selalu dicantumkan pada bagian atas dokumen ini.

---

## 9. Kontak & Dukungan

Jika Anda memiliki pertanyaan, masukan, atau memerlukan bantuan teknis terkait kebijakan ini atau penggunaan ekstensi, silakan hubungi kami melalui:
* **Website Resmi**: [https://dapursppg.web.id](https://dapursppg.web.id)
* **Dokumentasi & Panduan**: [https://lyrihkaesa.github.io](https://lyrihkaesa.github.io)
* **Email Dukungan**: kaesalyrih@gmail.com atau support@dapursppg.web.id
