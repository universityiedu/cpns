/* Ringkasan tugas jabatan, ditulis untuk situs ini. Uraian resmi mengikuti pengumuman dan peraturan jabatan.
   Format: nama dasar~tugas~tempat kerja umum. Dicocokkan dengan awalan terpanjang. */
const TUGAS_MENTAH=`Polisi Kehutanan~Berpatroli, mencegah pembalakan dan perburuan liar, serta mengamankan kawasan dan hasil hutan.~Lapangan dan pos jaga kawasan hutan
Manggala Agni~Mencegah, memantau, dan memadamkan kebakaran hutan dan lahan.~Lapangan, daerah rawan kebakaran
Pelatih dan Perawat Satwa Liar~Merawat, memberi pakan, dan melatih satwa liar di pusat penyelamatan atau konservasi.~Kandang dan pusat konservasi
Pengendali Ekosistem Hutan~Memantau kondisi ekosistem, menginventarisasi tumbuhan dan satwa, serta menyusun rencana perlindungan kawasan.~Kantor balai dan lapangan
Medik Veteriner~Memeriksa, mengobati, dan mencegah penyakit hewan, serta menjaga kesehatan masyarakat veteriner.~Klinik, laboratorium, dan lapangan
Penyuluh Kehutanan~Mendampingi masyarakat sekitar hutan agar usaha dan pengelolaan hutannya lestari.~Desa sekitar hutan
Penyuluh Pertanian~Mendampingi petani, membina kelompok tani, dan menyebarkan teknologi budi daya.~Balai penyuluhan dan lahan petani
Penyuluh Perikanan~Mendampingi nelayan dan pembudi daya ikan dalam teknologi, usaha, dan kelembagaan.~Sentra perikanan dan pesisir
Asisten Penyuluh Perikanan~Membantu penyuluhan, menyiapkan materi, dan mendata kelompok perikanan.~Sentra perikanan dan pesisir
Penyuluh Hukum~Menjelaskan hukum kepada masyarakat, memberi konsultasi, dan membina desa sadar hukum.~Kantor wilayah dan masyarakat
Penyuluh Keluarga Berencana~Mengedukasi keluarga tentang KB, kesehatan reproduksi, dan pencegahan stunting.~Kecamatan dan desa
Petugas Lapangan Keluarga Berencana~Mendata keluarga, menggerakkan kader, dan melayani program KB di lapangan.~Kecamatan dan desa
Penyuluh Bahasa~Membina penggunaan bahasa Indonesia yang baik di masyarakat, sekolah, dan lembaga.~Kantor atau balai bahasa
Analis SDM Aparatur~Menganalisis kebutuhan pegawai, mutasi, kinerja, dan pengembangan karier ASN.~Kantor, bagian kepegawaian
Pranata SDM Aparatur~Mengolah data dan berkas kepegawaian, seperti kenaikan pangkat, cuti, dan pensiun.~Kantor, bagian kepegawaian
Asesor SDM Aparatur~Menilai kompetensi pegawai lewat tes, simulasi, dan wawancara.~Kantor atau pusat penilaian
Konselor SDM~Memberi konseling pegawai dan membantu menyelesaikan masalah kerja.~Kantor, bagian kepegawaian
Analis Pengembangan Kompetensi ASN~Merancang program pelatihan sesuai kebutuhan kompetensi pegawai.~Kantor atau pusat pelatihan
Arsiparis~Mengelola arsip dari penciptaan, penyimpanan, penyusutan, sampai layanan informasi.~Kantor dan ruang arsip
Perencana~Menyusun rencana program, anggaran, dan evaluasi kinerja instansi.~Kantor
Pranata Hubungan Masyarakat~Mengelola informasi publik, media sosial, publikasi, dan hubungan dengan media.~Kantor dan lokasi kegiatan
Auditor~Memeriksa penggunaan anggaran dan kinerja, lalu memberi rekomendasi perbaikan.~Kantor dan lokasi pemeriksaan
Analis Kebijakan~Mengkaji masalah publik dan menyusun rekomendasi kebijakan.~Kantor
Penelaah Teknis Kebijakan~Mengumpulkan data, menelaah pelaksanaan kebijakan, dan menyiapkan bahan keputusan.~Kantor
Pranata Komputer~Membangun, merawat, dan mengamankan aplikasi, jaringan, dan data instansi.~Kantor
Penata Kelola Sistem dan Teknologi Informasi~Mengelola layanan TI, infrastruktur, dan dukungan bagi pengguna.~Kantor
Penata Kelola Informatika SPBE~Mengatur arsitektur, layanan, dan tata kelola pemerintahan digital.~Kantor
Manggala Informatika~Mengelola keamanan siber dan penanganan insiden informasi.~Kantor
Sandiman~Mengamankan komunikasi dan informasi negara dengan teknologi persandian.~Kantor dan pusat operasi keamanan
Widyaiswara~Mengajar, melatih, dan menyusun materi pelatihan bagi ASN.~Pusat pendidikan dan pelatihan
Instruktur~Melatih keterampilan kerja dan menguji hasil belajar peserta.~Balai pelatihan
Analis Pengelolaan Keuangan APBN~Menganalisis pelaksanaan anggaran, pembayaran, dan laporan keuangan satuan kerja.~Kantor, bagian keuangan
Pranata Keuangan APBN~Memproses pembayaran, pembukuan, dan dokumen keuangan satuan kerja.~Kantor, bagian keuangan
Analis Keuangan Pusat dan Daerah~Menganalisis pengelolaan keuangan pusat dan daerah serta menyiapkan rekomendasinya.~Kantor
Analis Anggaran~Menelaah usulan anggaran, standar biaya, dan pelaksanaannya.~Kantor
Pengelola Pengadaan Barang/Jasa~Merencanakan pengadaan, memilih penyedia, dan mengelola kontrak pemerintah.~Kantor
Penata Laksana Barang~Mencatat, menyimpan, dan menatausahakan barang milik negara.~Kantor dan gudang
Pengolah Data dan Informasi~Mengumpulkan, memasukkan, memeriksa, dan menyajikan data unit kerja.~Kantor
Pengadministrasi Perkantoran~Mengurus surat, berkas, agenda, dan layanan administrasi harian.~Kantor
Pengelola Keprotokolan~Menyiapkan acara resmi, tamu, dan kebutuhan pimpinan.~Kantor dan lokasi acara
Penata Keprotokolan~Merencanakan dan mengatur tata acara, tata tempat, dan penerimaan tamu.~Kantor dan lokasi acara
Statistisi~Merancang survei, mengolah data, dan menganalisis statistik.~Kantor dan lokasi pendataan
Asisten Statistisi~Membantu pengumpulan, pemeriksaan, dan pengolahan data statistik.~Kantor dan lokasi pendataan
Analis Data Ilmiah~Mengelola dan menganalisis data hasil riset agar mudah dipakai kembali.~Kantor atau pusat riset
Analis Kerja Sama~Menyiapkan, menelaah, dan memantau kerja sama dalam dan luar negeri.~Kantor
Analis Hukum~Menganalisis peraturan dan masalah hukum serta menyusun pendapat hukum.~Kantor, bagian hukum
Perancang Peraturan Perundang-undangan~Menyusun dan menyelaraskan naskah peraturan.~Kantor, bagian hukum
Penyusun Materi Hukum dan Perundang-undangan~Menyiapkan bahan hukum dan rancangan peraturan.~Kantor, bagian hukum
Dokumentalis Hukum~Mengelola dokumen, pustaka, dan basis data hukum.~Kantor, bagian hukum
Analis Perkara Peradilan~Menelaah berkas perkara dan disiapkan menjadi calon hakim.~Pengadilan
Pengelola Penanganan Perkara~Mengurus registrasi, berkas, dan jadwal perkara.~Pengadilan
Jaksa~Melakukan penuntutan, melaksanakan putusan pengadilan, dan mewakili negara dalam perkara tertentu.~Kejaksaan dan pengadilan
Analis Hak Asasi Manusia~Mengkaji, memantau, dan menyusun rekomendasi pemenuhan HAM.~Kantor dan kantor wilayah
Analis Kekayaan Intelektual~Menganalisis permohonan, pemanfaatan, dan perlindungan kekayaan intelektual.~Kantor
Pemeriksa Paten~Memeriksa kebaruan dan syarat teknis permohonan paten.~Kantor
Pemeriksa Merek~Memeriksa persamaan dan syarat pendaftaran merek.~Kantor
Pemeriksa Desain Industri~Memeriksa kebaruan dan syarat pendaftaran desain industri.~Kantor
Pemeriksa Perlindungan Varietas Tanaman~Memeriksa kebaruan dan keunikan varietas tanaman yang dimohonkan haknya.~Kantor dan kebun uji
Pemeriksa Keimigrasian~Memeriksa dokumen perjalanan dan orang yang masuk atau keluar wilayah Indonesia.~Bandara, pelabuhan, pos lintas batas
Analis Keimigrasian~Menganalisis izin tinggal, paspor, pengawasan orang asing, dan kebijakan imigrasi.~Kantor imigrasi
Pemeriksa~Memeriksa pengelolaan keuangan negara dan menyusun laporan hasil pemeriksaan.~Kantor dan lokasi pemeriksaan
Pengaman Pemasyarakatan~Menjaga keamanan dan ketertiban di lapas atau rutan.~Lapas dan rutan
Pembina Keamanan Pemasyarakatan~Merencanakan dan mengawasi sistem keamanan di lapas dan rutan.~Lapas dan rutan
Pembimbing Kemasyarakatan~Meneliti, mendampingi, dan membimbing klien pemasyarakatan serta anak berhadapan dengan hukum.~Balai pemasyarakatan
Asisten Pembimbing Kemasyarakatan~Membantu pendampingan, pendataan, dan laporan klien pemasyarakatan.~Balai pemasyarakatan
Dosen Asisten Ahli~Mengajar, meneliti, dan mengabdi kepada masyarakat pada jenjang awal dosen.~Perguruan tinggi
Dosen Lektor~Mengajar, meneliti, dan membimbing mahasiswa dengan kualifikasi doktor.~Perguruan tinggi
Pranata Laboratorium Pendidikan~Menyiapkan alat, bahan, dan praktikum serta merawat laboratorium.~Laboratorium kampus atau balai
Operator Laboratorium~Mengoperasikan dan merawat peralatan laboratorium.~Laboratorium
Pustakawan~Mengelola koleksi, layanan literasi, dan sistem perpustakaan.~Perpustakaan
Asisten Perpustakaan~Melayani peminjaman, menata koleksi, dan mengolah bahan pustaka.~Perpustakaan
Pengembang Teknologi Pembelajaran~Merancang media dan sistem pembelajaran digital.~Kantor atau studio produksi
Pengembang Penilaian Pendidikan~Menyusun soal, instrumen, dan analisis hasil penilaian pendidikan.~Kantor
Pengembang Kurikulum~Merancang, menguji, dan mengevaluasi kurikulum.~Kantor
Pengembang Buku Elektronik~Mengembangkan buku digital dan fitur interaktifnya.~Kantor
Editor Buku~Menyunting naskah buku agar tepat isi dan bahasanya.~Kantor
Ilustrator Buku~Membuat gambar dan tata visual untuk buku.~Kantor atau studio
Perevitalisasi Bahasa dan Sastra~Melindungi dan menghidupkan kembali bahasa serta sastra daerah.~Balai bahasa dan masyarakat
Widyabasa~Mengkaji, mengembangkan, dan membina bahasa serta sastra.~Kantor atau balai bahasa
Penerjemah~Menerjemahkan dokumen dan menjadi juru bahasa dalam kegiatan resmi.~Kantor dan lokasi kegiatan
Perekayasa~Merancang, menguji, dan menerapkan teknologi baru.~Laboratorium dan lapangan
Teknisi Penelitian dan Perekayasaan~Membantu pengujian, pengambilan data, dan perawatan alat riset.~Laboratorium dan lapangan
Analis Pemanfaatan Ilmu Pengetahuan dan Teknologi~Mendorong hasil riset dipakai masyarakat atau industri.~Kantor
Analis Prasarana dan Sarana Pertanian~Menganalisis kebutuhan irigasi, alat mesin, pupuk, dan lahan pertanian.~Kantor dan lapangan
Pengelola Sumber Daya Air~Merencanakan dan mengelola irigasi serta sumber air.~Kantor dan lapangan
Penata Laksana Sumber Daya Air~Membantu operasi, pemeliharaan, dan pendataan jaringan air.~Lapangan dan kantor
Paramedik Veteriner~Membantu pemeriksaan, vaksinasi, dan perawatan hewan.~Klinik hewan dan lapangan
Pengawas Bibit Ternak~Mengawasi mutu, peredaran, dan produksi bibit ternak.~Balai pembibitan dan lapangan
Pengawas Mutu Hasil Pertanian~Menguji dan mengawasi mutu serta keamanan hasil pertanian.~Laboratorium dan lapangan
Pengendali Organisme Pengganggu Tumbuhan~Mengamati, meramalkan, dan mengendalikan hama serta penyakit tanaman.~Lahan pertanian dan karantina
Pengawas Benih Tanaman~Memeriksa mutu, sertifikasi, dan peredaran benih.~Lahan, laboratorium, dan gudang benih
Pengawas Mutu Pakan~Menguji mutu dan mengawasi peredaran pakan ternak.~Laboratorium dan pabrik pakan
Pengawas Alat dan Mesin Pertanian~Mengawasi mutu, pengujian, dan peredaran alat mesin pertanian.~Balai uji dan lapangan
Penata Perizinan~Menelaah permohonan izin dan memeriksa kelengkapannya.~Kantor layanan
Analis Pasar Hasil Pertanian~Menganalisis harga, pasokan, dan pemasaran hasil pertanian.~Kantor dan pasar
Penata Kelola Kelautan dan Perikanan~Menyiapkan, menjalankan, dan memantau program kelautan dan perikanan.~Kantor dan lapangan
Analis Pengusahaan Jasa Kelautan~Menganalisis pemanfaatan jasa kelautan, wisata bahari, dan sumber daya nonikan.~Kantor dan pesisir
Inspektur Mutu Hasil Perikanan~Memeriksa mutu dan keamanan hasil perikanan untuk pasar dalam negeri dan ekspor.~Laboratorium dan unit pengolahan
Asisten Inspektur Mutu Hasil Perikanan~Membantu pengambilan contoh dan pengujian mutu hasil perikanan.~Laboratorium dan unit pengolahan
Analis Akuakultur~Menganalisis teknologi, lingkungan, dan produksi budi daya ikan.~Balai budi daya dan kantor
Teknisi Akuakultur~Menjalankan pembenihan, pembesaran, dan perawatan kolam atau tambak.~Balai budi daya
Pengelola Ekosistem Laut dan Pesisir~Mengelola kawasan konservasi, terumbu karang, mangrove, dan pesisir.~Pesisir dan kawasan konservasi
Pengelola Produksi Perikanan Tangkap~Mengelola kapal, alat tangkap, pelabuhan, dan data hasil tangkapan.~Pelabuhan perikanan
Pengelola Kesehatan Ikan~Mendiagnosis dan mengendalikan penyakit ikan.~Laboratorium dan balai budi daya
Teknisi Kesehatan Ikan~Membantu pemeriksaan, pengobatan, dan pencegahan penyakit ikan.~Laboratorium dan balai budi daya
Pengawas Perikanan~Mengawasi kepatuhan kapal dan usaha perikanan serta menangani pelanggaran.~Pelabuhan dan laut
Asisten Pengawas Perikanan~Membantu pemeriksaan kapal, dokumen, dan patroli pengawasan.~Pelabuhan dan laut
Analis Pasar Hasil Perikanan~Menganalisis harga, distribusi, dan promosi hasil perikanan.~Kantor dan pasar
Pembina Mutu Hasil Kelautan dan Perikanan~Membina pelaku usaha agar produknya memenuhi standar mutu.~Kantor dan unit pengolahan
Asisten Pembina Mutu Hasil Kelautan dan Perikanan~Membantu pembinaan dan pendataan mutu produk perikanan.~Kantor dan unit pengolahan
Kelasi Kapal~Membantu tambat, jaga laut, kebersihan, dan perawatan geladak kapal.~Kapal negara
Juru Minyak Kapal~Merawat dan memantau mesin, bahan bakar, serta pelumas kapal.~Kamar mesin kapal negara
Juru Mesin Kapal~Mengoperasikan dan merawat mesin kapal.~Kamar mesin kapal negara
Juru Masak Kapal~Menyiapkan makanan awak kapal dan mengelola perbekalan.~Kapal negara
Juru Mudi Kapal~Mengemudikan kapal sesuai haluan dan membantu tugas jaga.~Anjungan kapal negara
Masinis~Bertanggung jawab atas operasi dan perawatan mesin kapal.~Kamar mesin kapal negara
Mualim~Membantu nakhoda dalam navigasi, muatan, dan keselamatan kapal.~Anjungan kapal negara
Petugas Lalu Lintas Barang~Memeriksa dan mengawasi keluar masuknya barang impor, ekspor, dan barang kena cukai.~Pelabuhan, bandara, dan kantor bea cukai
Penata Kelola Pemerintahan~Menyiapkan bahan tata kelola, koordinasi, dan pelaporan pemerintahan.~Kantor
Penata Kependudukan dan Keluarga Berencana~Merancang dan mengevaluasi program kependudukan serta keluarga berencana.~Kantor
Pengawas Koperasi~Memeriksa kepatuhan, kesehatan, dan tata kelola koperasi.~Kantor dan koperasi binaan
Pengembang Kewirausahaan~Mendampingi dan menyusun program bagi wirausaha.~Kantor dan lapangan
Analis Standardisasi~Menyusun dan menelaah penerapan standar.~Kantor
Penelaah Teknis Intelijen~Menelaah informasi dan menyiapkan bahan analisis intelijen.~Kantor
Pengelola Administrasi Intelijen~Mengurus administrasi dan dokumen kegiatan intelijen.~Kantor
Asisten Agen Intelijen~Membantu pengumpulan informasi intelijen.~Kantor dan lapangan
Pengolah Data Intelijen~Mengolah dan menata data intelijen.~Kantor
Asisten Penata Kelola Intelijen~Membantu tata kelola dan dukungan kegiatan intelijen.~Kantor
Penata Kelola Intelijen~Mengelola perencanaan dan dukungan kegiatan intelijen.~Kantor
Agen Intelijen~Mengumpulkan informasi untuk kepentingan keamanan nasional.~Lapangan dan kantor
Analis Intelijen~Menganalisis informasi dan menyusun produk intelijen.~Kantor
Pengembang Sistem Intelijen~Mengembangkan sistem dan teknologi pendukung intelijen.~Kantor
Diplomat~Mewakili dan memperjuangkan kepentingan Indonesia di luar negeri, serta melindungi WNI.~Kantor pusat dan perwakilan di luar negeri
Penata Kanselerai~Mengurus keuangan, aset, dan rumah tangga perwakilan Indonesia.~Kantor pusat dan perwakilan di luar negeri
Pranata Informasi Diplomatik~Mengelola komunikasi, sistem, dan keamanan informasi diplomatik.~Kantor pusat dan perwakilan di luar negeri
Dokter Umum~Memeriksa, mendiagnosis, dan mengobati pasien serta memberi rujukan.~Klinik atau rumah sakit
Dokter Gigi Spesialis~Menangani kasus gigi dan mulut sesuai bidang spesialisasinya.~Rumah sakit
Dokter Gigi~Memeriksa dan merawat kesehatan gigi dan mulut.~Klinik atau rumah sakit
Dokter Spesialis~Menangani pasien sesuai bidang spesialisasi dan menjadi rujukan dokter umum.~Rumah sakit
Dokter Ahli Muda~Menangani kasus lanjut sesuai bidang subspesialisasi.~Rumah sakit rujukan
Dokter Pendidik Klinis~Melayani pasien sekaligus membimbing calon dokter dan dokter spesialis.~Rumah sakit pendidikan
Perawat~Memberi asuhan keperawatan, memantau pasien, dan menjalankan tindakan keperawatan.~Rumah sakit atau klinik
Bidan~Memberi asuhan kehamilan, persalinan, nifas, dan bayi baru lahir.~Rumah sakit atau klinik
Apoteker~Mengelola obat, memeriksa resep, dan memberi konseling obat.~Instalasi farmasi
Asisten Apoteker~Menyiapkan, meracik, dan menyerahkan obat di bawah pengawasan apoteker.~Instalasi farmasi
Radiografer~Mengoperasikan alat pencitraan seperti rontgen dan CT scan.~Instalasi radiologi
Terapis Gigi dan Mulut~Merawat dan mencegah masalah gigi serta membantu dokter gigi.~Klinik gigi
Asisten Penata Anestesi~Menyiapkan alat dan pasien serta membantu pelayanan anestesi.~Kamar operasi
Penata Anestesi~Membantu dokter anestesi sebelum, selama, dan sesudah pembiusan.~Kamar operasi
Pranata Laboratorium Kesehatan~Memeriksa sampel darah, urine, dan jaringan untuk membantu diagnosis.~Laboratorium kesehatan
Perekam Medis~Mengelola rekam medis, pengodean penyakit, dan data pasien.~Rumah sakit atau klinik
Teknisi Transfusi Darah~Menyiapkan, menguji, dan menyimpan darah untuk transfusi.~Unit transfusi darah
Fisikawan Medis~Menjaga mutu dan keselamatan alat radiasi medis.~Instalasi radiologi dan radioterapi
Fisioterapis~Memulihkan gerak dan fungsi tubuh pasien.~Instalasi rehabilitasi medik
Nutrisionis~Merencanakan diet pasien dan memberi konseling gizi.~Instalasi gizi
Teknisi Elektromedis~Memasang, mengalibrasi, dan memperbaiki alat kesehatan.~Rumah sakit
Okupasi Terapis~Melatih pasien agar mandiri dalam kegiatan sehari-hari.~Instalasi rehabilitasi medik
Terapis Wicara~Menangani gangguan bicara, bahasa, dan menelan.~Instalasi rehabilitasi medik
Ortotis Prostetis~Membuat dan menyesuaikan alat bantu serta anggota gerak tiruan.~Instalasi rehabilitasi medik
Teknisi Gigi~Membuat gigi tiruan dan alat bantu gigi.~Laboratorium gigi
Psikolog Klinis~Menilai kondisi psikologis dan memberi intervensi atau konseling.~Klinik, rumah sakit, atau lapas
Administrator Kesehatan~Menyusun program, data, dan administrasi pelayanan kesehatan.~Kantor atau rumah sakit
Penata Kelola Layanan Kesehatan~Mengatur pelaksanaan dan evaluasi layanan kesehatan.~Klinik atau kantor
Pengelola Layanan Kesehatan~Membantu operasional dan administrasi layanan kesehatan.~Klinik atau kantor
Tenaga Promosi Kesehatan dan Ilmu Perilaku~Merancang edukasi agar masyarakat hidup lebih sehat.~Klinik dan masyarakat
Epidemiolog Kesehatan~Menyelidiki penyebaran penyakit dan merancang pencegahannya.~Kantor dan lapangan
Pembimbing Kesehatan Kerja~Mencegah penyakit dan kecelakaan akibat kerja.~Tempat kerja
Tenaga Sanitasi Lingkungan~Mengawasi kebersihan air, makanan, limbah, dan lingkungan.~Lapangan dan fasilitas kesehatan
Guru Kelas~Mengajar beberapa mata pelajaran dan membimbing satu kelas.~Sekolah
Guru Bimbingan Konseling~Membimbing siswa dalam masalah pribadi, belajar, dan karier.~Sekolah
Guru~Merencanakan pelajaran, mengajar, dan menilai hasil belajar siswa.~Sekolah`;
const TUGAS=TUGAS_MENTAH.split("\n").map(r=>r.split("~")).sort((a,b)=>b[0].length-a[0].length);
/* ---------- pembaca rincian ---------- */
const PETA_JUR={};for(const[i,t]of Object.entries(JURUSAN_MENTAH)){PETA_JUR[i]={};for(const r of t.split("\n")){const[k,v]=r.split("~");PETA_JUR[i][k]=v}}
function jurusan(p){const pecah=v=>{const m=/^(.*?)(?:\+(\d+))?$/.exec(v);return{l:m[1].split(/, (?![^(]*\))/),n:+(m[2]||0)}},a=PETA_JUR[p.i]?.[p.kode];if(a)return{...pecah(a),dari:""};
 if(JURUSAN_PROFESI[p.kode])return{...pecah(JURUSAN_PROFESI[p.kode]),dari:"",u:"Syarat umum untuk profesi ini."};
 const sp=/^DS /.test(p.kode)?"Dokter Spesialis "+p.kode.slice(3):/^SB /.test(p.kode)?"Dokter Subspesialis "+p.kode.slice(3):/^Dokter Gigi Spesialis/.test(p.kode)?p.kode:"";if(sp)return{l:[sp],n:0,dari:"",u:"Sesuai bidang spesialisasinya."};
 if(/^GR /.test(p.kode))return{l:["S-1/D-IV yang sesuai mata pelajaran"],n:0,dari:"",u:"Rekap hanya menyebut sesuai persyaratan jabatan."};
 for(const i in PETA_JUR)if(PETA_JUR[i][p.kode])return{...pecah(PETA_JUR[i][p.kode]),dari:INSTANSI.find(x=>x.id===i).s};return null}
