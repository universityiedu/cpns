/* ============================================================
   RINCIAN FORMASI 2026: tugas, jurusan, gaji, dan catatan instansi.
   Sumber jurusan dan gaji: rekap SSCASN, 23–25 Desember 2026.
   Rekap hanya menampilkan contoh jurusan. "+94" berarti ada 94 prodi lain.
   Kunci: kode jabatan di posisi.js
   ============================================================ */
const JURUSAN_MENTAH={
kemenhut:`Polisi Kehutanan AP~Biologi, Perikanan, Pertanian, Peternakan+49
Polisi Kehutanan PM~SMA sederajat, SMK Kehutanan
Polisi Kehutanan TR~Kehutanan, Pengolahan Hasil Hutan, Penyuluhan Kehutanan, Ekowisata+9
Manggala Agni PM~SMA sederajat, SMK Kehutanan
Manggala Agni TR~Manajemen Sumber Daya Hutan, Kehutanan, Teknik Pertanian, Pertanian+14
Pelatih dan Perawat Satwa Liar~SMA sederajat, SMK Peternakan, SMK Pertanian, SMK Perikanan, SMK Kehutanan
Pengendali Ekosistem Hutan AP~Geografi, Pertanian, Peternakan, Kehutanan+52
Pengendali Ekosistem Hutan PM~SMK Perkebunan, SMK Pertanian, SMK Perikanan, SMK Kehutanan
Penyuluh Kehutanan PM~SMK Perkebunan, SMK Pertanian, SMK Perikanan, SMK Kehutanan
Penyuluh Kehutanan AP~Geografi, Pertanian, Peternakan, Kehutanan+64
Penyuluh Kehutanan TR~Ilmu Kehutanan, Penyuluhan Pertanian, Teknologi Kelautan, Kehutanan+37
Analis SDM Aparatur AP~Kebijakan Pemerintahan, Sistem dan Teknologi Informasi, Sistem Informasi, Ilmu Informatika+12
Pengendali Ekosistem Hutan TR~Kartografi, Ilmu Kehutanan, Penyuluhan Pertanian, Kehutanan+21
Arsiparis AP~Administrasi Negara, Animasi, Pengelolaan Arsip dan Rekaman Informasi, Manajemen Rekod dan Arsip+346
Perencana AP~Agronomi dan Hortikultura, Pengelolaan Sumber Daya Perairan, Kebijakan Publik, Sistem dan Teknologi Informasi+73
Juru Mudi Kapal Kelas III~SMA sederajat, SMK Pelayaran
Pranata SDM Aparatur TR~Teknologi Komputer, Kesekretariatan, Manajemen, Administrasi Perkantoran+11
Arsiparis TR~Ilmu Informasi Perpustakaan dan Kearsipan, Teknisi Perpustakaan, Bahasa Jerman, Penyuluhan Pertanian+73
Pranata Hubungan Masyarakat AP~Desain Grafis, Hubungan Masyarakat, Desain Komunikasi Visual, Manajemen Produksi Siaran+97
Auditor TR~Teknik Sipil, Teknologi Sipil, Administrasi Pajak, Akuntansi+15
Analis Kebijakan AP~Agronomi dan Hortikultura, Pengelolaan Sumber Daya Perairan, Kebijakan Publik, Sistem dan Teknologi Informasi+73
Pranata Komputer TR~Rekayasa Perangkat Lunak Aplikasi, Teknologi Informasi, Sistem Informasi, Perancangan Permainan+4
Auditor AP~Manajemen, Administrasi Publik, Manajemen Keuangan Sektor Publik, Akuntansi+23
Pranata Komputer AP~Sistem Informasi Industri Otomotif, Teknologi Permainan, Teknologi Rekayasa Multimedia, Keamanan Sistem Informasi+24
Widyaiswara AP~Ekonomi, Perencanaan Wilayah, Pertanian, Peternakan+8
Analis Pengelolaan Keuangan APBN AP~Akuntansi, Ekonomi, Manajemen`,
kemenkes:`Perawat AP~Ners, Ners Spesialis Keperawatan Onkologi, Ners Spesialis Keperawatan Anak, Ners Spesialis Keperawatan Jiwa+3
Dokter Pendidik Klinis AP~Spesialis Bedah Saraf, Spesialis Obstetri dan Ginekologi, Spesialis Mikrobiologi Klinik, Spesialis Bedah+12
Asisten Penata Anestesi TR~Keperawatan Anestesi, Kepenataan Anestesi, Keperawatan dengan konsentrasi atau sertifikat anestesi
Penata Anestesi AP~Keperawatan Anestesi Reanimasi, Keperawatan Anestesiologi, Keperawatan dengan sertifikat anestesi sebelum 1 Juni 2021
Dokter Pendidik Klinis Ahli Muda~Subspesialis Kedokteran Nuklir Pediatrik, Neonatologi, Urologi Onkologi
Bidan AP~Profesi Bidan, D-IV Bidan Pendidik atau Kebidanan lulusan sampai 2021
Dokter Pendidik Klinis Spesialis Urologi~Dokter Spesialis Urologi`,
kemenimipas:`Pengaman Pemasyarakatan PM~SMA sederajat
Pembina Keamanan Pemasyarakatan AP~Psikologi, Sosiologi, Ilmu Politik, Kriminologi+9
Pemeriksa Keimigrasian PM~SMA sederajat
Pranata SDM Aparatur TR~Administrasi Pemerintahan, Ilmu Kepegawaian, Kesekretariatan, Manajemen+10
Pranata Keuangan APBN TR~Akuntansi, Manajemen Perpajakan
Arsiparis TR~Kearsipan, Ilmu Kearsipan
Pembimbing Kemasyarakatan AP~Hukum, Psikologi, Sosiologi
Analis Keimigrasian AP~Sistem Informasi, Teknik Informatika, Akuntansi, Teknik Komputer+6
Pranata Hubungan Masyarakat TR~Periklanan, Komunikasi Massa, Desain, Jurnalistik+4
Asisten Statistisi TR~Statistika, Matematika
Pengolah Data dan Informasi~Ilmu Ekonomi, Akuntansi, Manajemen, Administrasi Publik+3
Asisten Pembimbing Kemasyarakatan TR~Sosiologi, Hukum
Penyuluh Hukum AP~Ilmu Hukum
Penelaah Teknis Kebijakan~Teknik Informatika, Akuntansi, Ilmu Ekonomi, Manajemen+2
Pengadministrasi Perkantoran~SMA sederajat
Analis SDM Aparatur AP~Manajemen, Kebijakan Publik, Ilmu Pemerintahan, Ilmu Administrasi Publik+10
Pranata Komputer TR~Teknologi Informasi
Administrator Kesehatan AP~Teknologi Radiologi Pencitraan, Profesi Dokter Gigi, Ners, Fisioterapis+68
Dokumentalis Hukum~Hukum
Pranata Komputer AP~Teknologi Informasi
Auditor AP~Manajemen, Akuntansi, Administrasi Bisnis+3
Analis Hukum AP~Ilmu Hukum
Analis Kebijakan AP~Kebijakan Publik, Administrasi Negara, Ilmu Politik, Hubungan Internasional+2
Analis Kerja Sama AP~Administrasi Publik, Kebijakan Publik, Administrasi Negara, Ilmu Politik+4
Asesor SDM Aparatur AP~Kebijakan Publik, Manajemen, Ilmu Administrasi Publik, Ilmu Administrasi Negara, Psikologi
Pranata Hubungan Masyarakat AP~Ilmu Komunikasi, Desain, Desain dan Media
Statistisi AP~Statistika, Matematika
Analis Pengelolaan Keuangan APBN AP~Manajemen, Akuntansi, Ilmu Ekonomi
Arsiparis AP~Ilmu Kearsipan, Ilmu Sosial
Manggala Informatika AP~Teknik Informatika, Teknik Elektro
Widyaiswara AP~Politik dan Pemerintahan, Ilmu Pemerintahan, Ilmu Hukum, Ilmu Politik, Kebijakan Publik
Analis Pengembangan Kompetensi ASN AP~Manajemen, Ilmu Sosial, Psikologi, Ilmu Hukum
Auditor TR~Akuntansi, Manajemen, Administrasi Bisnis
Pengelola Pengadaan Barang/Jasa AP~Teknik Informatika, Ilmu Ekonomi, Ilmu Sosial, Teknik Sipil, Ilmu Hukum`,
kemdiktisaintek:`Dosen Asisten Ahli~Pendidikan Bahasa Mandarin, Linguistik, Bahasa Mandarin dan Kebudayaan Tiongkok+1058
Dosen Lektor~Ilmu Kedokteran, Ilmu Biomedik, Ilmu Kesehatan, Ilmu Kedokteran Gigi+604
Pranata Laboratorium Pendidikan AP~Kehutanan, Pertanian, Budidaya Perairan, Kimia+262
Pranata Laboratorium Pendidikan TR~Teknik Elektro Medik, Teknologi Laboratorium Medis, Analisis Kimia, Teknik Listrik+162
Penelaah Teknis Kebijakan~Ilmu Komunikasi, Hubungan Masyarakat, Penyiaran, Pengelolaan Arsip dan Rekaman Informasi+146
Pengolah Data dan Informasi~Pendidikan Akuntansi, Manajemen Administrasi Akuntansi, Manajemen Aset, Teknik Manajemen Informatika+48
Pranata SDM Aparatur TR~Kesekretariatan, Manajemen, Manajemen Informatika, Teknik Komputer+24
Pustakawan AP~Ilmu Perpustakaan, Ilmu Perpustakaan dan Informasi, Perpustakaan, Perpustakaan Digital+7
Asisten Perpustakaan TR~Perpustakaan, Ilmu Informasi Perpustakaan dan Kearsipan, Ilmu Informasi dan Perpustakaan, Ilmu Perpustakaan+4
Arsiparis TR~Akuntansi, Administrasi Perkantoran, Administrasi Bisnis, Kearsipan+74
Penata Laksana Barang TR~Manajemen Aset, Ekonomi, Akuntansi, Manajemen Keuangan+58
Pranata Komputer TR~Teknik Informatika, Teknologi Informasi, Teknik Komputer, Rekayasa Perangkat Lunak Aplikasi+16
Analis Pengelolaan Keuangan APBN AP~Akuntansi, Ekonomi, Manajemen, Keuangan+33
Analis Kerja Sama AP~Teknik Informatika, Akuntansi, Peternakan, Hukum+47
Arsiparis AP~Sistem Informasi, Ilmu Komputer, Ilmu Perpustakaan, Teknologi Informasi+63
Analis SDM Aparatur AP~Administrasi Negara, Manajemen, Teknologi Informasi, Kebijakan Pemerintahan+25
Pranata Keuangan APBN TR~Akuntansi, Manajemen, Manajemen Aset, Perbankan dan Keuangan+16
Pranata Komputer AP~Sistem Informasi, Teknik Informatika, Ilmu Komputer, Informatika+25
Administrator Kesehatan AP~Kesehatan Lingkungan, Kesehatan Gigi, Manajemen Informasi Kesehatan, Promosi Kesehatan+12
Penata Kelola Sistem dan Teknologi Informasi~Teknik Informasi, Teknik Informatika, Teknik Komputer+14
Perencana AP~Akuntansi, Manajemen+50
Auditor AP~Sistem Informasi, Akuntansi, Manajemen, Teknik Sipil, Hukum
Analis Hukum AP~Ilmu Hukum, Hukum, Hukum Perdata+8
Analis Kebijakan AP~Administrasi Negara, Komunikasi, Politik, Ekonomi+20
Pranata Hubungan Masyarakat AP~Film dan Televisi, Desain Komunikasi Visual
Perancang Peraturan Perundang-undangan AP~Hukum, Ilmu Hukum
Pengelola Keprotokolan~Hubungan Masyarakat, Administrasi Perkantoran, Manajemen, Bahasa Inggris+18
Statistisi AP~Statistik, Statistika, Statistika Terapan, Sains Data Terapan+2
Penata Keprotokolan~Administrasi Negara, Manajemen, Ilmu Komunikasi, Bahasa dan Sastra Inggris, Administrasi Publik
Asisten Statistisi TR~Statistika Terapan, Statistika Bisnis`,
bps:`Statistisi AP~Manajemen, Teknik Industri, Teknik Lingkungan, Ilmu Komunikasi+22
Pranata Komputer AP~Ilmu Komputer, Teknik Komputer, Statistika, Teknik Geodesi+36`,
ma:`Analis Perkara Peradilan~Hukum Ekonomi Syariah, Syariah Perbandingan Mazhab, Hukum Keluarga (Ahwal Syakhsiyyah), Perbandingan Mazhab+23
Pengadministrasi Perkantoran~SMA sederajat
Penata Kelola Sistem dan Teknologi Informasi~Sistem Informasi, Teknik Informatika, Komputer, Ilmu Komputer+2
Penelaah Teknis Kebijakan~Akuntansi, Ekonomi, Manajemen, Teknik Sipil+28
Pengolah Data dan Informasi~Manajemen, Manajemen Informasi dan Dokumen, Komputer, Kearsipan+3
Penata Keprotokolan~Ilmu Administrasi Publik, Ilmu Administrasi Negara, Ilmu Komunikasi, Hubungan Internasional, Ilmu Pemerintahan
Pengelola Penanganan Perkara~Manajemen, Manajemen Informasi dan Dokumen, Komputer, Kearsipan+3
Pengelola Pengadaan Barang/Jasa AP~Akuntansi, Ekonomi, Hukum
Konselor SDM~Manajemen SDM, Psikologi
Asesor SDM Aparatur AP~Psikologi
Pranata Hubungan Masyarakat AP~Desain Grafis`,
kemendikdasmen:`Pengolah Data dan Informasi~Broadcasting, Desain Komunikasi Visual, Desain Grafis, Teknik Informatika+94
Penelaah Teknis Kebijakan~Akuntansi, Statistika, Bahasa dan Sastra Indonesia dan Daerah, Pendidikan Bahasa dan Sastra Indonesia dan Daerah+265
Operator Laboratorium~Analisis Kesehatan, Farmasi, Laboratorium Sains, Fisika+35
Arsiparis TR~Ilmu Informasi Perpustakaan dan Kearsipan, Administrasi Perkantoran, Kearsipan, Perpustakaan Informasi dan Kearsipan+25
Pranata Hubungan Masyarakat TR~Komunikasi Humas, Manajemen Informasi dan Dokumentasi, Bahasa Inggris, Administrasi Perkantoran+36
Pranata SDM Aparatur TR~Manajemen Sumber Daya Manusia, Administrasi Perkantoran, Teknik Informatika, Administrasi Pemerintahan+32
Widyaiswara AP~Bimbingan Konseling, Pendidikan Bimbingan Konseling, Magister IPS, Pendidikan IPS+83
Perevitalisasi Bahasa dan Sastra~Bahasa dan Sastra Indonesia, Bahasa Indonesia, Pendidikan Bahasa dan Sastra Daerah, Bahasa Daerah+19
Perencana AP~Statistika, Manajemen Pendidikan, Akuntansi+77
Penata Laksana Barang TR~Manajemen, Manajemen Logistik, Akuntansi, Administrasi Perkantoran+23
Auditor AP~Akuntansi, Sistem Informasi, Ekonomi Manajemen, Teknik Sipil+2
Asisten Perpustakaan TR~Perpustakaan, Ilmu Perpustakaan, Ilmu Perpustakaan dan Informasi, Teknisi Perpustakaan+12
Penata Kelola Sistem dan Teknologi Informasi~Sistem Informasi, Teknik Informatika+25
Pengembang Teknologi Pembelajaran AP~Teknik Informatika Multimedia, Sistem dan Teknologi Informasi, Desain Komunikasi Visual, Teknik Informatika Telekomunikasi+40
Penyuluh Bahasa~Pendidikan Bahasa dan Sastra Inggris, Pendidikan Bahasa dan Sastra Indonesia, Bahasa dan Sastra Indonesia, Sastra Indonesia+20
Pranata Hubungan Masyarakat AP~Ekonomi, Manajemen, Hukum, Ilmu Komunikasi+31
Pustakawan AP~Perpustakaan, Ilmu Perpustakaan, Perpustakaan dan Informasi, Ilmu Informasi Perpustakaan+7
Pranata Laboratorium Pendidikan TR~Informatika, Multimedia, Seni, Budidaya Perikanan+27
Analis SDM Aparatur AP~Administrasi Negara, Teknik Informatika, Hukum, Administrasi Perkantoran+26
Pengelola Keprotokolan~Ekonomi Manajemen, Hubungan Masyarakat, Administrasi Publik, Kesekretariatan+11
Arsiparis AP~Kearsipan, Manajemen Kearsipan+29
Pranata Laboratorium Pendidikan AP~Pendidikan Fisika, Kimia, Teknik Kimia, Fisika+35
Pranata Keuangan APBN TR~Perpajakan, Akuntansi, Keuangan dan Perpajakan, Ekonomi+11
Analis Pengelolaan Keuangan APBN AP~Manajemen, Akuntansi, Administrasi Negara+33
Pengembang Penilaian Pendidikan AP~Ekonomi, Bahasa Indonesia, Bahasa Inggris+5
Analis Kebijakan AP~Ilmu Pendidikan, Hukum, Ilmu Politik, Ilmu Hukum+27
Pengembang Kurikulum AP~Bimbingan Konseling, Pendidikan Bimbingan Konseling, Desain Grafis, Media Komunikasi+9
Penerjemah Bahasa Mandarin AP~Bahasa dan Sastra Mandarin, Pendidikan Bahasa dan Sastra Mandarin, Bahasa Mandarin+3
Penerjemah Bahasa Inggris AP~Pendidikan Bahasa Inggris, Sastra Inggris, Bahasa Inggris, Bahasa dan Sastra Inggris
Pengembang Buku Elektronik~Teknologi Informasi, Sistem Informasi, Teknik Informatika+2
Perancang Peraturan Perundang-undangan AP~Hukum
Analis Hukum AP~Ilmu Hukum, Ilmu Hukum dan Pemerintahan, Ilmu Sosial dan Politik, Ilmu Pemerintahan
Analis Kerja Sama AP~Ilmu Komunikasi, Hukum, Hubungan Internasional
Editor Buku~Pendidikan Guru PAUD, Pendidikan Matematika, Sastra Inggris
Penerjemah Bahasa Jepang AP~Bahasa dan Sastra Jepang, Sastra Jepang, Pendidikan Bahasa Jepang, Bahasa Jepang
Pranata Komputer TR~Teknologi Informasi, Teknik Informatika, Teknik Komputer, Sistem Informasi, Manajemen Informatika
Penata Kelola Layanan Kesehatan~Kesehatan Masyarakat, Administrasi Kesehatan Masyarakat, Manajemen
Pengelola Layanan Kesehatan~Kesehatan Masyarakat, Administrasi Rumah Sakit
Dokumentalis Hukum~Administrasi Pemerintahan, Administrasi Perkantoran, Administrasi Publik, Hukum
Ilustrator Buku~Seni Rupa, Desain Komunikasi Visual, Pendidikan Seni Rupa
Penerjemah Bahasa Arab AP~Pendidikan Bahasa Arab, Bahasa Arab, Sastra Arab
Penerjemah Bahasa Belanda AP~Sastra Belanda
Penerjemah Bahasa Korea AP~Sastra Korea
Pranata Komputer AP~Teknik Informatika, Teknik Komputer
Statistisi AP~Matematika, Teknik Informatika, Statistika
Widyabasa AP~Bahasa dan Sastra Indonesia`,
kementan:`Penyuluh Pertanian AP~Penyuluhan Pertanian Berkelanjutan, Penyuluhan Perkebunan Presisi, Penyuluhan Peternakan dan Kesejahteraan Hewan, Proteksi Tanaman+9
Pengolah Data dan Informasi~Penyuluhan Pertanian, Teknologi Mekanisasi Pertanian, Sekretaris, Akuntansi+94
Penelaah Teknis Kebijakan~Agronomi, Agronomi dan Hortikultura, Agroteknologi, Sosial Ekonomi Pertanian+132
Pengadministrasi Perkantoran~SMA sederajat, SMA IPA, SMA IPS, SMK Peternakan+5
Analis Prasarana dan Sarana Pertanian AP~Ilmu Tanah, Teknik Pertanian, Teknik Sipil, Teknik Pengairan+41
Arsiparis TR~Penyuluhan Pertanian, Administrasi Perkantoran, Kearsipan, Budi Daya Tanaman Hortikultura+28
Pranata Komputer AP~Sistem Informasi, Rekayasa Perangkat Lunak, Teknik Informatika, Ilmu Komputer+18
Dosen Asisten Ahli~Penyuluhan Pertanian, Teknologi Informatika, Teknologi Hasil Perkebunan, Ilmu Perkebunan+36
Pengelola Sumber Daya Air AP~Teknik Fisika, Teknik Industri, Teknik Lingkungan, Teknik Geologi+23
Perekayasa AP~Teknologi Pasca Panen, Pemuliaan Tanaman, Agronomi, Ilmu Tanaman+71
Pranata Keuangan APBN TR~Akuntansi, Manajemen Keuangan, Administrasi Bisnis, Administrasi Publik+5
Paramedik Veteriner PM~SMK Peternakan, SPP Peternakan
Penata Laksana Barang TR~Akuntansi, Manajemen Keuangan, Administrasi Bisnis, Sistem Informasi Akuntansi+13
Analis SDM Aparatur AP~Ilmu Administrasi Negara, Teknik Informatika, Manajemen Sumber Daya Manusia+12
Penata Laksana Sumber Daya Air TR~Teknik Sipil, Teknik Lingkungan, Teknik Pengairan, Teknologi Konstruksi Bangunan Air, Pengelolaan Sumber Daya Perairan
Pengawas Bibit Ternak TR~Peternakan, Budidaya Peternakan, Produksi Ternak
Analis Pengelolaan Keuangan APBN AP~Manajemen Keuangan Sektor Publik, Akuntansi Perpajakan, Akuntansi, Ekonomi+28
Paramedik Veteriner TR~Paramedik Veteriner, Teknisi Medis Veteriner, Kesehatan Ternak, Kesehatan Hewan+2
Penata Kelola Sistem dan Teknologi Informasi~Sistem Informasi, Teknik Informatika, Ilmu Komputer, Teknologi Informasi+15
Perencana AP~Sistem Informasi Geografis, Kebijakan Publik, Perencanaan Wilayah Kota, Ekonomi Pertanian+36
Pranata Hubungan Masyarakat TR~Desain, Hubungan Masyarakat, Multimedia, Desain Komunikasi Visual+19
Analis Kebijakan AP~Ekonomi Pertanian, Manajemen Agribisnis, Ekonomi Sumber Daya dan Lingkungan, Agribisnis+40
Pengembang Teknologi Pembelajaran AP~Ilmu Informatika, Teknologi Pendidikan, Pendidikan Teknologi Informasi, Ilmu Komunikasi+12
Pengawas Bibit Ternak AP~Produksi Ternak, Reproduksi Ternak, Peternakan, Ilmu Peternakan+7
Pengawas Mutu Hasil Pertanian AP~Hama Penyakit Tumbuhan, Ilmu Tanah, Agronomi, Teknologi Pertanian+30
Pranata SDM Aparatur TR~Administrasi Perkantoran, Manajemen Sumber Daya Manusia, Administrasi Negara, Administrasi Publik+16
Pengendali Organisme Pengganggu Tumbuhan AP~Proteksi Tanaman, Agroekoteknologi, Hama Penyakit Tumbuhan+10
Pranata Hubungan Masyarakat AP~Desain Komunikasi Visual, Ilmu Komunikasi, Hubungan Masyarakat, Desain Grafis+13
Pengawas Benih Tanaman AP~Agronomi, Budidaya Pertanian, Agronomi dan Hortikultura, Agroteknologi+18
Pengawas Mutu Pakan PM~SMK Peternakan, SPP Peternakan, SMK Agribisnis Produksi Ternak
Widyaiswara AP~Dokter Hewan, Budidaya Tanaman Perkebunan, Penyuluhan Pertanian, Pertanian Berkelanjutan+37
Arsiparis AP~Komunikasi, Ekonomi, Sastra Inggris, Pendidikan Ekonomi+26
Teknisi Penelitian dan Perekayasaan TR~Teknologi Industri Pertanian, Ilmu Pertanian, Peternakan, Teknologi Pangan+20
Asisten Perpustakaan TR~Manajemen Informasi dan Perpustakaan, Perpustakaan, Ilmu Perpustakaan, Teknik Perpustakaan+12
Pengawas Mutu Pakan TR~Peternakan
Pengawas Mutu Pakan AP~Penyuluh Peternakan, Ilmu Peternakan, Produksi Peternakan, Teknologi Pakan Ternak+3
Analis Hukum AP~Ilmu Hukum, Hukum, Hukum Tata Negara, Hukum Bisnis
Pranata Komputer TR~Komputer, Sistem Informasi, Informatika, Teknologi Informasi+4
Pengawas Alat dan Mesin Pertanian AP~Teknologi Hasil Pertanian, Mekanisasi Pertanian, Teknik Pertanian, Teknik Mesin+2
Pengelola Pengadaan Barang/Jasa AP~Ilmu Lingkungan, Akuntansi, Teknik Komputer, Teknologi Industri Pertanian+4
Auditor TR~Penginderaan Jauh dan Sistem Informasi Geografis, Teknik Geomatika, Teknik Sipil, Sistem Informasi+2
Dokumentalis Hukum~Administrasi Perkantoran, Manajemen Perkantoran, Hukum, Ilmu Hukum+4
Penata Perizinan AP~Agribisnis, Sosial Ekonomi Pertanian, Akuntansi Sektor Publik, Akuntansi+13
Pengendali Organisme Pengganggu Tumbuhan TR~Teknologi Industri Benih, Hama dan Penyakit Tanaman, Budi Daya Tanaman Pangan, Budidaya Pertanian+7
Analis Anggaran AP~Ekonomi, Hukum, Ilmu Politik, Administrasi Bisnis+3
Pengawas Benih Tanaman TR~Perbenihan, Agronomi, Budidaya Pertanian, Teknologi Pertanian+7
Pranata Laboratorium Pendidikan TR~Penyuluhan Pertanian, Teknologi Mekanisasi Pertanian, Kesehatan Hewan, Agroekoteknologi+8
Statistisi AP~Ilmu Statistik, Matematika Statistika, Sistem Informasi, Matematika+8
Analis Kerja Sama AP~Administrasi Negara, Komunikasi, Hukum, Administrasi Publik+13
Analis Pasar Hasil Pertanian AP~Agribisnis, Teknologi Hasil Pertanian, Ekonomi Pertanian, Sosial Ekonomi Pertanian+9
Auditor AP~Teknik Geodesi, Teknik Informatika, Akuntansi, Agronomi+3
Perancang Peraturan Perundang-undangan AP~Ilmu Hukum
Pengendali Organisme Pengganggu Tumbuhan PM~SMA IPA, SMK Pertanian
Penyusun Materi Hukum dan Perundang-undangan~Hukum, Hukum Tata Negara, Ilmu Hukum
GR Agribisnis Pengolahan Hasil Pertanian~Pendidikan Teknologi Agroindustri
Pengelola Keprotokolan~Manajemen, Hubungan Masyarakat, Ilmu Komunikasi, Administrasi Negara, Administrasi Publik
Pustakawan AP~Perpustakaan, Ilmu Perpustakaan, Ilmu Perpustakaan dan Informasi
Analis Pengembangan Kompetensi ASN AP~Ekonomi, Manajemen, Manajemen Pendidikan, Teknologi Pendidikan+2
GR Bimbingan Konseling~Pendidikan Bimbingan dan Konseling
Pemeriksa Perlindungan Varietas Tanaman AP~Agroteknologi, Proteksi Tanaman
Analis Pemanfaatan Ilmu Pengetahuan dan Teknologi AP~Desain Komunikasi Visual, Multimedia
Asesor SDM Aparatur AP~Psikologi
GR Agribisnis Ternak~Pendidikan Teknologi Agroindustri
GR Bahasa Inggris~Pendidikan Bahasa Inggris, Pendidikan Bahasa dan Sastra Inggris
GR Penjasorkes~Pendidikan Olahraga, Pendidikan Olahraga dan Kesehatan, Pendidikan Olahraga dan Rekreasi
Penerjemah Bahasa Inggris AP~Bahasa Inggris`,
kkp:`Penata Kelola Kelautan dan Perikanan~Sosial Ekonomi Perikanan, Biologi, Akuakultur, Antropologi+70
Penyuluh Perikanan AP~Penyuluhan Perikanan, Permesinan Perikanan, Teknologi Akuakultur, Teknologi Penangkapan Ikan+2
Analis Pengusahaan Jasa Kelautan AP~Ilmu Lingkungan, Ekonomi Sumber Daya, Ilmu Kelautan, Manajemen Sumber Daya Perairan+12
Inspektur Mutu Hasil Perikanan AP~Biologi, Mikrobiologi, Pemanfaatan Sumber Daya Perikanan, Teknologi dan Manajemen Perikanan Tangkap+31
Analis Akuakultur AP~Kimia, Biologi, Lingkungan, Perikanan Budidaya+15
Pengelola Ekosistem Laut dan Pesisir AP~Ilmu Kelautan, Manajemen Sumber Daya Perairan, Perencanaan Wilayah, Kelautan+27
Asisten Penyuluh Perikanan TR~Teknologi Kelautan, Teknik Penanganan Patologi Perikanan, Teknik Budidaya Perikanan, Teknik Pengolahan Produk Perikanan+8
Kelasi Kapal Kelas I~Perikanan Tangkap, Teknologi Penangkapan Ikan, Teknik Penangkapan Ikan
Pengelola Produksi Perikanan Tangkap AP~Permesinan Perikanan, Teknologi Penangkapan Ikan, Teknologi Pengelolaan Sumber Daya Perairan, Pemanfaatan Sumber Daya Perikanan+7
Teknisi Akuakultur TR~Teknologi dan Manajemen Perikanan Budidaya, Perikanan Budidaya, Budidaya Kelautan, Budidaya Perikanan+6
Pengelola Kesehatan Ikan AP~Farmasi, Analis Kimia, Biologi, Teknologi Akuakultur+11
Juru Minyak Kapal Kelas I~Mekanisasi Perikanan, Permesinan Kapal, Permesinan Perikanan
Pengawas Perikanan AP~Ilmu Hukum, Teknologi Hasil Perairan, Sosial Ekonomi Perikanan, Pengolahan Hasil Perikanan+27
Asisten Inspektur Mutu Hasil Perikanan TR~Perikanan, Teknik Penanganan Patologi Perikanan, Teknik Budidaya Perikanan, Teknik Pengolahan Produk Perikanan+12
Analis Pengelolaan Keuangan APBN AP~Manajemen Keuangan Negara, Keuangan, Akuntansi, Manajemen+9
Pranata SDM Aparatur TR~Kepegawaian, Administrasi Pemerintahan, Ilmu Kepegawaian, Kesekretariatan+19
Analis Pasar Hasil Perikanan AP~Teknologi Hasil Perairan, Manajemen, Ekonomi, Manajemen Sumber Daya Perairan+34
Auditor AP~Ilmu Hukum, Teknik Sipil, Manajemen, Ilmu Kelautan dan Perikanan+10
Arsiparis TR~Ilmu Informasi Perpustakaan dan Kearsipan, Teknologi Komputer, Akuntansi, Manajemen+11
Kelasi Kapal Kelas III~SMA, SMK, atau SUPM: Nautika Perikanan Laut, Penangkapan Ikan, Nautika Kapal Penangkapan Ikan
Statistisi AP~Ilmu Statistik, Statistika, Matematika+12
Kelasi Kapal Kelas II~Perikanan Tangkap, Teknologi Penangkapan Ikan, Teknik Penangkapan Ikan
Instruktur AP~Teknologi Akuakultur, Akuakultur, Mesin Perikanan, Penangkapan Ikan+15
Pembina Mutu Hasil Kelautan dan Perikanan AP~Ilmu Gizi, Perikanan, Teknologi Pengolahan Hasil Perikanan, Ilmu Pangan+19
Penata Laksana Barang TR~Manajemen Aset, Ekonomi Pembangunan, Ekonomi Manajemen, Ekonomi Akuntansi+11
Pranata Keuangan APBN TR~Ekonomi, Ekonomi Akuntansi, Akuntansi, Manajemen+9
Juru Masak Kapal Kelas II~SMA, SMK, atau SUPM Perikanan+2
Penata Perizinan AP~Akuntansi, Manajemen, Desain Komunikasi Visual, Geografi+62
Juru Minyak Kapal Kelas III~SMA, SMK, atau SUPM: Teknika Perikanan Laut, Permesinan Perikanan
Pranata Hubungan Masyarakat AP~Desain Grafis, Ilmu Komunikasi, Hubungan Internasional, Hubungan Masyarakat+41
Auditor TR~Perikanan, Akuntansi, Manajemen
Perencana AP~Perikanan, Akuntansi, Ekonomi+49
Pranata Komputer AP~Sistem Informasi, Teknik Informatika, Desain Komunikasi Visual, Sistem Komputer+27
Juru Masak Kapal Kelas III~SMA, SMK, atau SUPM Perikanan+2
Juru Minyak Kapal Kelas II~Mekanisasi Perikanan, Permesinan Kapal, Permesinan Perikanan
Perancang Peraturan Perundang-undangan AP~Hukum, Ilmu Hukum
Teknisi Kesehatan Ikan TR~Teknologi dan Manajemen Perikanan Budidaya, Teknik Penanganan Patologi Perikanan, Perikanan Budidaya, Budidaya Kelautan+7
Analis SDM Aparatur AP~Pemerintahan, Informatika, Ilmu Administrasi Negara, Kebijakan Publik+30
Juru Mudi Kapal Kelas II~Teknologi Penangkapan Ikan
Arsiparis AP~Kearsipan, Administrasi Perkantoran, Sistem Informasi, Akuntansi+9
Juru Mudi Kapal Kelas III~Teknologi Penangkapan Ikan
Analis Kerja Sama AP~Kelautan, Hukum, Hukum Laut Internasional, Hubungan Internasional+14
Asisten Pembina Mutu Hasil Kelautan dan Perikanan TR~Perikanan, Ilmu Kelautan dan Perikanan, Teknologi Hasil Perikanan, Biologi+3
Asisten Pengawas Perikanan PM~SMA, SMK, atau SUPM: Budidaya Perikanan, Pengolahan Hasil Perikanan, Nautika+3
Asisten Pengawas Perikanan TR~Perikanan, Mesin dan Peralatan Perikanan, Teknologi Penangkapan Ikan, Teknologi Budidaya Perikanan+3
Pengelola Pengadaan Barang/Jasa AP~Akuakultur, Akuntansi, Teknik Sipil+2
Pranata Komputer TR~Rekayasa Perangkat Lunak, Teknik Informatika, Sistem Informasi, Manajemen Informatika+6
Analis Hukum AP~Ilmu Hukum, Hukum
Widyaiswara AP~Hubungan Internasional, Oseanografi, Pemanfaatan Sumber Daya Perikanan, Manajemen Sumber Daya Perairan+13
Analis Anggaran AP~Keuangan, Ekonomi, Akuntansi, Ekonomi Pembangunan+6
Analis Pengembangan Kompetensi ASN AP~Kelautan, Manajemen, Perikanan, Manajemen Pendidikan+6
Analis Data Ilmiah AP~Teknik Mesin dan Biosistem, Ilmu Kelautan
Analis Kebijakan AP~Kebijakan Publik, Administrasi Negara, Administrasi Publik, Ilmu Pemerintahan+14
Analis Pasar Hasil Perikanan TR~Perikanan, Perikanan Tangkap, Ilmu Kelautan dan Perikanan, Ekonomi+9
Masinis III Kapal Kelas II~Mesin Perikanan, Permesinan Perikanan, Teknologi Mesin Perikanan
Penerjemah Bahasa Inggris AP~Sastra Inggris
Pustakawan AP~Ilmu Perpustakaan, Ilmu Perpustakaan dan Informasi
Asesor SDM Aparatur AP~Psikologi
Kelasi Kapal Kelas IV~SMA, SMK, atau SUPM: Nautika Perikanan Laut, Penangkapan Ikan, Nautika Kapal Penangkapan Ikan`,
bpkp:`Auditor AP~Ilmu Ekonomi, Ekonomi dan Studi Pembangunan, Ilmu Akuntansi, Ekonomi+112
Penelaah Teknis Kebijakan~Ilmu Hukum, Hukum, Hukum Tata Negara, Hukum Ketatanegaraan dan Pemerintahan+69
Pengolah Data dan Informasi~Ilmu Administrasi Perpajakan, Manajemen Administrasi Akuntansi, Manajemen Administrasi Keuangan, Administrasi Keuangan Negara+31
Pranata Hubungan Masyarakat AP~Ilmu Komunikasi, Hubungan Masyarakat, Komunikasi Informasi Publik, Desain Komunikasi Visual+21
Penata Keprotokolan~Ilmu Pemerintahan, Ilmu Komunikasi, Hubungan Masyarakat, Komunikasi Informasi Publik+16
Konselor SDM~Psikologi, Ilmu Psikologi, Pendidikan Bimbingan Konseling, Bimbingan dan Konseling+6
Arsiparis AP~Pengelolaan Arsip dan Rekaman Informasi, Manajemen Rekod dan Arsip, Kearsipan, Perpustakaan Digital+10
Statistisi AP~Ilmu Statistik, Statistika, Statistik, Komputasi Statistik+11
Analis Anggaran AP~Manajemen Keuangan, Akuntansi Keuangan, Komputerisasi Akuntansi, Akuntansi Keuangan Publik+12
Analis Hukum AP~Ilmu Hukum, Hukum, Hukum Tata Negara, Hukum Ketatanegaraan dan Pemerintahan+6`,
kemenkeu:`Penelaah Teknis Kebijakan~Manajemen, Sistem dan Teknologi Informasi, Teknik Informatika, Ilmu Komputer+71
Petugas Lalu Lintas Barang Impor, Ekspor, dan Barang Kena Cukai~SMA sederajat, SMK Analis Kimia, SMK Kimia, SMK Kimia Industri
Kelasi Kapal Kelas I~SMA sederajat
Juru Mesin Kapal Kelas I~SMA sederajat
Pengolah Data dan Informasi~Sistem Informasi, Komputer dan Sistem Informasi, Manajemen Informatika, Teknologi Informasi+6
Masinis II Kapal Kelas I~Teknika
Mualim II Kapal Kelas I~Nautika
Pengadministrasi Perkantoran~SMA sederajat`,
kejaksaan:`Jaksa AP~Hukum, Ilmu Hukum
Pranata Komputer TR~Teknologi Informasi, Sistem Informasi, Teknik Informatika, Teknik Komputer
Sandiman AP~Teknik Komputer, Teknik Komputer dan Jaringan, Keamanan Sistem Informasi, Sistem Informasi+9
Dokter Spesialis AP~Spesialis Obstetri dan Ginekologi, Patologi Klinik, Anak, Bedah+7
Dokter Ahli Muda~Subspesialis Neurologi-Neurovaskular, Neurointervensi, Imaging, Otologi, Oftalmologi`,
kemenkum:`Pengolah Data dan Informasi~Administrasi Pemerintahan, Manajemen Teknik Informatika, Manajemen Sistem Informasi, Administrasi Pembangunan+17
Pranata Komputer AP~Ilmu Komputer, Teknik Komputer, Ilmu Informatika, Teknologi Informasi+9
Pengadministrasi Perkantoran~SMA sederajat
Analis Kekayaan Intelektual AP~Ilmu Informatika, Musik, Ekonomi, Sastra Inggris+16
Perancang Peraturan Perundang-undangan AP~Hukum, Ilmu Hukum
Analis Hukum AP~Hukum, Ilmu Hukum
Penelaah Teknis Kebijakan~Akuntansi, Ekonomi, Manajemen, Akuntansi Sektor Publik+6
Penyuluh Hukum AP~Hukum, Ilmu Hukum
Penata Kelola Informatika SPBE AP~Ilmu Komputer, Teknik Komputer, Ilmu Informatika, Teknologi Informasi+8
Pemeriksa Paten AP~Peternakan, Teknik Biomedis, Teknik Energi Terbarukan, Teknik Dirgantara+26
Widyaiswara AP~Ilmu Informatika, Ilmu Manajemen, Teknologi Informasi, Psikologi+7
Pemeriksa Merek AP~Hukum, Ilmu Hukum
Pemeriksa Desain Industri AP~Kriya, Seni Rupa, Seni Rupa Murni, Seni Kriya+2
Dosen Asisten Ahli~Ilmu Hukum, Hukum
Penerjemah Bahasa Inggris AP~Sastra Inggris, Bahasa dan Kebudayaan Inggris, Bahasa Inggris`,
kemendukbangga:`Petugas Lapangan Keluarga Berencana TR~Ilmu Kebidanan, Ilmu Administrasi Negara, Ilmu Ekonomi, Komunikasi Massa+57
Penyuluh Keluarga Berencana AP~Ilmu Ekonomi, Ilmu Akuntansi, Kebijakan Publik, Ilmu Hukum+122
Penata Kelola Pemerintahan~Ilmu Pemerintahan
Penata Kelola Sistem dan Teknologi Informasi~Teknologi Rekayasa Komputer, Sistem dan Teknologi Informasi, Sistem Informasi, Ilmu Informatika+6
Penelaah Teknis Kebijakan~Kebijakan Publik, Ilmu Pemerintahan, Manajemen+3
Penata Kependudukan dan Keluarga Berencana AP~Manajemen, Psikologi, Ilmu Hukum, Ilmu Pemerintahan+90
Widyaiswara AP~Kependudukan, Ilmu Keluarga dan Konsumen, Manajemen Pendidikan, Kebijakan Pendidikan+9
Arsiparis TR~Teknisi Perpustakaan, Sekretaris, Kesekretariatan, Perpustakaan, Kearsipan
Pranata Komputer TR~Rekayasa Perangkat Lunak Aplikasi, Teknologi Informasi, Sistem Informasi, Manajemen Informatika+4
Pranata SDM Aparatur TR~Kesekretariatan, Manajemen, Administrasi Perkantoran, Manajemen Sumber Daya Manusia+6
Analis Pengembangan Kompetensi ASN AP~Pendidikan Ilmu Sosial, Manajemen, Psikologi
Auditor AP~Akuntansi, Sistem Informasi, Teknik Informatika, Akuntansi Sektor Publik
Arsiparis AP~Pengelolaan Arsip dan Rekaman Informasi, Manajemen Rekod dan Arsip, Kearsipan, Perpustakaan Digital+6
Pranata Hubungan Masyarakat AP~Desain Grafis, Hubungan Masyarakat, Desain Komunikasi Visual, Manajemen Produksi Siaran+16
Pranata Komputer AP~Teknik Komputer, Teknologi Rekayasa Multimedia, Sistem Informasi, Keamanan Sistem Informasi+20`,
kemenkop:`Pengawas Koperasi AP~Akuntansi Bisnis Digital, Perbankan dan Keuangan Digital, Analisis Keuangan, Akuntansi Syariah+18
Pengolah Data dan Informasi~Akuntansi, Matematika, Statistika, Sistem Informasi+14
Analis Kebijakan AP~Akuntansi Keuangan Publik, Manajemen dan Kebijakan Publik, Bisnis, Akuntansi+4
Arsiparis TR~Teknologi Komputer, Bahasa Inggris, Teknologi Informasi, Perpustakaan+3
Penelaah Teknis Kebijakan~Teknik Informatika, Ekonomi, Manajemen, Pendidikan Ekonomi, Ekonomi Pembangunan
Pranata Komputer AP~Sistem Informasi, Ilmu Informatika, Rekayasa Perangkat Lunak, Teknik Informatika, Ilmu Komputer
Pengembang Kewirausahaan AP~Akuntansi Perpajakan, Manajemen Agribisnis, Ekonomi Koperasi, Akuntansi+10
Arsiparis AP~Administrasi Negara, Kearsipan, Ekonomi, Ilmu Administrasi Negara+3
Statistisi AP~Statistika, Matematika, Statistika Terapan+2
Penata Laksana Barang TR~Teknik Ekonomi Konstruksi, Teknologi Komputer, Akuntansi, Manajemen+2
Pranata Komputer TR~Teknologi Informasi, Ilmu Komputer, Sistem Informasi, Komputerisasi Akuntansi+3
Analis Anggaran AP~Akuntansi, Ekonomi, Manajemen Keuangan, Administrasi, Ekonomi Syariah
Analis Hukum AP~Hukum Ekonomi Syariah, Hukum, Hukum Publik, Ilmu Hukum
Analis SDM Aparatur AP~Administrasi Negara, Psikologi, Manajemen Informatika, Manajemen Sumber Daya Manusia+4
Auditor AP~Akuntansi, Administrasi Pajak, Administrasi Negara, Manajemen+5
Penyuluh Hukum AP~Hukum, Ilmu Hukum, Hukum Ekonomi Syariah
Perencana AP~Bisnis, Akuntansi, Ekonomi, Manajemen+2
Penata Keprotokolan~Administrasi Negara, Komunikasi Massa, Ilmu Komunikasi+2
Perancang Peraturan Perundang-undangan AP~Hukum Ekonomi Syariah, Hukum, Ilmu Hukum
Pranata Keuangan APBN TR~Manajemen Aset, Akuntansi, Manajemen, Manajemen Keuangan+3
Pranata SDM Aparatur TR~Manajemen Sumber Daya Manusia, Administrasi Negara, Administrasi Publik, Manajemen Perkantoran
Analis Pengelolaan Keuangan APBN AP~Keuangan Publik, Akuntansi Perpajakan, Akuntansi, Manajemen+3
Asesor SDM Aparatur AP~Studi Kebijakan Publik, Manajemen SDM Sektor Publik, Administrasi Negara, Psikologi+3
Auditor TR~Administrasi Pajak, Administrasi, Administrasi Bisnis, Administrasi Perpajakan
Penerjemah AP~Bahasa Inggris untuk Komunikasi Bisnis, Sastra Inggris, Bahasa dan Kebudayaan Inggris, Pendidikan Bahasa Inggris+2
Pengelola Pengadaan Barang/Jasa AP~Administrasi Negara, Akuntansi, Teknik Arsitektur, Teknik Sipil+3
Pranata Hubungan Masyarakat AP~Desain Grafis, Hubungan Masyarakat, Desain Komunikasi Visual, Telekomunikasi+26
Pranata Hubungan Masyarakat TR~Periklanan, Hubungan Masyarakat, Ilmu Komunikasi, Administrasi Publik+2`
};
/* profesi yang jurusannya sudah pasti, berlaku di semua instansi */
const JURUSAN_PROFESI={"Medik Veteriner AP":"Profesi Dokter Hewan","Perawat TR":"Keperawatan","Perawat AP":"Profesi Ners","Apoteker AP":"Profesi Apoteker","Asisten Apoteker TR":"Farmasi","Terapis Gigi dan Mulut TR":"Terapis Gigi dan Mulut, Kesehatan Gigi, Keperawatan Gigi","Terapis Gigi dan Mulut AP":"Kesehatan Gigi, Terapi Gigi, Keperawatan Gigi, Terapis Gigi dan Mulut","Bidan TR":"Kebidanan","Bidan AP":"Profesi Bidan","Dokter Umum AP":"Profesi Dokter","Dokter Gigi AP":"Profesi Dokter Gigi","Radiografer TR":"Radiodiagnostik dan Radioterapi, Radiologi, Teknik Radiologi, Teknik Rontgen","Radiografer AP":"Teknologi Radiologi Pencitraan, Radiologi, Teknik Radiodiagnostik dan Radioterapi","Pranata Laboratorium Kesehatan TR":"Analis Kesehatan, Teknologi Laboratorium Medis","Pranata Laboratorium Kesehatan AP":"Teknologi Laboratorium Medis, Analis Kesehatan","Perekam Medis TR":"Rekam Medis, Rekam Medis dan Informasi Kesehatan","Perekam Medis AP":"Rekam Medis, Manajemen Informasi Kesehatan","Teknisi Transfusi Darah TR":"Teknologi Transfusi Darah, Teknologi Bank Darah","Fisikawan Medis AP":"Profesi Fisikawan Medik","Fisioterapis AP":"Profesi Fisioterapis","Fisioterapis TR":"Fisioterapi","Nutrisionis AP":"Gizi, Ilmu Gizi, Gizi dan Dietetika","Nutrisionis TR":"Gizi","Teknisi Elektromedis AP":"Teknik Elektromedik, Teknologi Rekayasa Elektromedis","Teknisi Elektromedis TR":"Teknik Elektro Medik, Teknologi Elektromedis","Okupasi Terapis TR":"Terapi Okupasi","Teknisi Gigi TR":"Teknik Gigi, Teknologi Gigi","Psikolog Klinis AP":"Profesi Psikologi peminatan Psikologi Klinis","Asisten Penata Anestesi TR":"Keperawatan Anestesi, Kepenataan Anestesi","Penata Anestesi AP":"Keperawatan Anestesi dan Reanimasi, Keperawatan Anestesiologi","Tenaga Promosi Kesehatan dan Ilmu Perilaku AP":"Promosi Kesehatan, Kesehatan Masyarakat","Tenaga Promosi Kesehatan dan Ilmu Perilaku TR":"Promosi Kesehatan","Epidemiolog Kesehatan AP":"Epidemiologi, Kesehatan Masyarakat","Pembimbing Kesehatan Kerja AP":"Keselamatan dan Kesehatan Kerja, Kesehatan Masyarakat","Tenaga Sanitasi Lingkungan AP":"Kesehatan Lingkungan, Kesehatan Masyarakat","Tenaga Sanitasi Lingkungan TR":"Sanitasi, Kesehatan Lingkungan","Terapis Wicara TR":"Terapi Wicara","Ortotis Prostetis TR":"Ortotik Prostetik","Dokter Pendidik Klinis AP":"Dokter Spesialis sesuai bidang formasi"};
/* rentang penghasilan per bulan (juta rupiah): aturan menurut golongan jabatan, lalu pengecualian */
const GAJI_ATUR={
kemenhut:{AP:"2,8–8",TR:"2,5–6,5",S:"2,2–6","Pengendali Ekosistem Hutan AP":"2,8–8,5","Medik Veteriner AP":"2,9–8,5","Widyaiswara AP":"2,9–8,5","Apoteker AP":"2,9–8,5"},
kementan:{AP:"2,8–7,4",TR:"2,5–6",S:"2,2–5,3",3:"2,5–6",4:"2,8–6,7",2:"2,8–7,4","Penata Laksana Barang TR":"2,8–6,7","Penata Laksana Sumber Daya Air TR":"2,8–6,7","Pengembang Teknologi Pembelajaran AP":"2,8–6,7"},
kkp:{AP:"8–8,5",TR:"6,4–6,9",S:"5,6–5,9",3:"5,6–5,9",4:"6–6,3","Penata Kelola Kelautan dan Perikanan":"7,6–7,8","Juru Minyak Kapal Kelas I":"5–5,9","Penata Laksana Barang TR":"6,8–7,3","Pranata Keuangan APBN TR":"6,8–7,3","Widyaiswara AP":"8,5–8,8","Dokter Umum AP":"8,5–8,8","Asisten Pengawas Perikanan PM":"5,6–6"},
kemenimipas:{AP:"6,1–7,6",TR:"5,2–6,6",S:"5,2–6,6",3:"5,2–6,6",4:"5,6–7","Dokter Umum AP":"6,5–8,1","Dokter Gigi AP":"6,5–8,1","Pranata Keuangan APBN TR":"5,6–7","Pranata Hubungan Masyarakat TR":"5,6–7","Asisten Pembimbing Kemasyarakatan TR":"5,6–7","Pengadministrasi Perkantoran":"4,9–6,2"},
kemendikdasmen:{AP:"6,3–8,7",GR:"6,3–8,7",TR:"5,1–6,8",3:"5,4–6,6",4:"6,3–7,7","Widyaiswara AP":"6,4–8,9","Pranata Keuangan APBN TR":"5,9–8,1"},
kemdiktisaintek:{AP:"2,8–7,4",TR:"2,5–6",GR:"11,9–13,7",DS:"2,9–8",SB:"2,9–8,9",3:"2,8–6,7",4:"2,8–6,7","Dosen Asisten Ahli":"2,9–8","Dosen Lektor":"2,9–11,7","Pranata Laboratorium Pendidikan AP":"2,8–11,7","Perawat AP":"2,8–11,9","Penelaah Teknis Kebijakan":"2,8–11,7","Pengolah Data dan Informasi":"2,8–11,7","Pustakawan AP":"2,8–11,7","Nutrisionis AP":"2,8–11,7","Psikolog Klinis AP":"2,8–14,4","Dokter Umum AP":"2,9–14,4","Dokter Gigi AP":"2,9–8"},
ma:{4:"7,7–8,3",S:"5,6–5,7",3:"2,5–6,4","Pengelola Pengadaan Barang/Jasa AP":"10,9","Asesor SDM Aparatur AP":"10,9","Perawat TR":"6,4","Pranata Hubungan Masyarakat AP":"9,6"},
kemenkeu:{4:"6,8–11,2",S:"5,3–7,5",3:"6,1–10,2"},
kejaksaan:{TR:"7,1–7,6",AP:"8,6–9,3","Jaksa AP":"10,6–11,2","Sandiman AP":"8,5–9,1","Dokter Spesialis AP":"9,2–9,8","Apoteker AP":"8,7–9,3","Dokter Gigi AP":"9,2–9,8","Dokter Ahli Muda":"10,6–11,2","Fisikawan Medis AP":"8,5–9,1"},
bps:{AP:"6,8–9,4"},kemenkes:{"*":"6,2–12,7"},kemenag:{"*":"8–9"},bin:{"*":"4,5–6,5"},bssn:{"*":"5,1–5,8"},polri:{"*":"5,5–7,5"},
kemenkum:{AP:"7,4–9,2",3:"6–7,5",S:"5,3–6,8",4:"6,7–8,5","Widyaiswara AP":"7,5–9,4","Dosen Asisten Ahli":"8–9,8"},
bpkp:{AP:"9,6–11,5",4:"8,3–10",3:"7,7–9,2"},bgn:{AP:"6,9–8,7",4:"6,4–7,7"},
kemendukbangga:{AP:"2,8–9",TR:"2,5–7,6",4:"2,8–8,3","Widyaiswara AP":"2,9–9,2"},
kemenham:{AP:"7,4–9,2",S:"5,3–6,8","Widyaiswara AP":"7,5–9,4"},
kemenkop:{AP:"6,1–7,9",TR:"5–6,4",3:"5–6,2",4:"5,5–6,9","Auditor AP":"6,1–7,8","Perancang Peraturan Perundang-undangan AP":"6,1–7,7","Dokter Umum AP":"6,6–8,3","Dokter Gigi AP":"6,6–8,3","Apoteker AP":"6,6–8,3","Penerjemah AP":"6,1–7,8","Terapis Gigi dan Mulut AP":"6,1–7,4","Arsiparis TR":"5–6,3","Auditor TR":"5–6,3","Pranata Hubungan Masyarakat TR":"5–6,3","Terapis Gigi dan Mulut TR":"5–6"},
bpk:{AP:"17–18",TR:"13–14",3:"13–14","Pemeriksa AP":"18–19","Pranata Keuangan APBN TR":"16–17"},
kemlu:{AP:"7,5–9,5",3:"5–7",TR:"5–7","Dokter Umum AP":"8–10"}
};
/* catatan per instansi: lokasi penempatan, IPK, tinggi badan, kuota khusus, ikatan kerja */
const CATATAN_I={
kemenhut:{lok:713,ipk:"3,00 untuk D-III dan S-1, 3,25 untuk S-2. Rata-rata ijazah SMA/SMK minimal 7,00",khusus:"726 formasi untuk penyandang disabilitas atau putra/putri Papua",tinggi:"Polisi Kehutanan dan Manggala Agni: 165/160 cm (Ahli Pertama, Terampil), 162/158 cm (Pemula), putra/putri",lain:"Sertifikat kompetensi kehutanan menyumbang 10% nilai SKB."},
kementan:{lok:169,ipk:"3,00 untuk D-III dan S-1, 3,25 untuk S-2. Rata-rata ijazah SMA/SMK minimal 7,50",khusus:"90 formasi untuk lulusan terbaik, penyandang disabilitas, atau putra/putri Papua"},
kkp:{lok:227,khusus:"41 formasi untuk penyandang disabilitas atau putra/putri Papua",tinggi:"Minimal 160 cm, khusus awak kapal",ikatan:"Tidak mengajukan pindah instansi minimal 5 tahun"},
kemenimipas:{lok:32,ipk:"2,75",khusus:"340 formasi untuk lulusan terbaik, penyandang disabilitas, atau putra/putri Papua",tinggi:"SMA: 168/160 cm. D-III sampai S-2: 160/155 cm, putra/putri"},
kemendikdasmen:{lok:276,ipk:"3,25 untuk guru, 3,00 untuk jabatan lain",khusus:"64 formasi untuk penyandang disabilitas",ikatan:"Tidak mengajukan pindah minimal 5 tahun"},
kemdiktisaintek:{lok:6772,ipk:"3,00 untuk dosen, 2,80 untuk tenaga kependidikan dan teknis",khusus:"589 formasi untuk lulusan terbaik, penyandang disabilitas, atau putra/putri Papua",ikatan:"Tidak mengajukan pindah minimal 5 tahun"},
ma:{lok:18,ipk:"3,00 untuk calon hakim, 2,75 untuk jabatan lain",khusus:"109 formasi untuk penyandang disabilitas atau putra/putri Papua",tinggi:"Pengadministrasi Perkantoran: 165/158 cm, putra/putri"},
kemenkeu:{lok:24,ipk:"3,00 untuk D-III dan S-1. Nilai rata-rata SMA minimal 7,00",khusus:"113 formasi untuk lulusan terbaik, penyandang disabilitas, atau putra/putri Papua",tinggi:"Petugas Lalu Lintas Barang: 165/157 cm. Awak kapal putra: 163 cm",ikatan:"Tidak mengajukan pindah instansi minimal 5 tahun"},
kejaksaan:{lok:3,ipk:"3,00 dari prodi terakreditasi minimal B",khusus:"150 formasi untuk lulusan terbaik, penyandang disabilitas, dan putra/putri Papua",tinggi:"160/155 cm, putra/putri"},
kemenkes:{lok:6499,lain:"Hampir semua formasi mewajibkan STR yang masih berlaku."},
bps:{lok:35,ipk:"2,75",khusus:"675 formasi untuk penyandang disabilitas atau putra/putri Papua",lain:"Penempatan di seluruh wilayah Indonesia."},
kemenkum:{lok:5,ipk:"2,75 dari prodi terakreditasi",khusus:"78 formasi untuk lulusan terbaik, penyandang disabilitas, dan putra/putri Papua",lain:"Penempatan di unit pusat dan kantor wilayah."},
bpkp:{lok:4,ipk:"3,00",khusus:"41 formasi untuk penyandang disabilitas",ikatan:"Ikatan kerja 5 tahun. Mundur dikenai ganti rugi Rp50 juta"},
kemendukbangga:{lok:46,ipk:"3,00, atau 2,75 untuk putra/putri Papua",khusus:"83 formasi untuk lulusan terbaik, penyandang disabilitas, dan putra/putri Papua",ikatan:"Tidak mengajukan pindah instansi minimal 5 tahun"},
kemenkop:{lok:68,ipk:"2,75",khusus:"50 formasi untuk lulusan terbaik, penyandang disabilitas, atau putra/putri Papua",ikatan:"Minimal 5 tahun sebelum mundur atau pindah"},
bpk:{ipk:"3,00",ikatan:"Ikatan kerja 5 tahun"},bgn:{ipk:"3,00",ikatan:"Tidak pindah satuan kerja selama 5 tahun"},kemenham:{ipk:"2,75"},kemlu:{ipk:"2,80",lain:"Bersedia ditempatkan di luar negeri."},bssn:{lain:"Penempatan Jakarta, Depok, Bogor, Yogyakarta, dan Batam."}
};
