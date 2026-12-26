# CekPNS

Platform persiapan CPNS: landing page, akun peserta, analisis berbayar, dan halaman kelola untuk admin. Situs statis ditambah satu Netlify Function. Data disimpan di Netlify Blobs, jadi tidak perlu database lain.

## Memasang di Netlify
Login, pembayaran, dan halaman kelola butuh server. Menyeret folder ke Netlify Drop **tidak cukup**.

1. Unggah seluruh isi folder ini ke repositori GitHub **privat**. Jangan publik, karena data perhitungan dan soal ikut terbuka.
2. Di Netlify pilih *Add new project > Import an existing project*, lalu pilih repositori itu. Pengaturannya sudah ada di `netlify.toml`.
3. Isi *Project configuration > Environment variables*:

| Nama | Isi |
| --- | --- |
| `SITE_SECRET` | teks acak minimal 32 karakter. Bila diganti, semua orang harus masuk lagi |
| `ADMIN_EMAIL` | email pengelola utama |
| `ADMIN_SANDI` | kata sandi pengelola yang pertama, minimal 10 karakter. Bisa diganti sendiri di Kelola > Kata sandiku |
| `MIDTRANS_SERVER_KEY` | Server Key dari Midtrans |
| `MIDTRANS_PRODUCTION` | `false` untuk uji, `true` untuk sungguhan |
| `RESEND_API_KEY` | boleh kosong. API key dari resend.com untuk email otomatis |
| `EMAIL_PENGIRIM` | boleh kosong. Contoh: `CekPNS <halo@domainmu.id>`, domainnya harus sudah diverifikasi di Resend |

4. Deploy ulang. Buka situs, masuk dengan email dan kata sandi admin, lalu tekan **Kelola**.

Jangan pernah menulis kunci atau kata sandi di dalam file.

## Menyalakan pembayaran
1. Daftar di https://dashboard.midtrans.com, pilih **Sandbox**, dan salin *Server Key* ke Netlify.
2. Di Midtrans, isi *Payment Notification URL* dengan `https://DOMAINMU/api/notifikasi`. Dengan ini analisis terbuka sendiri walau pembeli menutup peramban.
3. Coba beli satu kali dengan simulator Midtrans.
4. Untuk uang sungguhan: selesaikan verifikasi usaha di Midtrans, isi kontak di Kelola > Pengaturan, ganti Server Key ke Production, dan ubah `MIDTRANS_PRODUCTION` menjadi `true`.

## Alur pembelian dan kata sandi
- **Bayar dulu.** Pengunjung mengisi nama dan email, membayar, lalu diminta membuat kata sandi. Akunnya langsung aktif beserta analisisnya. Tautannya berisi kunci rahasia dan hanya bisa dipakai sekali.
- **Sudah punya akun.** Analisis langsung aktif di akun dengan email itu, tanpa membuat kata sandi lagi.
- **Bayar di luar situs.** Buka Kelola > Peserta > Tambah pembeli manual. Salin tautannya bila email otomatis belum aktif.
- **Peramban tertutup sebelum membuat kata sandi.** Pembeli memakai tautan di email, atau salin tautannya dari Kelola > Pembayaran.
- **Lupa kata sandi.** Permintaan masuk ke Kelola > Permintaan kata sandi. Hanya admin yang bisa membuat kata sandi sementara, dan peserta wajib menggantinya setelah masuk. Riwayatnya tercatat di halaman yang sama.
- **Email otomatis** memakai Resend. Tanpa itu semua alur tetap berjalan, tetapi admin mengirim pesannya sendiri lewat tombol Salin pesan.

## Halaman program
Tombol **Program** di kepala halaman membuka kotak berisi semua menu. Setiap menu bawaan punya halaman sendiri yang terbuka untuk umum: `/#program-tryout`, `/#program-analisis`, `/#program-formasi`, `/#program-belajar`, `/#program-jadwal`, dan `/#program-artikel`. Tombol di dalamnya meminta masuk dulu, kecuali analisis yang meminta pembayaran dulu. Menu buatanmu sendiri langsung menuju tujuannya.

## Logo instansi
Logo resmi 24 instansi sudah terpasang di `public/assets/logo`. Bila ada instansi yang mengganti logonya, unggah yang baru lewat Kelola > Logo instansi. Bisa banyak sekaligus: beri nama berkas sesuai instansinya, misalnya `kemenkeu.png` atau `bpkp.png`. Berkas bawaan berasal dari Wikimedia Commons dan keterangannya ada di Sumber data pada kaki halaman, jadi jangan dihapus.

