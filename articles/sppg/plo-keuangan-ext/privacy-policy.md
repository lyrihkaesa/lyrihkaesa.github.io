# Kebijakan Privasi & Ketentuan Layanan — Asisten PLO Keuangan

**Terakhir Diperbarui:** 16 November 2026

---

## 1. Gambaran Umum & Penafian Pihak Ketiga (Disclaimer)

**Asisten PLO Keuangan** ("Ekstensi") adalah ekstensi peramban (*browser extension*) produktivitas independen yang dirancang untuk membantu pengelola keuangan dapur SPPG dalam mengelola, menyinkronkan, dan mengotomatiskan pengisian draf transaksi pengeluaran pada portal **AKSIS Kemenkeu** (`digitms.kemenkeu.go.id`) serta portal **SIPGN SCM BGN** (`sipgn-scm.bgn.go.id`).

### Penafian Pihak Ketiga (Third-Party Disclaimer)
* **Bukan Aplikasi Resmi Pemerintah**: Ekstensi ini dikembangkan secara independen oleh pihak ketiga sebagai alat bantu kerja dan **TIDAK berafiliasi, didukung, disponsori, atau disetujui secara resmi oleh Kementerian Keuangan Republik Indonesia, Badan Gizi Nasional (BGN), maupun instansi pemerintah lainnya**.
* **Hak Kekayaan Intelektual**: Semua nama merek, logo, dan hak cipta portal AKSIS Kemenkeu serta SIPGN SCM BGN adalah milik masing-masing pemilik hak yang sah.
* **Tanggung Jawab Pengguna**: Pengguna bertanggung jawab penuh untuk melakukan verifikasi akhir atas kelompok, subkelompok, deskripsi, kuantitas, satuan, harga, dan dokumen pendukung sebelum menyimpan atau mengirimkan transaksi pada portal resmi.

Privasi dan keamanan data Anda adalah komitmen utama kami. Dokumen ini menjelaskan jenis data yang diproses, mekanisme penyimpanan, izin peramban (*permissions*), ketentuan penggunaan, serta jaminan perlindungan data sesuai kebijakan **Google Chrome Web Store Developer Program Policies**.

---

## 2. Ketentuan Penggunaan (Terms of Use)

1. **Prinsip "Apa Adanya" (AS IS)**: Perangkat lunak ini disediakan atas dasar "SEBAGAIMANA ADANYA" (*AS IS*) tanpa jaminan dalam bentuk apa pun, baik tersurat maupun tersirat. Pengembang tidak menjamin operasional ekstensi selalu bebas gangguan apabila terjadi perubahan struktur antarmuka pada portal pihak ketiga.
2. **Batasan Tanggung Jawab (*Limitation of Liability*)**: Pengembang tidak bertanggung jawab atas kerugian langsung, tidak langsung, insidental, atau konsekuensial yang timbul dari penggunaan maupun ketidakmampuan menggunakan ekstensi ini.
3. **Penggunaan yang Sah**: Pengguna setuju untuk menggunakan ekstensi hanya sesuai peraturan perundang-undangan yang berlaku serta kebijakan penggunaan pada portal terkait.

---

## 3. Informasi yang Diproses & Dikumpulkan

Asisten PLO Keuangan menerapkan prinsip minimasi data (*data minimization*) dan privasi sejak perancangan (*privacy by design*):

### A. Data Draf, Referensi, & Riwayat Portal (Tersimpan Lokal)
Data kerja berikut diproses di peramban untuk menjalankan fitur produktivitas ekstensi dan **disimpan secara lokal di perangkat Anda** menggunakan `chrome.storage.local`:
* **Draf Rincian Excel/TSV & Draf Pengeluaran**: Tabel rincian pengeluaran, lampiran draf lokal, dan status progres input per baris.
* **Kamus Referensi (`DATA LIST`), Berat Kemasan, & Konversi Satuan**: Daftar referensi kelompok/subkelompok/satuan AKSIS, bobot kemasan (`unit_weight_in_kg`), dan pemetaan satuan SIPGN SCM.
* **Riwayat Transaksi Lokal**: Salinan riwayat rincian pengeluaran dan riwayat pembelian langsung yang diekstrak dari halaman portal yang sedang Anda buka.
* **Konten Halaman Portal Terkait**: Skrip konten hanya membaca dan mengisi elemen formulir/tabel pada `digitms.kemenkeu.go.id` dan `sipgn-scm.bgn.go.id` sesuai aksi pengguna, dan **tidak mengirimkan data isi tabel atau transaksi portal ke server pihak ketiga**.

### B. Preferensi Pengaturan Ekstensi (Tersinkronisasi Chrome)
* Pengaturan tampilan dan otomasi ekstensi (seperti status aktif modul AKSIS/SIPGN SCM, UI Pengeluaran ringkas, paginator otomatis, Auto Biaya per Hari, pilihan Subkelompok Gula duplikat, dan tema) disimpan melalui `chrome.storage.sync` agar tetap konsisten di perangkat Chrome milik pengguna yang masuk dengan profil Google yang sama.

