# FOODORDER
### Sistem Informasi Pemesanan Makanan

FOODORDER merupakan website sederhana yang digunakan untuk membantu proses pemesanan makanan dan minuman secara digital. Website ini menyediakan fitur daftar menu, pemesanan, perhitungan total pembayaran, serta pengelolaan data menu.

## 1. Teknologi yang Digunakan

- HTML5 untuk struktur halaman.
- CSS3 untuk desain dan tampilan website.
- JavaScript untuk menjalankan fungsi dan interaksi.
- LocalStorage untuk menyimpan data pada browser.

## 2. Fitur Website

### A. Daftar Menu
- Menampilkan daftar makanan, minuman, dan camilan.
- Menampilkan foto, nama, harga, dan deskripsi menu.
- Pencarian menu berdasarkan nama.
- Penyaringan menu berdasarkan kategori.
- Menampilkan detail menu.
- Menambahkan menu ke keranjang.

### B. Pemesanan
- Menampilkan daftar pesanan.
- Menambah dan mengurangi jumlah pesanan.
- Menghapus item dari keranjang.
- Menghitung subtotal dan total pembayaran secara otomatis.

### C. Pembayaran
- Menampilkan rincian pesanan.
- Menampilkan jumlah item dan total pembayaran.
- Menyediakan pilihan metode pembayaran.
- Menampilkan konfirmasi pembayaran.
- Menyimpan riwayat transaksi.

### D. Kelola Menu
- Menambahkan menu baru.
- Mengubah informasi menu.
- Menghapus menu.
- Mengunggah foto menu.
- Menggunakan URL gambar.
- Mengembalikan daftar menu ke data default.

## 3. Struktur Folder

```text
FOODORDER/
│
├── config/
│   ├── development.js
│   ├── testing.js
│   └── production.js
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── index.html
├── README.md
└── .gitignore
```

## 4. Cara Menjalankan Website

1. Pastikan aplikasi Laragon sudah dijalankan.
2. Simpan folder FOODORDER di dalam direktori `www`.
3. Buka browser.
4. Masukkan alamat berikut:

```text
http://localhost/FOODORDER/
```

5. Website FOODORDER dapat digunakan melalui browser.

## 5. Penyimpanan Data

Website menggunakan LocalStorage pada browser untuk menyimpan data menu, keranjang pesanan, dan riwayat transaksi.

Data tersimpan pada browser yang digunakan sehingga penyimpanan ini belum menggunakan database server.

## 6. Tujuan Pengembangan

Proyek ini dikembangkan sebagai studi kasus mata kuliah Testing dan Implementasi Sistem dengan fokus pada Manajemen Konfigurasi dan Version Control.

Pengembangan dilakukan untuk menerapkan pengelolaan kode program menggunakan Git dan GitHub, meliputi:

- Inisialisasi repository.
- Pengelolaan commit.
- Pembuatan dan pengelolaan branch.
- Pull Request.
- Penggabungan branch (merge).
- Simulasi dan penyelesaian merge conflict.
- Pengelolaan konfigurasi.
- Pengujian fungsi website.
- Pembuatan release dan rollback.

## 7. Pengembang

**Nama:** David Ario Devito  
**NIM:** 2305102019  
**Program Studi:** Sistem Informasi  
**Universitas:** Universitas PGRI Madiun (UNIPMA)

---

*FOODORDER — Sistem Informasi Pemesanan Makanan.*

Catatan sementara untuk pengujian rollback.