## Akun, avatar, dan target
Setelah mendaftar atau masuk pertama kali, peserta diminta memilih target lewat halaman `#target`. Halaman ini hanya muncul sekali dan boleh dilewati.
Target bisa diganti kapan saja di Akun saya, di sana peserta juga memilih avatar dan mengisi data diri. Semua isian profil boleh kosong.
Data diri terlihat di Kelola > Peserta, di bawah nama peserta.

Kotak jabatan di halaman target, Akun saya, dan analisis dipakai dengan mengetik. Potongan kata dicocokkan di mana saja: nama jabatan,
instansi, singkatan, atau jurusan. Bila salah ketik, jabatan yang ejaannya paling dekat ditampilkan. Kodenya di `public/js/profil.js`.
Avatar ada di `public/assets/av`, daftar namanya di `AVATAR` dalam file yang sama. Isinya 16 tokoh profesional: auditor, dokter, dosen, jaksa, guru, perawat, dan lainnya. Peserta yang dulu memakai avatar hewan akan melihat inisial namanya sampai memilih yang baru.

## Gambar supaya cepat tampil
Gambar disimpan sebagai webp berukuran kecil. Setelah halaman pertama selesai dimuat, gambar halaman lain diunduh diam-diam oleh
`siapkanG` di `public/js/gerak.js`. Kalau menambah gambar baru, pakai lebar paling besar 640 piksel dan masukkan namanya ke daftar di sana.

## Mode live
Buka `/live` di iPad sebagai admin, atau tekan Mulai live di halaman Kelola. Semuanya satu halaman: skor dan posisi di atas, hasilnya langsung di bawah. Ketuk kotak TWK, lalu ketik ketiga skor di papan angka. Ketuk nama posisi untuk menggantinya: ketik jabatan, lalu pilih lokasinya, atau langsung ketik misalnya `statistisi jawa barat`. Isi halaman selalu dikecilkan sampai pas satu layar. Bila layarnya sangat pendek, kartu yang kurang penting disembunyikan. Skor baru mengosongkan angka untuk orang berikutnya. Ruang komentar menyisakan tempat di bawah untuk komentar TikTok. Susunannya mengikuti iPad berdiri, iPad mendatar, dan layar HP. Hitungannya memakai jalur umum dan sama dengan halaman analisis.

## Yang bisa diatur dari halaman Kelola
| Bagian | Isinya |
| --- | --- |
| Halaman depan | tampilkan, sembunyikan, dan urutkan sepuluh bagian |
| Semua tulisan | buka halaman mana pun, ketuk tulisannya, lalu ganti |
| Menu peserta | nama, urutan, gambar, tujuan, tulisan tombol, label kecil, menu baru, sembunyikan |
| Sorotan peserta | kartu pengumuman di beranda peserta, dengan gambar, tombol, warna, dan tanggal tampil |
| Logo instansi | ganti logo instansi, satu per satu atau sekaligus |
| Artikel, Materi, Halaman | tulis, sunting, gambar, draf, sembunyikan |
| Paket tryout | nama, waktu, urutan, tampil atau sembunyi, sunting setiap soal, paket baru, tempel banyak soal dari ChatGPT atau Excel |
| Soal latihan | tempel dari ChatGPT, atau tambah satu per satu dengan gambar dan pembahasan. TWK, TIU, TKP, dan SKB |
| Jadwal, Tanya jawab | ubah semua baris |
| Data pelamar | jumlah pelamar dan formasi per instansi, target langsung dihitung ulang |
| Peserta | pembeli manual, buka atau cabut analisis, kata sandi sementara, nonaktifkan, jadikan admin |
| Permintaan kata sandi | siapa yang lupa kata sandi, kapan, dan sudah diganti atau belum |
| Pemasukan | hari ini, 7 hari, bulan ini, grafik 14 hari, pembayaran hari ini, cocokkan dan cek sambungan Midtrans, tautan buat akun |
| Kata sandiku | ganti kata sandi pengelola |
| Pengaturan | harga, masa aktif, judul depan, pengumuman, kabar paket tryout baru, kontak |

## Pemasukan dan Midtrans
- Angkanya berasal dari pesanan yang statusnya lunas di Midtrans, belum dipotong biaya Midtrans. Harinya memakai jam WIB dan jam bayar dari Midtrans.
- Akses yang kamu berikan manual tidak dihitung. Pembayaran yang dikembalikan otomatis dikurangi.
- Isi *Payment Notification URL* di Midtrans supaya pembayaran langsung tercatat. Alamatnya bisa disalin dari Kelola > Pemasukan > Cek sambungan.
- Kalau ada yang sudah bayar tetapi masih tertulis menunggu, tekan **Cocokkan**. Situs menanyakan semua pesanan delapan hari terakhir ke Midtrans.