### C. Otentikasi & Verifikasi Akun Asisten SPPG
Ekstensi terhubung dengan backend pendukung Asisten SPPG dengan dukungan pemilihan server mandiri (*self-hosted HTTPS*):
* **Server Default**: Secara bawaan, ekstensi terhubung ke `https://dapursppg.web.id/api/v1`.
* **Dukungan Server HTTPS Mandiri**: Pengguna dapat mengatur alamat server Asisten SPPG mandiri berprotokol **HTTPS** melalui pengaturan server pada halaman login (protokol non-HTTPS hanya diizinkan untuk *loopback* `localhost`/`127.0.0.1`/`[::1]` saat pengujian lokal).
* **Kredensial Saat Masuk (Login)**: Alamat email dan kata sandi dikirimkan melalui koneksi terenkripsi HTTPS ke endpoint `/login` pada server Asisten SPPG pilihan Anda untuk mendapatkan token sesi. Kata sandi **tidak pernah disimpan secara permanen** di peramban.
* **Data Sesi di Peramban**: Token otentikasi (*Bearer Token*), nama dan email pengguna, alamat server aktif, serta informasi dapur aktif disimpan hanya di `chrome.storage.local` (tanpa fallback `localStorage` halaman web).
* **Validasi Sesi Berkala**: Ekstensi menghubungi endpoint `/me` dan `/extension/kitchens` pada server aktif via HTTPS untuk memverifikasi status aktif dapur dan hak akses modul.

### D. Data yang TIDAK PERNAH Kami Kumpulkan
* **Bebas Pelacak & Analitik**: Ekstensi tidak memakai Google Analytics, pixel pelacak, atau SDK telemetri/iklan pihak ketiga.
* **Tidak Ada Pelacakan Penjelajahan Umum**: Ekstensi tidak membaca atau mencatat riwayat penjelajahan Anda di luar domain portal yang ditetapkan.
* **Tidak Ada Penjualan Data**: Kami **tidak pernah menjual, menyewakan, atau memperdagangkan** data pengguna kepada pihak mana pun.

---

## 4. Izin Peramban (*Permissions*) & Justifikasi Penggunaan

Ekstensi hanya meminta izin minimum yang diperlukan:

| Izin (*Permission*) | Tipe | Tujuan & Justifikasi Penggunaan |
| :--- | :--- | :--- |
| `storage` | Izin API | Menyimpan token sesi, profil akun, draf Excel/TSV, kamus referensi, berat kemasan, dan riwayat lokal melalui `chrome.storage.local`, serta menyinkronkan preferensi pengaturan melalui `chrome.storage.sync`. |
| `tabs` | Izin API | Menemukan tab `digitms.kemenkeu.go.id` dan `sipgn-scm.bgn.go.id` yang sedang aktif agar perintah pengisian draf, ekstraksi data, dan pembaruan pengaturan dikirim ke tab yang tepat. |
| `https://digitms.kemenkeu.go.id/*` | *Host Permissions* | Menjalankan peningkatan tata letak modal pengeluaran, pengambilan referensi/riwayat lokal, serta otomasi input rincian pada portal AKSIS Kemenkeu. |
| `https://sipgn-scm.bgn.go.id/*` | *Host Permissions* | Menampilkan bilah bantu pengisian bahan baku, pencarian kamus berat kemasan, dan ekstraksi riwayat pembelian pada portal SIPGN SCM BGN. |
| `https://dapursppg.web.id/*` | *Host Permissions* | Berkomunikasi aman melalui HTTPS dengan backend Asisten SPPG untuk autentikasi pengguna, daftar dapur, dan validasi lisensi modul. |
| `optional_host_permissions` (`https://*/*`) | *Optional Host Permissions* | Diminta secara eksplisit saat pengguna memilih menggunakan server Asisten SPPG mandiri berprotokol HTTPS di pengaturan server halaman login. |

---

## 5. Keamanan Data & Transmisi Jaringan

* Seluruh komunikasi ke backend Asisten SPPG diwajibkan menggunakan **HTTPS (TLS)** untuk host eksternal dan menerapkan *fail-closed* apabila izin host ditolak.
* Ekstensi tidak memuat atau mengeksekusi skrip jarak jauh (*no remote code execution*). Seluruh kode aplikasi dibundel di dalam paket Manifest V3 terverifikasi.

---

## 6. Kendali Pengguna & Penghapusan Data

Anda memiliki kendali penuh atas data yang tersimpan:
* **Keluar Akun (Logout)**: Menghapus token sesi dan konteks dapur aktif dari perangkat melalui menu pengaturan akun di popup ekstensi.
* **Hapus Item Kamus & Riwayat**: Pengguna dapat menghapus item kamus berat, konversi satuan, atau entri riwayat transaksi secara manual langsung dari halaman pengelola ekstensi.
* **Penghapusan Total**: Mencopot pemasangan (*uninstall*) ekstensi dari Google Chrome (`chrome://extensions`) akan menghapus seluruh data lokal ekstensi di peramban secara otomatis.

---

## 7. Kepatuhan Kebijakan Google Chrome Web Store

Asisten PLO Keuangan mematuhi:
1. **Single Purpose Policy**: Berfokus pada satu tujuan, yaitu membantu pengisian, peninjauan, dan sinkronisasi draf transaksi pengeluaran pada portal AKSIS Kemenkeu dan SIPGN SCM BGN.
2. **User Data Privacy Policy**: Memenuhi kewajiban *Limited Use*, transparansi data, dan sertifikasi non-penjualan data pengguna.
3. **Anti-Impersonation Policy**: Menyatakan secara terbuka statusnya sebagai ekstensi pihak ketiga independen.

---

## 8. Pembaruan Kebijakan

Dokumen ini dapat diperbarui sewaktu-waktu seiring pengembangan fitur atau pembaruan kebijakan Chrome Web Store. Tanggal pembaruan terbaru selalu dicantumkan di bagian atas halaman ini.

---

## 9. Kontak & Dukungan

Untuk pertanyaan terkait privasi, penghapusan data, atau bantuan teknis, silakan hubungi:
* **Website Resmi**: [https://dapursppg.web.id](https://dapursppg.web.id)
* **Dokumentasi & Panduan**: [https://kaesa.charapon.my.id](https://kaesa.charapon.my.id)
* **Email Dukungan**: kaesalyrih@gmail.com
