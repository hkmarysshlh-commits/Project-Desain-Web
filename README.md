# Segara Seafood

Website informasi dan pemesanan hasil laut. Proyek akhir Desain Web berdasarkan data proyek SBD `proyek_tangkap_ikan`.

## Anggota kelompok

| Nama | NIM | Pembagian tugas |
|---|---|---|
| Nabila Aurellia K | 25670102 | HTML, CSS, Bootstrap |
| Hikmah Riyadlus S | 25670119 | JavaScript dan pengujian |

## Teknologi

HTML5, CSS3, Bootstrap 5.3.3 lokal, JavaScript.

- Referensi komponen: https://getbootstrap.com/docs/5.3/components/navbar/ dan https://getbootstrap.com/docs/5.3/components/modal/

## Cara menjalankan

1. Ekstrak proyek.
2. Folder `bootstrap-5.3.3-dist` sudah disertakan dari rilis resmi Bootstrap 5.3.3; tidak perlu diunduh atau disalin lagi.
3. Pastikan file `bootstrap-5.3.3-dist/css/bootstrap.min.css` dan `bootstrap-5.3.3-dist/js/bootstrap.bundle.min.js` tersedia.
4. Buka folder SegaraSeafood di VS Code, klik kanan index.html, pilih Open with Live Server.

## Struktur folder

```text
SegaraSeafood/
├── assets/images/
├── bootstrap-5.3.3-dist/
│   ├── css/bootstrap.min.css
│   └── js/bootstrap.bundle.min.js
├── index.html
├── style.css
├── script.js
├── sumber-foto.html
└── README.md
```

## Fitur

- Beranda, Tentang Kami, katalog 20 jenis seafood, pencarian dan filter kategori, detail produk (kategori, rasa, tekstur, olahan, dan harga), galeri, footer.
- Harga per kilogram, subtotal otomatis, penambahan beberapa produk, perubahan berat dan penghapusan pesanan.
- Formulir pelanggan, validasi email, nomor WhatsApp, tanggal pengiriman, metode pembayaran, dan persetujuan.
- Nota setelah pemesanan berhasil dan riwayat pesanan.

## Bagian kode

- index.html: struktur Bootstrap, pilihan kategori, tempat katalog, modal detail, formulir, tabel dan nota.
- style.css: warna, ukuran, tata letak dan tampilan responsif.
- script.js: array 20 produk safood dan fungsi interaksi, seperti filter, detail, perhitungan harga, validasi dan riwayat.

Data produk (nama, kategori, harga, foto, rasa, tekstur dan olahan) disimpan pada array produkSeafood di bagian atas script.js. Harga produk cukup diubah pada properti price. Fungsi tampilkanKatalog() membuat kartu Bootstrap sesuai kategori dan pencarian. Fungsi tampilkanDetail() mengisi modal melalui document.getElementById().textContent.

Fungsi hitungHarga() menghitung harga per kg dikali jumlah kg. Fungsi tambahPesanan(), ubahBerat(), hapusPesanan(), dan hitungTotal() mengatur keranjang. Fungsi validasiPesanan() memeriksa isian pelanggan, lalu kirimPesanan() menyimpan dan menampilkan nota.

## Data dan batasan

Data awal Tongkol, Cakalang, Tuna, Kembung, dan harga mengikuti proyek SBD sebelumnya. Jenis tambahan dan harga adalah data contoh. Katalog menggunakan 20 foto referensi berbeda dan 8 foto pelengkap dari sumber internet. Foto disesuaikan ringan tanpa AI generatif atau mengubah bentuk hewan. Bingkai kartu diisi foto penuh dengan object-fit: cover dan posisi fokus; foto asli berasio natural tanpa bidang warna tambahan dan tetap terlihat utuh pada detail. Sebagian ukuran sumber di bawah 1200 × 900 piksel; foto dipertahankan tanpa pembesaran paksa. Sumber, ukuran asli, dan catatan izin penggunaan terdapat di sumber-foto.html. Foto adalah referensi tugas, bukan dokumentasi stok asli Segara Seafood; periksa izin pemakaian ulang sebelum publikasi. Kontak pada footer berupa contoh yang belum terverifikasi.

Aplikasi front-end untuk pembelajaran; tidak mengirim pesanan ke server, tidak tersambung database, dan tidak memproses pembayaran sungguhan. Riwayat disimpan melalui sessionStorage selama sesi tab; gunakan data pelanggan contoh. Harga belum termasuk ongkos kirim.

## Contoh uji

Pilih Tuna 2 kg: subtotal Rp120.000. Jika menjadi 3 kg: Rp180.000 sebelum klik Tambah Pesanan. Tambahkan lagi Kerang Hijau 3 kg dan Udang Windu 1 kg, lalu ubah atau hapus item. Isi data pelanggan, pilih tanggal, metode pembayaran, centang persetujuan, lalu kirim. Nota dan riwayat muncul.