## Kata sandi pengelola
Masuk pertama kali memakai `ADMIN_SANDI`. Setelah kamu menggantinya di Kelola > Kata sandiku, yang berlaku adalah kata sandi baru itu.
Lupa kata sandinya? Ganti nilai `ADMIN_SANDI` di Netlify, pasang ulang situsnya, lalu masuk dengan nilai yang baru.

## Halaman fitur
Kepala halaman, baris angka, dan grafik (busur skor, radar, kalender, lonceng, tren) dibuat oleh `public/js/grafik.js`, gayanya di `public/css/fitur.css`. Gambar adegannya `assets/o-*.webp`. Pakai fungsi yang sama kalau menambah halaman baru supaya tampilannya seragam.

## Artikel
Ada 26 artikel bawaan dalam enam kategori di `public/js/artikel.js`. Artikel baru ditulis dari Kelola > Artikel. Daftar isi di samping bacaan dibuat otomatis dari judul bagiannya.

## Dua mode analisis
- **Masukkan skor**: peserta mengisi TWK, TIU, dan TKP. Skor akhir, peluang, dan jaraknya ke target tampil paling atas.
- **Prediksi skor lolos**: cukup pilih jabatan. Yang tampil target aman, batas minimal, pembagian per subtes, dan skor untuk peluang 25, 50, 75, dan 90 persen.
- Keduanya ada di halaman analisis dan di mode live.

## Perkiraan pelamar tiap posisi
BKN hanya merilis total pelamar per instansi. Total itu dibagi ke setiap jabatan memakai kuota, jenjang pendidikan, dan banyaknya jurusan yang diterima. Hitungannya ada di `estP` pada `public/js/formasi.js`. Anggap sebagai perkiraan kasar, bukan data resmi. Angkanya ikut berubah saat jumlah pelamar diganti di Kelola > Data pelamar.

Perkiraan jabatan lalu dibagi ke setiap lokasi: dulu ke provinsi menurut jumlah penduduk dan kursinya, lalu ke unit menurut akar kuotanya (`estF` di `public/js/dibuka.js`). Jumlah semua lokasi selalu sama dengan perkiraan jabatannya. Batas dan target skor tetap dihitung per jabatan, karena belum ada data skor per lokasi.

## Formasi per lokasi
Menu Formasi punya tiga tampilan: per lokasi, per jabatan, dan per instansi. Tampilan per lokasi memuat semua formasi yang dibuka di SSCASN per Desember 2026 (28.683 baris, 142.954 kursi): unit, kota atau kabupaten, kuota setiap jenis, usia, penghasilan, jurusan, tugas, dan dokumen.

- `public/data/formasi.js` berisi lokasi dan kuota. `public/data/f/<instansi>.js` berisi rinciannya. Keduanya baru diunduh saat dibutuhkan.
- Peserta bisa memilih lokasi saat menentukan target, di Akun saya, dan di analisis. Kuota, perkiraan pelamar, dan jumlah kursi SKB mengikuti lokasi itu.
- Nama kota dan provinsi di sebelah nama unit ditambahkan dari nama unitnya. Lokasi lengkap yang tertulis di SSCASN tetap ditampilkan di halaman rincian.
- Beberapa instansi belum menyebut kota di SSCASN: Kemenimipas dan MA memakai kode, BPKP, Kementerian HAM, Kemlu, BSSN, Kemenkeu, dan kantor wilayah Kemenkum hanya menulis unit besarnya.

## Materi
- Ada 91 materi: TWK 32, TIU 21, TKP 19, dan SKB 19, dikelompokkan per topik.
- Daftarnya di `public/js/materi.js`, isinya di `public/js/pelajaran.js`. Cara menulisnya dijelaskan di atas bagian isi.
- Semua materi bisa diganti atau ditambah dari Kelola > Materi. Contoh soal bawaan tetap tampil di akhir bacaan.

## Paket tryout
- Semua pengaturan ada di Kelola > Paket tryout. Paket baru bisa dimulai dari kosong atau salinan paket lain.
- Paket hanya bisa tampil bila isinya TWK 30, TIU 35, dan TKP 45 soal, supaya skornya sebanding dengan SKD asli. Bila satu soal dihapus, paketnya otomatis disembunyikan sampai lengkap lagi.
- Kabar "Paket tryout ditambah secara berkala" diatur di Kelola > Pengaturan. Kosongkan bila tidak ingin tampil.
- Untuk menambah banyak soal, buka Tempel dari ChatGPT, salin perintahnya, lalu tempel jawabannya. Semua soal ditampilkan dulu sebelum disimpan. Tetap periksa kebenarannya, karena AI bisa salah.
- Dari Excel, pakai tujuh kolom: topik, soal, lalu lima pilihan dari yang terbaik.
- Kunci jawaban tidak pernah dikirim ke peramban peserta. Nilai dihitung server, satu kali untuk setiap pengerjaan.
- Bawaannya sepuluh paket, 1.100 soal. Paket baru dari pembaruan berkas otomatis muncul di urutan terakhir, walaupun kamu pernah menyusun ulang daftarnya.
- Isi bawaan ada di `netlify/lib/tryout`. Perubahan dari halaman Kelola disimpan terpisah, jadi isi bawaan bisa dikembalikan.
- Soal latihan yang memakai pembahasan ada di `public/js/soal.js`, `soal2.js`, `soal3.js`, dan `soal4.js`: 337 soal tetap, ditambah soal hitungan dan gambar yang angkanya selalu baru.

