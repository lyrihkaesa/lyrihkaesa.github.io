---
title: Windows Installation
authors: lyrihkaesa
tags: [guide, windows-10, windows-11]
---

## PC Information

- Nama Initial:
  - ❌ Kaesa Lyrih  
    Takutnya nanti path-nya user jadi `Kaesa Lyrih`, jika path user terdapat `spasi` nanti akan berdampak `⚠ Warning` pada saat membuat project `Android Studio`. Jadi pastikan usernya disesuaikan sejak awal.
  - ✅ kaesa  
    Nanti path usernya menjadi `kaesa`.
- Partisi Disk
  - C: System Windows 11
  - D: Development  
    Data file dan folder proyek simpan pada disk ini (untuk web development saat ini sudah menggunakan Lerd di WSL Ubuntu).  
    Pada disk ini bisa juga digunakan untuk menyimpan file `Google Drive`.
    - `D:\GoogleDrive` : jangan lupa di sembunyikan *hidden*
    - `D:\Projects` : berisi proyek misal
      - `D:\Projects\Laravel\belajar_laravel_oop`
      - `D:\Projects\Flutter\kaesa_inventory`
      - `D:\Projects\NextJS\backend_kaesa_inventory`
      - dst.
    - `D:\Program File` : untuk menyimpan program yang membutuhkan akses khusus atau instalasi terpisah.
  - E: Data  
    Untuk menyimpan file seperti `Anime`, `Music Videos`, `Program`, data dari `Android`, dsb.
  - Pasang perangkat lunak paling sering digunakan
    - Microsoft Office Home 2024
    - Microsoft Visual C++ Redistributable (2008 - 2022 / v14) & .NET Runtime
    - Update Driver/Windows Update, terutama driver printer & GPU yang sering terlupakan.
    - Google Drive Desktop
    - WSL Ubuntu & [Lerd](https://lerd.sh/id/) untuk web development
    - Setting Browser semua Profile yang dibutuhkan [Kaesa, Utama, Organisasi/Sekolah]
  - Sementara itu dulu...

<!--truncate-->

import SearchableTable from '@site/src/components/SearchableTable';
import { windowsApps } from '@site/src/data/windowsApps';

## Daftar Aplikasi (Searchable)

<SearchableTable items={windowsApps} />

## Other

Aktivasi windows untuk laptop yang dibeli sudah include Windows 10/11 Home and Student, tinggal `Traubleshoting Key Activation` otomatis nanti akan teraktivasi. Jadi jangan khawatir soal key-nya hilang atau tidak saat install ulang windows. Karena Key-nya itu sudah di include di bios bawaan Laptop.

Untuk pengguna PC Desktop tidak itu tergantung karena itu rakitan dan bukan ORM (PC Desktop yang dirakit langsung di pabrik) anda wajib backup dulu Key Windows kalian, bisa jadi sudah terkoneksi dengan akun Microsoft yang sudah login di windows kalian juga.

## Flow

- Aktivasi Windows
- Install semua Driver Windows
	- Windows Update
- Uninstall Bloatware Windows
- Install Software (gunakan tabel di atas atau `winget`)


Backup dan Restore Windows: https://www.youtube.com/watch?v=GMOAT0NHjwA


## Windows 11

Ketika sampai onboard `Let's connect you to a network` ini artinya anda disuruh konek internet untuk menggunakan akun online Microsoft, jika ingin pakai akun local/offline harus melakukan hal berikut:
- `Fn` + `Shift` + `F10` nanti muncul `cmd.exe`
```cmd
start ms-cxh:localonly
```

Nanti akan muncul popup membuat local account.

- Resource: https://www.youtube.com/watch?v=TVJ3gGqkMak

Jangan versi OBS v30.0.0 keatas karena tidak support NVIDIA 740n pakai saja OBS-Studio-29.0-Full-Installer-x64.exe .

## Install Ulang

.....