const golJab=k=>/ AP$/.test(k)?"AP":/ TR$/.test(k)?"TR":/^GR /.test(k)?"GR":/^DS /.test(k)?"DS":/^SB /.test(k)?"SB":"";
function gajiPos(p){const a=GAJI_ATUR[p.i];if(!a)return null;const v=a[p.kode]||a[golJab(p.kode)]||(/ (AP|TR)$/.test(p.kode)?null:a[p.j])||a["*"];return v?"Rp"+v+" juta":null}
const tugasPos=p=>TUGAS.find(t=>p.n.startsWith(t[0]))||null;

/* syarat yang berbeda menurut jabatan */
function ipkPos(p){const i=p.i,S=p.j==="S",r={kemenhut:S?"Rata-rata ijazah minimal 7,00":p.j==="2"?"3,25":"3,00",kementan:S?"Rata-rata ijazah minimal 7,50":p.j==="2"?"3,25":"3,00",kemenkeu:S?"Rata-rata ijazah minimal 7,00":"3,00",kemendikdasmen:/^GR /.test(p.kode)?"3,25":"3,00",kemdiktisaintek:/^Dosen/.test(p.kode)?"3,00":"2,80",ma:/^Analis Perkara/.test(p.kode)?"3,00":"2,75"}[i];return S&&!/ijazah/.test(r||"")?null:r||CATATAN_I[i]?.ipk}
function tinggiPos(p){const k=p.kode,s=v=>v+" cm (putra/putri)";switch(p.i){case"kemenhut":return/^(Polisi Kehutanan|Manggala)/.test(k)?s(/ PM$/.test(k)?"162/158":"165/160"):null;case"kkp":return/Kapal/.test(k)?"Minimal 160 cm":null;case"kemenimipas":return s(p.j==="S"?"168/160":"160/155");case"ma":return/^Pengadministrasi/.test(k)?s("165/158"):null;case"kemenkeu":return/^Petugas Lalu/.test(k)?s("165/157"):/Kapal/.test(k)?"Putra 163 cm":null;case"kejaksaan":return s("160/155")}return null}
const syaratLain=p=>(SYARAT[p.i]||"").split(/(?<=\.) /).filter(k=>k&&!/^(IPK|Ikatan|Usia|Tinggi|Jaksa|Tidak pindah|Bersedia)/.test(k)&&(!/^(Pengadministrasi|Widyaiswara)/.test(k)||p.n.startsWith(k.split(" ")[0]))).join(" ");
function inggrisPos(p,umum){const k=p.kode;switch(p.i){
 case"kemdiktisaintek":return/^Dosen/.test(k)?null:(/^GR /.test(k)?"":"Penempatan SMA Unggul Garuda Baru: ")+"IELTS 5,5, TOEFL iBT 51, atau PTE 45,4";
 case"kemenag":return/^Dosen/.test(k)?"Formasi UIII: TOEFL ITP 600 atau IELTS 7,0":null;
 case"ma":return/^Analis Perkara/.test(k)?"TOEFL ITP 475 atau IELTS 5,0":/^Pengadministrasi/.test(k)?null:"TOEFL ITP 450 atau IELTS 5,0";
 case"kkp":return/^Analis Kerja Sama/.test(k)?"TOEFL ITP 500 atau IELTS 5,5":/^Penerjemah/.test(k)?"TOEFL ITP 550 atau IELTS 6":null;
 case"kejaksaan":return p.j==="S"?null:p.j==="3"?"TOEFL PBT 400 atau IELTS 4,5":"TOEFL PBT 450 atau IELTS 5,0";
 case"kemlu":return/^Diplomat/.test(k)?"TOEFL PBT 550 atau IELTS 6,5":"TOEFL PBT 475 atau IELTS 4,5"}return umum}