## Cara target dihitung
Ada di `netlify/lib/model.mjs`, lengkap dengan penjelasan di bagian atas file.

1. Skor peserta SKD 2024 mendekati sebaran normal dengan nilai tengah 323 dan simpangan 48. Angka ini dicocokkan dengan 11 instansi dan 2 jabatan. Saat diuji pada data yang disembunyikan, rata-rata melesetnya 13 poin.
2. Skor terakhir yang lolos pada 2024 diubah menjadi porsi peserta yang lolos.
3. Porsi itu dibagi kenaikan persaingan, yaitu pelamar per formasi 2026 dibanding 2024. Pelamar 2026 dikali 1,08 (perkiraan tambahan sampai tutup) dan 0,766 (porsi lolos administrasi 2024).
4. **Batas** adalah skor untuk masuk tiga besar per kursi. **Target** adalah skor dengan peluang minimal 85%, atau setara peringkat pertama per kursi, diambil yang lebih tinggi.

Angka tambahan 8% adalah anggapan. Setelah pendaftaran ditutup pada 27 Desember 2026, masukkan jumlah pelamar terakhir dan ganti tambahan itu dengan 0 di Kelola > Data pelamar.

## Keamanan
- Kata sandi disimpan dengan PBKDF2 600.000 putaran. Sesi memakai cookie HttpOnly selama 30 hari.
- Harga dan status bayar selalu diperiksa di server. Data target hanya dikirim ke akun yang sudah membayar.
- Percobaan masuk dibatasi 8 kali per 15 menit dari satu jaringan.
- Halaman Lupa kata sandi selalu memberi jawaban yang sama, jadi tidak membocorkan email mana yang terdaftar. Kirim kata sandi sementara hanya ke email yang terdaftar.

## File penting
| Yang diubah | File |
| --- | --- |
| Server: akun, bayar, isi | `netlify/lib/api.mjs`, `netlify/functions/api.mjs` |
| Pemeriksaan isi dari admin | `netlify/lib/bersih.mjs` |
| Hasil 2024 dan perhitungan target | `netlify/lib/data2024.mjs`, `netlify/lib/model.mjs` |
| Instansi dan jabatan 2026 | `public/js/data.js`, `public/js/posisi.js` |
| Akun dan pembayaran di peramban | `public/js/akun.js` |
| Halaman analisis | `public/js/analisis.js`, bagian analisis di `public/css/fitur.css` |
| Kepala halaman dan grafik | `public/js/grafik.js`, `public/css/fitur.css` |
| Artikel | `public/js/artikel.js` |
| Mode live | `public/js/live.js`, `public/css/live.css` |
| Formasi per lokasi | `public/js/dibuka.js`, `public/data/` |
| Halaman program | `public/js/program.js`, `public/css/program.css`, gambarnya `assets/l-*.webp` |
| Materi | `public/js/materi.js`, `public/js/pelajaran.js`, `public/css/pelajaran.css` |
| Logo instansi bawaan | `public/assets/logo` |
| Tulisan yang diganti admin | `public/js/tulisan.js`, `public/js/sunting.js` |
| Halaman kelola | `public/js/admin.js`, `public/css/admin.css` |
| Tryout | `netlify/lib/tryout.mjs`, folder `netlify/lib/tryout`, bagian tryout di `public/js/app.js` dan `analisis.js` |
| Landing page | bagian `v-beranda` di `public/index.html`, `public/js/gerak.js`, `public/css/situs.css` |
| Animasi tangga di depan | `public/js/pembuka.js`, gambarnya `assets/tangga-*.webp` dan `assets/gading-lompat.webp` |
| Peta perjalanan | bagian 5 di `public/js/gerak.js`, gambarnya `assets/peta-*.webp` dan `assets/gading-jalan-pc.webp` dan `-hp.webp` |
| Kartu peserta | `public/js/kartuku.js` |
| Huruf | `public/font`, Plus Jakarta Sans berlisensi OFL |
| Menu bawaan | `public/js/menu.js` |
| Gading 3D | `public/js/3d/gading.js`, memakai three.js berlisensi MIT |
