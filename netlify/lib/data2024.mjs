/* Data hasil CPNS 2024. Hanya dipakai di server, tidak ikut terbit ke publik.
   skd.med = nilai tengah skor SKD terakhir yang lolos ke SKB, r24 = pelamar lolos administrasi per formasi
   JABATAN.A: skor terakhir yang lolos ke SKB. JABATAN.B: [kuota, peserta SKD, lolos ambang batas, SKD terendah lulus akhir, SKB terendah lulus akhir] */
export const LALU={
kemenhut:{"r24":10.1,"skd":{"min":287,"med":366,"max":455,"sebar":[294,559,165,1],"asal":"KLHK"},"ref":[["Widyaiswara Ahli Pertama",430],["Statistisi Ahli Pertama",423],["Petugas Pengaman Hutan dan Hasil Hutan",423]]},
kemenkes:{"r24":7.52,"skd":{"min":290,"med":372,"max":474,"sebar":[382,895,350,8]},"ref":[["Operator Layanan Kesehatan",423],["Dokter Gigi Ahli Pertama",415],["Pengelola Pengadaan Barang/Jasa",406]]},
kemenimipas:{"r24":48.6,"skd":{"min":286,"med":365,"max":427,"sebar":[57,112,22,0],"asal":"Kemenkumham","catatan":"Sebagian angka berasal dari rekap integrasi SKD dan SKB."},"ref":[]},
kemdiktisaintek:{"r24":5.33,"skd":{"min":288,"med":370,"max":484,"sebar":[1256,3303,1008,21],"asal":"Kemendikbudristek","catatan":"Angka berasal dari rekap integrasi, jadi bisa sedikit lebih tinggi daripada skor SKD murni."},"ref":[["Analis Kebijakan Ahli Pertama",410],["Pranata Laboratorium Pendidikan (Kimia)",385],["Dosen Asisten Ahli (Teknik Mesin)",369],["Dosen Lektor (Hukum)",364]]},
bps:{"r24":17.6,"skd":{"min":295,"med":370,"max":437,"sebar":[33,80,17,0]},"ref":[["Apoteker",424],["Auditor Ahli Pertama",405],["Asesor SDM Aparatur",395],["Arsiparis Ahli Pertama",380]]},
kemenag:{"r24":15.8,"skd":{"min":286,"med":360,"max":452,"sebar":[997,1476,305,2]},"ref":[["Guru Kelas Ahli Pertama",384],["Dosen Asisten Ahli PAI",367],["Pranata Komputer Ahli Pertama",340],["Penghulu Ahli Pertama",325]]},
ma:{"r24":4.67,"skd":{"min":313,"med":358,"max":438,"sebar":[11,15,4,0]},"ref":[["Pengembang Teknologi Pembelajaran",438],["Dokter Gigi Ahli Pertama",406],["Auditor Ahli Pertama",399],["Analis Perkara Peradilan",389]]},
kemendikdasmen:{"r24":5.33,"skd":{"min":288,"med":370,"max":484,"sebar":[1256,3303,1008,21],"asal":"Kemendikbudristek","catatan":"Angka berasal dari rekap integrasi, jadi bisa sedikit lebih tinggi daripada skor SKD murni."},"ref":[["Pengembang Kurikulum Ahli Pertama",416],["Analis Kebijakan Ahli Pertama",410]]},
kementan:{"r24":21.7,"skd":{"min":294,"med":376,"max":460,"sebar":[143,339,161,4],"catatan":"Angka 2024 berasal dari laporan media dan belum dicocokkan dengan pengumuman resmi."},"ref":[["Analis Kebijakan Ahli Pertama",433],["Penerjemah Bahasa Inggris",432],["Metrolog",425],["Analis Pasar Hasil Pertanian",423]]},
kkp:{"r24":39.7,"skd":{"min":326,"med":404,"max":439,"sebar":[1,3,5,0],"jenis":"contoh","catatan":"Hanya dari 9 jabatan contoh, memakai skor SKD terendah peserta yang lulus akhir. Bukan sebaran seluruh formasi."},"ref":[["Pembina Mutu Hasil Kelautan dan Perikanan",439,69.4],["Statistisi Ahli Pertama",429,61.6],["Pengelola Pengadaan Barang/Jasa",429,74.8],["Pranata Komputer Ahli Pertama",413,63.6],["Pranata Hubungan Masyarakat",404,68.5],["Auditor Ahli Pertama",388,63.2],["Auditor Terampil",387,68.4],["Analis SDM Aparatur",376,72.4],["Kelasi Kapal Kelas II",326,55.2]]},
bpkp:{"r24":37.6,"skd":{"min":308,"med":398,"max":450,"lt400":0.5714285714285714},"ref":[]},
kemenkeu:{"r24":25.2,"skd":{"min":290,"med":389,"max":440,"lt400":0.5517241379310345},"ref":[]},
kejaksaan:{"r24":5.22,"skd":{"min":286,"med":324,"max":412,"lt400":0.9545454545454546},"ref":[]},
bgn:{"r24":null,"skd":null,"ref":[]},
kemenkum:{"r24":48.6,"skd":{"min":286,"med":365,"max":427,"sebar":[57,112,22,0],"asal":"Kemenkumham","catatan":"Sebagian angka berasal dari rekap integrasi SKD dan SKB."},"ref":[]},
kemendukbangga:{"r24":23.4,"skd":{"min":302,"med":361,"max":455,"sebar":[101,209,27,2],"asal":"BKKBN"},"ref":[["Asesor SDM Aparatur",406],["Pengelola Pengadaan Barang/Jasa",403],["Statistisi Ahli Pertama",398],["Perancang Peraturan",389]]},
kemenham:{"r24":48.6,"skd":{"min":286,"med":365,"max":427,"sebar":[57,112,22,0],"asal":"Kemenkumham","catatan":"Sebagian angka berasal dari rekap integrasi SKD dan SKB."},"ref":[]},
kemenkop:{"r24":48.9,"skd":{"min":288,"med":372,"max":439,"sebar":[15,29,14,0],"asal":"Kemenkop UKM"},"ref":[]},
bpk:{"r24":102.8,"skd":{"min":321,"med":424,"max":451,"lt400":0.24},"ref":[]},
polri:{"r24":null,"skd":null,"ref":[]},
bin:{"r24":7.47,"skd":null,"ref":[]},
kemlu:{"r24":27,"skd":{"min":328,"med":405,"max":441,"sebar":[3,5,9,0]},"ref":[["Diplomat Ahli Pertama",408],["Auditor Ahli Pertama",383]]},
bssn:{"r24":14.9,"skd":{"min":313,"med":359,"max":437,"sebar":[10,20,3,0]},"ref":[["Sandiman",436],["Penerjemah Bahasa Jepang",403],["Perencana Ahli Pertama",398]]},
kemenpora:{"r24":null,"skd":null,"ref":[]}
};
export const JABATAN={
kemenhut:{"A":{"Widyaiswara AP":430,"Statistisi AP":423,"Analis Standardisasi AP":425,"Analis Kerja Sama AP":423},"B":{"Pelatih dan Perawat Satwa Liar":[70,5021,1043,336,73],"Pengelola Pengadaan Barang/Jasa AP":[32,2117,760,408,77],"Pengendali Ekosistem Hutan AP":[79,2104,1006,328,36],"Pranata Komputer AP":[96,1481,621,347,39],"Penyuluh Kehutanan AP":[61,1242,508,335,38],"Pengendali Ekosistem Hutan PM":[230,1205,343,313,35],"Polisi Kehutanan PM":[713,977,298,311,41.4],"Polisi Kehutanan AP":[200,945,265,319,38.9]}},
kemenkes:{"A":{"Dokter Gigi AP":415,"DS Bedah Anak":417,"DS Bedah Saraf":408,"DS Patologi Anatomi":406,"Widyaiswara AP":423,"Pengelola Pengadaan Barang/Jasa AP":406}},
kemdiktisaintek:{"A":{"Dosen Asisten Ahli":369,"Dosen Lektor":364,"Pranata Laboratorium Pendidikan AP":385,"Pranata Laboratorium Pendidikan TR":370,"Arsiparis TR":373,"Analis Kebijakan AP":410}},
kemendikdasmen:{"A":{"Ilustrator Buku":427,"Editor Buku":426,"Pengembang Kurikulum AP":416,"Analis Kebijakan AP":410,"Arsiparis TR":373,"Pranata Laboratorium Pendidikan AP":385,"Pranata Laboratorium Pendidikan TR":370}},
bps:{"A":{"Auditor AP":405,"Asesor SDM Aparatur AP":395,"Arsiparis AP":380,"Asisten Apoteker TR":390}},
kemenag:{"A":{"Dosen Asisten Ahli":367,"Pengelola Pengadaan Barang/Jasa AP":365,"Pranata Komputer AP":340,"GR Bimbingan Konseling":338,"GR Penjasorkes":329,"GR Kelas SD":384,"GR Seni Budaya":331,"Pranata Hubungan Masyarakat AP":354}},
ma:{"A":{"Analis Perkara Peradilan":389,"Dokter Gigi AP":406,"Widyaiswara AP":403,"Auditor AP":399,"Pengembang Teknologi Pembelajaran AP":438}},
kementan:{"A":{"Analis Kebijakan AP":433,"Penerjemah Bahasa Inggris AP":432,"Pemeriksa Perlindungan Varietas Tanaman AP":428,"Pengembang Teknologi Pembelajaran AP":423,"Analis Pasar Hasil Pertanian AP":423},"B":{"Analis Kebijakan AP":[9,1393,704,382,61],"Pengembang Teknologi Pembelajaran AP":[14,2649,1332,387,46],"Pengawas Benih Tanaman AP":[41,2337,1062,347,51],"Pranata Laboratorium Pendidikan AP":[31,1942,828,350,49],"Perencana AP":[54,1622,593,334,42],"Penata Kelola Sistem dan Teknologi Informasi":[77,1598,507,341,50],"Analis Standardisasi AP":[126,3753,2016,352,35],"Pengawas Mutu Hasil Pertanian AP":[39,1358,575,357,46],"Pengelola Pengadaan Barang/Jasa AP":[22,1081,462,413,79],"Analis Pengelolaan Keuangan APBN AP":[47,544,222,335,28]}},
kkp:{"B":{"Pembina Mutu Hasil Kelautan dan Perikanan AP":[2,148,58,439,69.4],"Statistisi AP":[2,21,16,429,61.6],"Pengelola Pengadaan Barang/Jasa AP":[1,147,44,429,74.8],"Pranata Komputer AP":[2,71,13,413,63.6],"Pranata Hubungan Masyarakat AP":[1,116,21,404,68.5],"Auditor AP":[1,58,11,388,63.2],"Auditor TR":[1,12,3,387,68.4],"Analis SDM Aparatur AP":[1,93,14,376,72.4],"Kelasi Kapal Kelas II":[7,12,1,326,55.2]}},
kemendukbangga:{"A":{"Asesor SDM Aparatur AP":406,"Pengelola Pengadaan Barang/Jasa AP":403,"Statistisi AP":398,"Auditor AP":396,"Perancang Peraturan Perundang-undangan AP":389}},
kemlu:{"A":{"Diplomat AP":408,"Auditor AP":383}},
bssn:{"A":{"Penerjemah Bahasa Jepang AP":403,"Perencana AP":398}}
};
/* hanya diketahui skor SKD terendah yang lulus akhir */
export const AKHIR={"kemenhut":{"Polisi Kehutanan TR":329},"kementan":{"Penyuluh Pertanian AP":367}};
