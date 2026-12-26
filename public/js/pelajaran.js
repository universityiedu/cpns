/* Halaman materi: daftar per topik dan halaman baca. Diunduh saat materi dibuka pertama kali. */
const KLP=[["TWK","twk","Tes wawasan kebangsaan"],["TIU","tiu","Tes inteligensia umum"],["TKP","tkp","Tes karakteristik pribadi"],["SKB","gedung","Seleksi kompetensi bidang"]];
const NMT=t=>TOPIK[t]?.[1],topikM=m=>m.latih||(TOPIK[m.id]?m.id:""),LAIN={TKP:"Strategi dan kumpulan kasus",SKB:"Strategi dan persiapan tes"};
const GBT={nasionalisme:"gedung",integritas:"l-kunci",belanegara:"twk",pilar:"artikel",bahasa:"l-baca",verbal:"l-cari",numerik:"tiu",figural:"l-latih",layanan:"l-antre",jejaring:"tkp",budaya:"orang",tik:"l-isi",profesional:"l-berkas",radikal:"l-syarat",asn:"l-akun",publik:"l-antre",keuangan:"l-skor",administrasi:"l-berkas"};
let dibaca=ambil("dibaca",[]);const sudah=id=>dibaca.includes(id);
/* topik satu kelompok sesuai urutan TOPIK, topik kosong di paling depan untuk strategi */
const susunT=t=>{const L=MATERI.filter(m=>m.tes===t),T=[...new Set(["",...Object.keys(TOPIK).filter(k=>TOPIK[k][0]===t)])];return T.map(k=>[k,L.filter(m=>topikM(m)===k||!k&&!(TOPIK[topikM(m)]?.[0]===t))]).filter(x=>x[1].length)};

/* ---------- mengubah tulisan menjadi halaman ---------- */
const tebal=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
let SL=[];
function soalM(R,tes){const o=R.filter(x=>x[0]==="+").map((x,i)=>{const m=/^\+(\d)? ?(.+)$/.exec(x);return{h:esc(m[2]),v:m[1]?+m[1]:i}}),x=R.find(x=>x.startsWith("= "))?.slice(2)||"";if(tes!=="TKP"){const k=HR.indexOf(/Jawabannya ([A-E])/.exec(x)?.[1]);o.forEach((p,i)=>p.v=i===k?5:0)}return{q:{t:"",tes,s:esc(R[0]),g:"",x:tebal(x),o},j:null}}
const tempatS=s=>`<div class="sm" data-sm="${SL.push(s)-1}"></div>`;
function tubuhM(teks,tes,polos){let H="",B=teks.split("\n"),i=0;const ambilB=f=>{const o=[];while(i<B.length&&f(B[i]))o.push(B[i++]);return o};
 while(i<B.length){const b=B[i];
  if(b.startsWith("# ")){H+=`<h2>${tebal(b.slice(2))}</h2>`;i++}
  else if(b.startsWith("- "))H+=`<ul>${ambilB(x=>x.startsWith("- ")).map(x=>`<li>${tebal(x.slice(2))}</li>`).join("")}</ul>`;
  else if(/^\d+\. /.test(b))H+=`<ol>${ambilB(x=>/^\d+\. /.test(x)).map(x=>`<li>${tebal(x.replace(/^\d+\. /,""))}</li>`).join("")}</ol>`;
  else if(b[0]==="|"){const R=ambilB(x=>x[0]==="|").map(x=>x.slice(1,-1).split("|").map(c=>tebal(c.trim())));H+=polos?`<ul>${R.slice(1).map(r=>`<li>${r.length<3?r.filter(Boolean).join(": "):r.map((c,k)=>k?`${R[0][k]}: ${c}`:`<b>${c}</b>`).join(". ")}</li>`).join("")}</ul>`:`<div class="tb tb${R[0].length}"><table><thead><tr>${R[0].map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${R.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
  else if(b.startsWith("! ")){H+=polos?`<p><b>Ingat:</b> ${tebal(b.slice(2))}</p>`:`<div class="ig"><img src="assets/l-lampu.webp" alt="" width="300" height="300"><p>${tebal(b.slice(2))}</p></div>`;i++}
  else if(b.startsWith("? ")){const R=[b.slice(2)];i++;R.push(...ambilB(x=>/^(\+|= )/.test(x)));if(!polos)H+=tempatS(soalM(R,tes))}
  else if(b==="%figural"){i++;if(!polos)H+=tempatS({q:siap(bikinFig(1)[0]),j:null})}
  else{H+=`<p>${tebal(b)}</p>`;i++}}
 return H}
/* isi untuk penyunting admin: tabel menjadi daftar, contoh soal tetap diambil dari sini saat tampil */
window.isiSunting=id=>PLJ[id]?tubuhM(PLJ[id],"",true):"";
const soalBawaan=(id,tes)=>PLJ[id]?PLJ[id].split(/^\? /m).slice(1).map(x=>tempatS(soalM(x.split("\n").filter((r,i)=>!i||/^(\+|= )/.test(r)),tes))).join(""):"";

/* ---------- soal di dalam bacaan ---------- */
function gambarS(e){const s=SL[+e.dataset.sm],q=s.q,buka=s.j!=null;e.innerHTML=`<h3>${s.n||"Contoh soal"}</h3>${isiSoal(q)}${opsi(q,s.j,buka)}${buka?`<div class="bahas" role="status"><p><b>${q.tes==="TKP"?`Pilihanmu bernilai ${q.o[s.j].v}. `:q.o[s.j].v?"Benar. ":"Belum tepat. "}</b>${q.x||"Pilihan bernilai 5 bertindak langsung, menyelesaikan akar masalah, dan tetap menghormati semua pihak."}</p></div>`:""}`}
/* tiga soal lain dari kumpulan soal topik yang sama */
const tigaS=t=>(t==="numerik"?bikinNum(3):t==="figural"?bikinFig(3):acak([...TWK,...VERBAL,...TKP,...SKB].filter(q=>q[0]===t)).slice(0,3)).map(siap);

/* ---------- daftar ----------
   Halaman utama: satu petak bergambar per topik. Halaman subtes: satu kartu per topik berisi semua materinya */
const gbrT=(tp,k,g)=>GBT[tp]||(k==="TKP"?"l-lampu":k==="SKB"?"l-target":g);
let tujuT="";
function daftarM(t){const J=KLP.filter(k=>!t||k[0]===t),V=$("#v-materi"),A=MATERI.filter(m=>!t||m.tes===t),n=A.length,b=A.filter(m=>sudah(m.id)).length,mn=A.filter(m=>!sudah(m.id)).reduce((a,m)=>a+m.m,0),nx=J.flatMap(k=>susunT(k[0])).flatMap(x=>x[1]).find(m=>!sudah(m.id));
 const st=angkaF([["materi",n,t?`materi ${t}`:"materi SKD dan SKB"],["siap",b,"sudah dibaca"],["tryout",mn?mn+" menit":"Tuntas","sisa waktu baca"],["l-lampu",J.reduce((a,k)=>a+susunT(k[0]).filter(x=>x[1].length).length,0),"topik"]]);
 const petak=([k,g,nm])=>{const T=susunT(k).filter(x=>x[1].length),L=T.flatMap(x=>x[1]),d=L.filter(m=>sudah(m.id)).length;if(!L.length)return"";return`<section class="mt-s mt-${g}"><header><img src="assets/${g}.webp" alt="" width="300" height="300"><div><h2>${k}</h2><p>${nm}</p></div>${GR.cincin(d/L.length*100,`${d}/${L.length}`)}<a class="btn putih kc" href="#materi-klp-${k.toLowerCase()}">Buka semua</a></header><div class="mt-p">${T.map(([tp,M])=>{const x=M.filter(m=>sudah(m.id)).length;return`<a href="#materi-klp-${k.toLowerCase()}" data-tj="${tp||"lain"}"><img src="assets/${gbrT(tp,k,g)}.webp" alt="" loading="lazy"><b>${tp?NMT(tp):LAIN[k]||"Bacaan lain"}</b><span>${M.length} materi</span><i><u style="width:${x/M.length*100}%"></u></i></a>`}).join("")}</div></section>`};
 const kartu=([k,g])=>`<div class="mt-k">${susunT(k).filter(x=>x[1].length).map(([tp,M])=>`<section id="tp-${tp||"lain"}" class="mt-${g}"><header><img src="assets/${gbrT(tp,k,g)}.webp" alt="" loading="lazy"><div><h2>${tp?NMT(tp):LAIN[k]||"Bacaan lain"}</h2><p>${M.filter(m=>sudah(m.id)).length} dari ${M.length} dibaca</p></div>${tp&&k!=="SKB"?`<button class="btn putih kc" data-lat="${tp}">Latih</button>`:""}</header><ol>${M.map(m=>`<li><a href="#materi-${m.id}"${sudah(m.id)?' class="sd"':""}><i></i><span><b>${m.j}</b><small>${m.k||""}</small></span><em>${m.m} mnt</em></a></li>`).join("")}</ol></section>`).join("")}</div>`;
 V.innerHTML=kepalaF({j:t?`Materi ${t}`:"Materi",p:t?`${n} materi, dikelompokkan per topik. Setiap materi punya contoh soal.`:"Pilih topik, baca, lalu langsung coba soalnya.",g:"o-belajar",w:760,h:430,k:"hf-b",balik:`<a class="balik" href="${t?"#materi":"#belajar"}">${t?"Semua materi":"Belajar"}</a>`,isi:nx?`<div class="baris"><a class="btn mag" href="#materi-${nx.id}">${b?"Lanjutkan membaca":"Mulai dari yang pertama"}</a></div>`:""}).replace('<div class="w hf-s"></div>',`<div class="w hf-s">${st}</div>`)+`<div class="w blok">${t?`<div class="pl2 pl-t">${KLP.map(([k])=>`<a href="#materi-klp-${k.toLowerCase()}"${k===t?' aria-current="true"':""}>${k}</a>`).join("")}</div>`:""}${J.map(t?kartu:petak).join("")}</div>`;
 if(t&&tujuT){const id=tujuT;tujuT="";requestAnimationFrame(()=>requestAnimationFrame(()=>$("#tp-"+id)?.scrollIntoView({block:"start"})))}}
$("#v-materi").addEventListener("click",e=>{const a=e.target.closest("[data-tj]");if(a)tujuT=a.dataset.tj});

/* ---------- halaman baca ---------- */
function bacaM(m){SL=[];const V=$("#v-materi"),tp=topikM(m),T=susunT(m.tes),L=T.flatMap(x=>x[1]),i=L.indexOf(m),S=(T.find(x=>x[1].includes(m))||[0,[]])[1],g=KLP.find(k=>k[0]===m.tes)[1],lama=L[i-1],baru=L[i+1],Q=tp&&TOPIK[tp]?tigaS(tp):[];
 const tubuh=m.b!=null?m.b+soalBawaan(m.id,m.tes):tubuhM(PLJ[m.id]||"",m.tes);
 V.innerHTML=`<div class="hf hf-b hf-m"><div class="w hf-w"><div class="hf-t"><a class="balik" href="#materi-klp-${m.tes.toLowerCase()}">Materi ${m.tes}</a><h1>${m.j}</h1><ul class="hs-l"><li>${tp?NMT(tp):m.tes}</li><li>${m.m} menit baca</li><li>Bagian ${i+1} dari ${L.length}</li></ul></div><img class="hf-g" src="assets/${gbrT(tp,m.tes,g)}.webp" alt="" width="300" height="300"></div></div>
 <div class="w bm"><article class="bc">${tubuh}<div id="bm-a"></div>${Q.length?`<h2>Tiga soal lagi untuk topik ini</h2>${Q.map((q,k)=>tempatS({q,j:null,n:"Soal "+(k+1),catat:1})).join("")}`:""}
 <div class="bm-n">${lama?`<a href="#materi-${lama.id}"><small>Sebelumnya</small>${lama.j}</a>`:"<span></span>"}${baru?`<a class="mj" href="#materi-${baru.id}"><small>Berikutnya</small>${baru.j}</a>`:`<a class="mj" href="#tryout"><small>Materi ${m.tes} selesai</small>Uji di tryout</a>`}</div>
 <div class="baris">${tp&&m.tes!=="SKB"?`<button class="btn biru" data-lat="${tp}">Latihan 10 soal ${NMT(tp)}</button>`:m.tes!=="SKB"?`<button class="btn biru" data-lat="${m.tes}">Latihan 10 soal ${m.tes}</button>`:'<button class="btn biru" data-skbm>Latihan 10 soal SKB</button>'}</div></article>
 <aside class="bm-s"><h2>${tp?NMT(tp):LAIN[m.tes]||"Bacaan lain"}</h2>${S.map(x=>`<a href="#materi-${x.id}"${x===m?' aria-current="page"':sudah(x.id)?' class="sd"':""}>${x.j}</a>`).join("")}</aside></div>`;
 V.querySelectorAll("[data-sm]").forEach(gambarS);
 const a=$("#bm-a");if(a&&"IntersectionObserver"in window){const o=new IntersectionObserver(E=>{if(E.some(e=>e.isIntersecting)){o.disconnect();if(!sudah(m.id)){dibaca=[...dibaca,m.id].slice(-300);simpan("dibaca",dibaca)}}});o.observe(a)}}
$("#v-materi").addEventListener("click",e=>{if(e.target.closest("[data-skbm]"))return latKhusus(acak(SKB).slice(0,10).map(siap),"SKB dasar");const b=e.target.closest("[data-o]"),k=b?.closest("[data-sm]");if(!k)return;const s=SL[+k.dataset.sm];if(s.j!=null)return;s.j=+b.dataset.o;if(s.catat)catat(s.q,s.q.o[s.j].v);gambarS(k);if(s.q.o[s.j].v===5)letus(k.querySelector(".op .ya"))});
window.bukaMateri=id=>{dibaca=ambil("dibaca",[]);const k=/^klp-(\w+)$/.exec(id||""),t=k&&KLP.find(x=>x[0].toLowerCase()===k[1])?.[0],m=id&&!k&&MATERI.find(x=>x.id===id);m?bacaM(m):daftarM(t)};

/* ---------- isi ----------
   Cara menulis: "# judul", "- butir", "1. langkah", "| kolom | kolom |", "! catatan", "? soal" diikuti lima baris "+pilihan" (TKP: "+5 pilihan") dan "= pembahasan" */
var PLJ={
"nasionalisme":`Soal nasionalisme di SKD jarang menanyakan definisi. Yang diuji adalah sikap: apa yang kamu lakukan ketika kepentingan bangsa berhadapan dengan kepentingan pribadi, kelompok, atau pengaruh dari luar.
# Tiga unsur yang harus ada
- **Cinta tanah air**: bangga memakai karya bangsa, menjaga nama baik negara, merawat lingkungan.
- **Persatuan di atas golongan**: suku, agama, dan daerah boleh berbeda, tetapi kepentingan bersama didahulukan.
- **Terbuka dan setara**: bekerja sama dengan bangsa lain tanpa merasa rendah dan tanpa merendahkan.
# Bedakan empat istilah ini
| Istilah | Artinya | Contoh sikap |
| Nasionalisme | Mencintai bangsa sendiri dan menghormati bangsa lain | Memilih produk lokal yang mutunya setara |
| Patriotisme | Rela berkorban untuk bangsa | Bertugas di daerah terpencil sampai masa tugas selesai |
| Chauvinisme | Menganggap bangsa sendiri paling unggul | Menghina budaya negara lain |
| Primordialisme | Mengutamakan asal-usul | Hanya merekrut orang sedaerah |
# Cara menjawab soal sikap
1. Coret pilihan yang menolak semua hal asing. Itu chauvinisme.
2. Coret pilihan yang membiarkan atau menunggu orang lain bertindak.
3. Pilih yang melakukan tindakan nyata, bisa dikerjakan, dan menjaga persatuan.
? Produk kerajinan daerahmu kalah laku dibanding barang impor. Sikap yang paling mencerminkan nasionalisme adalah …
+ membantu perajin memperbaiki mutu dan memasarkannya secara daring
+ melarang toko menjual barang impor
+ membeli produk lokal saat ada pameran
+ menunggu pemerintah menaikkan pajak impor
+ menerima keadaan karena itu selera pasar
= Jawabannya A. Pilihan itu bertindak nyata dan membuat produk bangsa mampu bersaing. Pilihan B melanggar hak orang lain, C hanya sesekali, D dan E pasif.
! Kalau dua pilihan sama-sama baik, pilih yang dampaknya paling luas dan bertahan lama.`,

"pergerakan":`Sebelum 1908 perlawanan terhadap penjajah bersifat kedaerahan dan bergantung pada satu tokoh. Setelah 1908 perjuangan berubah: memakai organisasi, pendidikan, dan cita-cita satu bangsa.
# Garis waktu yang perlu dihafal
| Tahun | Peristiwa | Kata kunci |
| 1908 | Budi Utomo berdiri 20 Mei | Soetomo, pelajar STOVIA, gagasan Wahidin Soedirohoesodo |
| 1912 | Sarekat Islam | H.O.S. Tjokroaminoto, berbasis pedagang dan rakyat |
| 1912 | Indische Partij | Tiga Serangkai, partai politik pertama yang menuntut kemerdekaan |
| 1922 | Taman Siswa | Ki Hajar Dewantara, Yogyakarta |
| 1925 | Manifesto Politik | Perhimpunan Indonesia di Belanda |
| 1927 | PNI | Soekarno, Bandung |
| 1928 | Kongres Pemuda II | Sumpah Pemuda, 28 Oktober |
# Tiga Serangkai
Douwes Dekker, Cipto Mangunkusumo, dan Suwardi Suryaningrat. Suwardi kemudian dikenal sebagai Ki Hajar Dewantara. Tulisannya "Seandainya Aku Seorang Belanda" mengkritik pesta kemerdekaan Belanda di tanah jajahan.
# Isi Sumpah Pemuda
Bertumpah darah satu, tanah Indonesia. Berbangsa satu, bangsa Indonesia. Menjunjung bahasa persatuan, bahasa Indonesia. Lagu "Indonesia Raya" karya W.R. Supratman pertama kali diperdengarkan di kongres ini.
# Kenapa penting untuk soal kasus
Soal sering bertanya makna, bukan tanggal. Budi Utomo berarti lahirnya kesadaran berorganisasi. Sumpah Pemuda berarti persatuan di atas kedaerahan.
? Makna Sumpah Pemuda bagi aparatur negara yang ditempatkan jauh dari daerah asalnya adalah …
+ mempertahankan kebiasaan daerah asal di tempat baru
+ hanya memakai bahasa daerah setempat
+ meminta pindah setelah dua tahun
+ bekerja untuk Indonesia di mana pun ditempatkan dan menghargai budaya setempat
+ bergaul dengan rekan sedaerah
= Jawabannya D. Inti Sumpah Pemuda adalah satu tanah air, satu bangsa, dan satu bahasa persatuan tanpa menghapus keragaman.`,

"kemerdekaan":`Dua badan ini paling sering tertukar. BPUPKI menyelidiki dan merancang. PPKI mengesahkan dan menjalankan.
# BPUPKI
- Ketua: Radjiman Wedyodiningrat. Dilantik 28 Mei 1945.
- **Sidang pertama, 29 Mei sampai 1 Juni 1945**: membahas dasar negara. Soekarno mengusulkan nama Pancasila pada 1 Juni.
- **Panitia Sembilan, 22 Juni 1945**: menghasilkan Piagam Jakarta, rancangan pembukaan undang-undang dasar.
- **Sidang kedua, Juli 1945**: membahas rancangan undang-undang dasar, bentuk negara, dan wilayah.
# PPKI
Dibentuk 7 Agustus 1945. Ketuanya Soekarno dan wakilnya Mohammad Hatta.
| Tanggal | Hasil sidang |
| 18 Agustus 1945 | Mengesahkan UUD 1945, memilih Presiden dan Wakil Presiden, membentuk Komite Nasional untuk membantu Presiden |
| 19 Agustus 1945 | Membagi wilayah menjadi 8 provinsi dan membentuk kementerian |
| 22 Agustus 1945 | Membentuk Komite Nasional Indonesia Pusat, Partai Nasional Indonesia, dan Badan Keamanan Rakyat |
# Perubahan Piagam Jakarta
Pada 18 Agustus, rumusan sila pertama diubah menjadi "Ketuhanan Yang Maha Esa" setelah Hatta berbicara dengan tokoh-tokoh Islam. Peristiwa ini sering dipakai sebagai contoh musyawarah dan mendahulukan persatuan.
? Badan yang mengesahkan Undang-Undang Dasar 1945 adalah …
+ BPUPKI
+ Panitia Sembilan
+ MPRS
+ KNIP
+ PPKI
= Jawabannya E. BPUPKI hanya menyiapkan rancangannya. Pengesahannya dilakukan PPKI pada 18 Agustus 1945, sehari setelah proklamasi.
! BPUPKI menghasilkan rancangan, PPKI menghasilkan keputusan.`,

"proklamasi":`# Menjelang 17 Agustus 1945
- 6 dan 9 Agustus: Hiroshima dan Nagasaki dibom, Jepang di ambang kalah.
- 16 Agustus: golongan muda membawa Soekarno dan Hatta ke Rengasdengklok supaya proklamasi tidak menunggu Jepang.
- Malam harinya teks dirumuskan di rumah Laksamana Maeda. Diketik oleh Sayuti Melik.
- 17 Agustus: dibacakan di Jalan Pegangsaan Timur 56, Jakarta.
# Perjuangan bersenjata dan perundingan
| Waktu | Peristiwa | Yang perlu diingat |
| 10 November 1945 | Pertempuran Surabaya | Hari Pahlawan |
| 1947 | Perjanjian Linggarjati | Belanda mengakui secara de facto Jawa, Madura, dan Sumatra |
| 21 Juli 1947 | Agresi Militer Belanda I | Masalah Indonesia dibahas PBB |
| Januari 1948 | Perjanjian Renville | Wilayah Republik makin sempit |
| 19 Desember 1948 | Agresi Militer Belanda II | PDRI di Bukittinggi, dasar Hari Bela Negara |
| 1 Maret 1949 | Serangan Umum di Yogyakarta | Menunjukkan TNI masih ada |
| Agustus–November 1949 | Konferensi Meja Bundar | Pengakuan kedaulatan 27 Desember 1949 |
| 17 Agustus 1950 | Kembali ke negara kesatuan | RIS berakhir |
# Pelajaran yang sering ditanya
Kemerdekaan dipertahankan dengan dua jalan sekaligus, yaitu perlawanan fisik dan diplomasi. Untuk soal sikap, padanannya adalah tegas pada prinsip tetapi tetap membuka dialog.
? Arti penting pembentukan PDRI pada Desember 1948 adalah …
+ menggantikan Soekarno sebagai presiden
+ membentuk negara baru di Sumatra
+ menjaga agar pemerintahan Republik tetap berjalan ketika pemimpinnya ditawan
+ melanjutkan perundingan Renville
+ mengakhiri perang gerilya
= Jawabannya C. Dengan PDRI di bawah Sjafruddin Prawiranegara, klaim Belanda bahwa Republik sudah tidak ada menjadi terbantah.`,

"konstitusi":`Indonesia pernah memakai tiga konstitusi. Urutannya sering muncul sebagai soal langsung.
| Masa berlaku | Konstitusi | Ciri |
| 18 Agustus 1945 – 27 Desember 1949 | UUD 1945 | Negara kesatuan |
| 27 Desember 1949 – 17 Agustus 1950 | Konstitusi RIS | Negara serikat |
| 17 Agustus 1950 – 5 Juli 1959 | UUDS 1950 | Kesatuan, kabinet parlementer |
| 5 Juli 1959 – sekarang | UUD 1945 | Diubah empat kali pada 1999–2002 |
# Peristiwa penting
- **18–24 April 1955**: Konferensi Asia Afrika di Bandung, melahirkan Dasasila Bandung.
- **1955**: pemilu pertama. September untuk DPR, Desember untuk Konstituante.
- **5 Juli 1959**: Dekrit Presiden. Isinya membubarkan Konstituante, memberlakukan kembali UUD 1945, dan membentuk MPRS serta DPAS.
- **11 Maret 1966**: Surat Perintah Sebelas Maret.
- **21 Mei 1998**: Soeharto berhenti, masa Reformasi dimulai.
# Agenda Reformasi
Mengubah UUD 1945, menghapus dwifungsi ABRI, menegakkan hukum dan memberantas korupsi, memperluas otonomi daerah, mewujudkan kebebasan pers, dan memperkuat demokrasi.
? Alasan utama keluarnya Dekrit Presiden 5 Juli 1959 adalah …
+ berakhirnya Konferensi Meja Bundar
+ kegagalan Konstituante menetapkan undang-undang dasar baru
+ permintaan negara peserta Konferensi Asia Afrika
+ hasil pemilu 1955 dibatalkan
+ pembentukan Republik Indonesia Serikat
= Jawabannya B. Konstituante bersidang sejak 1956 tetapi tidak mencapai suara yang cukup.`,

"integritas":`Integritas berarti pikiran, ucapan, dan tindakan sejalan, termasuk ketika tidak ada yang mengawasi. Di soal, integritas diuji lewat godaan kecil: titip absen, uang lelah, atau permintaan atasan yang menyimpang.
# Sembilan nilai
- **Inti**: jujur, disiplin, tanggung jawab.
- **Sikap**: adil, berani, peduli.
- **Etos kerja**: kerja keras, sederhana, mandiri.
# Kenapa orang berbuat curang
Teori segitiga kecurangan menyebut tiga sebab: tekanan, kesempatan, dan pembenaran. Pencegahannya mengikuti sebab itu.
| Sebab | Contoh | Pencegahan |
| Tekanan | Terlilit utang | Hidup sesuai kemampuan |
| Kesempatan | Kas dipegang satu orang | Pemisahan tugas dan pengawasan |
| Pembenaran | "Semua juga begitu" | Teladan pimpinan dan kode etik |
# Tangga pilihan jawaban
1. Paling rendah: ikut melakukan.
2. Diam saja karena bukan urusanmu.
3. Menolak, tetapi membiarkan orang lain.
4. Menolak dan mengingatkan.
5. Menolak, mengingatkan, dan memakai jalur resmi supaya tidak terulang.
? Rekan meminta kamu menandatangani daftar hadirnya karena ia terlambat. Kamu akan …
+ menandatangani sekali ini saja
+ melaporkannya ke media sosial kantor
+ berpura-pura tidak mendengar
+ menandatangani lalu menegurnya
+ menolak dan menyarankannya melapor ke atasan tentang keterlambatannya
= Jawabannya E. Kamu menolak ikut curang sekaligus menunjukkan cara yang benar. Pilihan B mempermalukan orang dan bukan jalur resmi.`,

"korupsi":`Dasar hukumnya UU 31/1999 yang diubah dengan UU 20/2001. Perbuatannya dikelompokkan menjadi tujuh.
# Tujuh kelompok korupsi
1. Merugikan keuangan negara
2. Suap-menyuap
3. Penggelapan dalam jabatan
4. Pemerasan
5. Perbuatan curang
6. Benturan kepentingan dalam pengadaan
7. Gratifikasi
# Bedanya suap, gratifikasi, dan pemerasan
| | Suap | Gratifikasi | Pemerasan |
| Kesepakatan | Ada sebelum atau saat pemberian | Biasanya tidak ada | Tidak ada, korban terpaksa |
| Yang memulai | Pemberi dan penerima | Pemberi | Pejabat |
| Contoh | Uang supaya izin cepat terbit | Parsel dari rekanan setelah proyek selesai | Petugas meminta uang agar berkas diproses |
# Kapan gratifikasi harus dilaporkan
Gratifikasi berarti pemberian dalam arti luas: uang, barang, diskon, komisi, tiket, penginapan, sampai pengobatan gratis. Bila berhubungan dengan jabatan dan berlawanan dengan tugas, penerima wajib melapor ke KPK paling lambat **30 hari kerja** sejak menerimanya. Lebih baik lagi, tolak sejak awal.
? Setelah berkas izinnya selesai, seorang warga meninggalkan amplop di mejamu dan langsung pergi. Kamu akan …
+ mengembalikannya, dan bila tidak bisa, melaporkannya sebagai gratifikasi
+ membagikannya kepada rekan satu ruangan
+ menyimpannya sampai warga itu kembali
+ menyumbangkannya ke tempat ibadah
+ mengambilnya karena layanannya sudah selesai
= Jawabannya A. Menyumbangkan uang itu terdengar baik, tetapi penerimaannya tetap tidak dilaporkan.
! "Layanan sudah selesai" tidak menghapus hubungan pemberian itu dengan jabatanmu.`,

"konflik":`Konflik kepentingan terjadi ketika kepentingan pribadi, keluarga, atau golongan **bisa** memengaruhi keputusan jabatan. Kata kuncinya bisa. Belum terjadi pelanggaran pun, keadaannya sudah harus dinyatakan.
# Bentuk yang sering muncul
- Keluarga ikut seleksi atau tender yang kamu nilai.
- Merangkap jabatan di lembaga yang kamu awasi.
- Memakai data atau fasilitas kantor untuk usaha pribadi.
- Menerima tawaran kerja dari pihak yang sedang kamu periksa.
# Urutan tindakan yang benar
1. Nyatakan hubungan itu secara tertulis kepada atasan.
2. Mundur dari proses penilaian atau keputusan.
3. Serahkan tugasnya kepada orang lain sesuai prosedur.
4. Jangan memberi masukan informal setelah mundur.
# Melaporkan pelanggaran
Sampaikan lewat kanal resmi: atasan, unit pengawasan internal, atau sistem pelaporan pelanggaran. Sertakan fakta, waktu, dan bukti. Jangan menyebarkannya ke media sosial, karena bisa merusak pemeriksaan dan nama orang yang belum tentu bersalah.
? Kamu anggota panitia pengadaan. Salah satu peserta adalah perusahaan milik sepupumu dan penawarannya paling baik. Kamu akan …
+ tetap menilai secara objektif tanpa memberi tahu siapa pun
+ menggugurkan perusahaan itu supaya tidak dicurigai
+ meminta sepupumu menurunkan harga
+ menyatakan hubungan keluarga itu dan mundur dari penilaian
+ memberi nilai tertinggi karena memang paling baik
= Jawabannya D. Pilihan A terdengar jujur, tetapi orang lain tidak bisa mempercayai hasilnya. Pilihan B merugikan peserta yang memenuhi syarat.`,

"belanegara":`Bela negara bukan hanya angkat senjata. Menurut UUD 1945 Pasal 27 ayat (3), setiap warga negara **berhak dan wajib** ikut serta dalam upaya pembelaan negara.
# Lima nilai dasar
| Nilai | Contoh perbuatan |
| Cinta tanah air | Menjaga lingkungan, memakai produk dalam negeri |
| Sadar berbangsa dan bernegara | Memilih dalam pemilu, taat hukum dan pajak |
| Setia kepada Pancasila sebagai ideologi negara | Menolak ajakan mengganti dasar negara |
| Rela berkorban untuk bangsa dan negara | Menjadi relawan bencana |
| Kemampuan awal bela negara | Menjaga kesehatan, menguasai keahlian, tahan menghadapi kesulitan |
# Bedakan dua pasal
- **Pasal 27 ayat (3)**: pembelaan negara. Sifatnya luas.
- **Pasal 30 ayat (1)**: pertahanan dan keamanan negara. TNI dan Polri menjadi kekuatan utama, rakyat menjadi kekuatan pendukung.
# Hari Bela Negara
Diperingati setiap **19 Desember**, mengenang terbentuknya Pemerintahan Darurat Republik Indonesia di Bukittinggi tahun 1948.
? Di grup keluarga beredar kabar bohong yang menjelekkan satu kelompok agama. Wujud bela negara yang paling tepat adalah …
+ keluar dari grup
+ meneruskannya supaya orang lain waspada
+ menjelaskan dengan santun bahwa kabar itu tidak benar dan menyertakan sumber resminya
+ membalas dengan kabar tentang kelompok lain
+ diam supaya tidak terjadi keributan
= Jawabannya C. Kabar bohong yang memecah belah adalah ancaman nonmiliter. Meluruskannya dengan santun menjaga persatuan sekaligus menghentikan penyebarannya.`,

"wawasan":`**Wawasan Nusantara** adalah cara pandang bangsa Indonesia tentang diri dan lingkungannya sebagai satu kesatuan politik, ekonomi, sosial budaya, serta pertahanan dan keamanan. Ini geopolitik Indonesia. **Ketahanan nasional** adalah kondisi dinamis bangsa dalam menghadapi ancaman. Ini geostrateginya.
# Deklarasi Djuanda
Sebelum 13 Desember 1957, laut di antara pulau-pulau kita dianggap laut bebas. Deklarasi Djuanda menyatakan laut itu bagian dari wilayah Indonesia. Prinsip negara kepulauan kemudian diakui dalam Konvensi Hukum Laut PBB 1982 dan disahkan dengan UU 17/1985.
# Batas laut
| Zona | Jarak dari garis pangkal | Hak negara |
| Laut teritorial | 12 mil laut | Kedaulatan penuh |
| Zona tambahan | 24 mil laut | Pengawasan bea cukai, imigrasi, kesehatan |
| Zona ekonomi eksklusif | 200 mil laut | Hak mengelola sumber daya alam |
# Astagatra
Delapan unsur ketahanan nasional.
- **Trigatra** (alamiah): geografi, kekayaan alam, kependudukan.
- **Pancagatra** (sosial): ideologi, politik, ekonomi, sosial budaya, pertahanan dan keamanan.
? Pembangunan pelabuhan dan bandara di pulau-pulau terluar paling sesuai dengan perwujudan Wawasan Nusantara sebagai kesatuan …
+ politik
+ ekonomi
+ sosial budaya
+ hukum
+ ideologi
= Jawabannya B. Sarana perhubungan memeratakan kegiatan ekonomi dan menghubungkan pulau-pulau sebagai satu ruang usaha.
! Hari Nusantara diperingati setiap 13 Desember.`,

"ancaman":`# Tiga bentuk ancaman
| Bentuk | Cirinya | Contoh |
| Militer | Memakai kekuatan bersenjata yang terorganisasi | Agresi, pelanggaran wilayah, spionase |
| Nonmiliter | Tanpa senjata, menyasar kehidupan masyarakat | Hoaks, narkoba, wabah, krisis pangan |
| Hibrida | Gabungan keduanya | Serangan siber bersamaan dengan tekanan ekonomi |
# Sistem pertahanan semesta
Indonesia menganut sistem pertahanan yang melibatkan seluruh warga, wilayah, dan sumber daya nasional.
- **Komponen utama**: TNI.
- **Komponen cadangan**: warga, sumber daya, sarana dan prasarana yang disiapkan untuk memperkuat komponen utama. Pendaftarannya sukarela.
- **Komponen pendukung**: unsur lain yang membantu, termasuk tenaga ahli dan industri.
# Ancaman di ruang digital
Kebocoran data, peretasan layanan publik, dan penyebaran kebencian termasuk ancaman nonmiliter. Peran aparatur: menjaga kata sandi, memeriksa kebenaran sebelum membagikan, dan melaporkan insiden secepatnya.
? Peredaran narkoba yang menyasar pelajar termasuk ancaman …
+ nonmiliter karena merusak generasi muda tanpa serangan bersenjata
+ militer karena melibatkan jaringan internasional
+ hibrida karena terjadi di banyak daerah
+ bukan ancaman negara, melainkan urusan keluarga
+ militer karena ditangani aparat bersenjata
= Jawabannya A. Yang menentukan adalah cara ancaman itu bekerja, bukan siapa yang menanganinya.`,

"pilar":`Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika punya fungsi yang berbeda. Banyak soal selesai hanya dengan mengenali fungsinya.
| Konsensus | Fungsi | Kata kunci di soal |
| Pancasila | Dasar negara dan pandangan hidup | Nilai, ideologi, sumber hukum |
| UUD 1945 | Hukum dasar tertulis | Pasal, kewenangan, hak warga |
| NKRI | Bentuk negara | Kesatuan, otonomi, wilayah |
| Bhinneka Tunggal Ika | Semboyan persatuan | Keragaman, toleransi |
# Tujuan negara
Alinea keempat Pembukaan UUD 1945 memuat empat tujuan:
1. melindungi segenap bangsa dan seluruh tumpah darah Indonesia,
2. memajukan kesejahteraan umum,
3. mencerdaskan kehidupan bangsa,
4. ikut melaksanakan ketertiban dunia.
# Makna tiap alinea
- **Alinea 1**: kemerdekaan hak segala bangsa, penjajahan harus dihapuskan.
- **Alinea 2**: perjuangan sampai ke pintu gerbang kemerdekaan.
- **Alinea 3**: kemerdekaan atas rahmat Allah dan keinginan luhur.
- **Alinea 4**: tujuan negara, bentuk negara, dan dasar negara.
? Pengiriman pasukan perdamaian ke luar negeri melaksanakan tujuan negara, yaitu …
+ melindungi segenap bangsa
+ memajukan kesejahteraan umum
+ mencerdaskan kehidupan bangsa
+ ikut melaksanakan ketertiban dunia
+ menghapus penjajahan
= Jawabannya D. Menghapus penjajahan adalah isi alinea pertama, bukan salah satu dari empat tujuan negara.`,

"rumusan":`# Dari usulan sampai rumusan resmi
- **29 Mei–1 Juni 1945**: anggota BPUPKI mengajukan usulan dasar negara. Soekarno menyampaikan lima asas dan nama Pancasila pada 1 Juni, sekarang diperingati sebagai Hari Lahir Pancasila.
- **22 Juni 1945**: Panitia Sembilan merumuskan Piagam Jakarta.
- **18 Agustus 1945**: PPKI mengesahkan rumusan yang ada di Pembukaan UUD 1945. Inilah rumusan yang sah.
# Kedudukan Pancasila
| Sebagai | Artinya |
| Dasar negara | Landasan penyelenggaraan negara |
| Pandangan hidup | Pedoman bersikap sehari-hari |
| Ideologi negara | Cita-cita dan arah bangsa |
| Sumber segala sumber hukum negara | Setiap peraturan tidak boleh bertentangan dengannya |
| Pemersatu bangsa | Titik temu semua golongan |
# Tiga tingkat nilai
- **Nilai dasar**: tetap, yaitu lima sila.
- **Nilai instrumental**: penjabaran dalam UUD dan peraturan. Bisa menyesuaikan zaman.
- **Nilai praksis**: pelaksanaan sehari-hari oleh warga dan aparatur.
# Pancasila sebagai ideologi terbuka
Nilai dasarnya tetap, tetapi penjabarannya bisa berkembang mengikuti zaman. Itulah bedanya dengan ideologi tertutup yang dipaksakan penguasa.
? Undang-undang tentang perlindungan data pribadi yang menjabarkan nilai kemanusiaan termasuk nilai …
+ dasar
+ vital
+ praksis
+ material
+ instrumental
= Jawabannya E. Undang-undang adalah penjabaran nilai dasar. Petugas yang menjaga rahasia data warga adalah contoh nilai praksisnya.`,

"pancasila":`Soal kasus meminta sila yang **paling** sesuai. Satu perbuatan bisa cocok dengan beberapa sila, jadi cari tujuan utamanya.
| Sila | Simbol | Kata kunci |
| 1. Ketuhanan Yang Maha Esa | Bintang | Ibadah, toleransi, kebebasan beragama |
| 2. Kemanusiaan yang adil dan beradab | Rantai | Martabat, tolong-menolong, tidak semena-mena |
| 3. Persatuan Indonesia | Pohon beringin | Persatuan, cinta tanah air, produk dalam negeri |
| 4. Kerakyatan … | Kepala banteng | Musyawarah, menerima keputusan, tidak memaksakan |
| 5. Keadilan sosial … | Padi dan kapas | Pemerataan, hak dan kewajiban, kerja keras, hemat |
# Pasangan yang sering menjebak
- **Sila 1 atau 2?** Menjaga rumah ibadah agama lain saat hari raya: sila 1. Menolong korban kecelakaan tanpa bertanya agamanya: sila 2.
- **Sila 2 atau 5?** Memberi bantuan karena iba: sila 2. Membagi bantuan supaya semua kebagian sesuai kebutuhan: sila 5.
- **Sila 3 atau 4?** Mendahulukan kepentingan bangsa: sila 3. Mengambil keputusan bersama: sila 4.
? Kepala desa membagikan bantuan benih berdasarkan luas lahan dan tingkat ekonomi petani, bukan kedekatan. Tindakan itu paling sesuai dengan sila …
+ pertama
+ kedua
+ ketiga
+ keempat
+ kelima
= Jawabannya E. Pokoknya adalah pembagian yang adil. Kalau pembagiannya diputuskan lewat rapat warga dan soal menekankan rapatnya, jawabannya sila keempat.
! Tanyakan "apa yang sedang diperjuangkan orang ini?" sebelum melihat pilihan jawaban.`,

"pasal":`Jangan menghafal semuanya. Mulai dari yang ini, lalu kelompokkan menurut temanya.
# Bentuk dan kekuasaan negara
| Pasal | Isi |
| 1 | Negara kesatuan berbentuk republik, kedaulatan di tangan rakyat, negara hukum |
| 4 ayat (1) | Presiden memegang kekuasaan pemerintahan |
| 6A | Presiden dan Wakil Presiden dipilih langsung dalam satu pasangan |
| 7 | Masa jabatan lima tahun, dapat dipilih kembali untuk satu kali masa jabatan |
| 18 | Pemerintahan daerah |
| 20 ayat (1) | DPR memegang kekuasaan membentuk undang-undang |
| 22 | Perppu dalam hal ihwal kegentingan yang memaksa |
| 22E | Pemilu langsung, umum, bebas, rahasia, jujur, adil, setiap lima tahun |
# Hak dan kewajiban warga
| Pasal | Isi |
| 27 ayat (1) | Kesamaan kedudukan dalam hukum dan pemerintahan |
| 27 ayat (2) | Pekerjaan dan penghidupan yang layak |
| 27 ayat (3) | Bela negara |
| 28 | Kemerdekaan berserikat, berkumpul, mengeluarkan pikiran |
| 28A–28J | Hak asasi manusia |
| 29 | Agama dan kebebasan beribadah |
| 30 | Pertahanan dan keamanan negara |
| 31 | Pendidikan, anggarannya sekurang-kurangnya 20% |
| 33 | Perekonomian dan kekayaan alam |
| 34 | Fakir miskin dan anak telantar dipelihara negara |
# Identitas negara
Pasal 35 bendera, Pasal 36 bahasa, Pasal 36A lambang, Pasal 36B lagu kebangsaan.
? Bumi, air, dan kekayaan alam dikuasai negara untuk sebesar-besar kemakmuran rakyat. Ketentuan itu ada di Pasal …
+ 27 ayat (2)
+ 31 ayat (4)
+ 33 ayat (3)
+ 34 ayat (1)
+ 28H ayat (1)
= Jawabannya C. Ayat (1) tentang usaha bersama berdasarkan asas kekeluargaan, ayat (2) tentang cabang produksi yang penting, ayat (3) tentang kekayaan alam.
! Pasal 27, 28, dan 30 paling sering tertukar. Hafalkan ketiganya bersamaan.`,

"amandemen":`Perubahan dilakukan MPR pada 1999 sampai 2002 sebagai jawaban atas tuntutan Reformasi.
| Perubahan | Tahun | Pokok isinya |
| Pertama | 1999 | Membatasi masa jabatan Presiden, memindahkan kekuasaan membentuk undang-undang ke DPR |
| Kedua | 2000 | Pemerintahan daerah, hak asasi manusia, pertahanan dan keamanan, lambang negara |
| Ketiga | 2001 | Kedaulatan rakyat, negara hukum, pemilihan Presiden langsung, DPD, MK, KY, BPK |
| Keempat | 2002 | Pendidikan 20%, perekonomian, kesejahteraan sosial, penghapusan DPA |
# Kesepakatan dasar
- Pembukaan tidak diubah.
- Bentuk NKRI dipertahankan.
- Sistem presidensial dipertegas.
- Hal penting dalam Penjelasan dipindahkan ke pasal.
- Perubahan dilakukan dengan cara adendum, naskah aslinya tetap ada.
# Akibat terbesarnya
MPR tidak lagi menjadi lembaga tertinggi. Semua lembaga negara sejajar dan saling mengawasi. Presiden dipilih langsung oleh rakyat, bukan oleh MPR.
? Lembaga yang dihapus melalui perubahan keempat UUD 1945 adalah …
+ Komisi Yudisial
+ Dewan Perwakilan Daerah
+ Dewan Pertimbangan Agung
+ Badan Pemeriksa Keuangan
+ Mahkamah Konstitusi
= Jawabannya C. Tiga dari pilihan lain, yaitu KY, DPD, dan MK, justru lahir dari perubahan ketiga.`,

"lembaga":`| Lembaga | Kewenangan utama |
| MPR | Mengubah dan menetapkan UUD, melantik Presiden dan Wakil Presiden |
| DPR | Legislasi, anggaran, pengawasan. Haknya interpelasi, angket, dan menyatakan pendapat |
| DPD | Mengajukan dan ikut membahas RUU terkait daerah |
| Presiden | Memegang kekuasaan pemerintahan, menetapkan peraturan pemerintah |
| BPK | Memeriksa pengelolaan dan tanggung jawab keuangan negara |
| MA | Mengadili pada tingkat kasasi, menguji peraturan di bawah undang-undang |
| MK | Menguji undang-undang terhadap UUD, sengketa kewenangan lembaga negara, pembubaran partai, hasil pemilu |
| KY | Mengusulkan calon hakim agung, menjaga kehormatan hakim |
# Kewenangan Presiden yang perlu persetujuan
| Kewenangan | Memperhatikan pertimbangan |
| Grasi dan rehabilitasi | Mahkamah Agung |
| Amnesti dan abolisi | DPR |
| Menyatakan perang, membuat perdamaian dan perjanjian | Persetujuan DPR |
| Mengangkat dan menerima duta | DPR |
# Asal hakim konstitusi
Sembilan orang: tiga diajukan Mahkamah Agung, tiga oleh DPR, dan tiga oleh Presiden.
? Seorang warga menganggap sebuah peraturan pemerintah bertentangan dengan undang-undang. Ia dapat mengajukan pengujian ke …
+ Mahkamah Konstitusi
+ Mahkamah Agung
+ Komisi Yudisial
+ DPR
+ Ombudsman
= Jawabannya B. Peraturan pemerintah berada di bawah undang-undang, jadi diuji Mahkamah Agung. Kalau yang diuji undang-undang terhadap UUD, barulah ke Mahkamah Konstitusi.`,

"nkri":`Indonesia negara kesatuan dengan desentralisasi. Daerah punya wewenang mengatur urusannya, tetapi tidak punya kedaulatan sendiri. Aturan pokoknya UU 23/2014.
# Tiga jenis urusan pemerintahan
| Jenis | Yang memegang | Contoh |
| Absolut | Pusat sepenuhnya | Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, agama |
| Konkuren | Dibagi pusat, provinsi, kabupaten/kota | Pendidikan, kesehatan, pertanian, perdagangan |
| Pemerintahan umum | Presiden sebagai kepala pemerintahan | Pembinaan wawasan kebangsaan, kerukunan |
# Urusan wajib pelayanan dasar
Pendidikan, kesehatan, pekerjaan umum dan penataan ruang, perumahan rakyat, ketenteraman dan ketertiban umum, serta sosial.
# Tiga asas
- **Desentralisasi**: urusan diserahkan kepada daerah otonom.
- **Dekonsentrasi**: sebagian urusan dilimpahkan kepada gubernur sebagai wakil pusat atau instansi vertikal.
- **Tugas pembantuan**: pusat menugaskan daerah melaksanakan sebagian urusannya.
? Kantor Kementerian Agama di kabupaten bekerja berdasarkan asas …
+ desentralisasi
+ federalisme
+ tugas pembantuan
+ otonomi khusus
+ dekonsentrasi
= Jawabannya E. Agama adalah urusan absolut. Kantor kabupatennya instansi vertikal yang menerima pelimpahan wewenang, bukan dinas milik daerah.`,

"bhinneka":`Semboyan ini diambil dari Kitab Sutasoma karya Mpu Tantular pada masa Majapahit. Artinya berbeda-beda tetapi tetap satu.
# Toleransi yang diharapkan di soal
- Menghormati, bukan mencampuradukkan. Kamu tidak perlu ikut ibadah agama lain untuk disebut toleran.
- Membantu kegiatan bersama, memberi ruang, dan menjaga ketertiban.
- Menengahi, bukan memihak karena kesamaan asal.
# Identitas negara
| Identitas | Dasar | Yang sering ditanya |
| Bendera Merah Putih | Pasal 35 | Merah berani, putih suci |
| Bahasa Indonesia | Pasal 36 | Bahasa resmi negara dan bahasa persatuan |
| Garuda Pancasila | Pasal 36A | Pita bertuliskan Bhinneka Tunggal Ika |
| Indonesia Raya | Pasal 36B | Ciptaan W.R. Supratman |
Pengaturan lengkapnya ada di UU 24/2009.
# Angka pada Garuda
Bulu sayap 17 helai, bulu ekor 8, bulu pangkal ekor 19, dan bulu leher 45. Digabung menjadi 17-8-1945.
? Kantormu akan mengadakan rapat pada hari raya agama yang dianut dua orang pegawai. Sebagai panitia, kamu akan …
+ mengusulkan pemindahan jadwal supaya semua bisa hadir
+ meminta keduanya izin tidak ikut
+ tetap mengadakan rapat karena mayoritas bisa hadir
+ mengirimkan hasil rapat kepada keduanya
+ membatalkan rapat
= Jawabannya A. Semua pegawai tetap terlibat dan haknya beribadah terjaga. Pilihan D baik, tetapi keduanya kehilangan kesempatan menyampaikan pendapat.`,

"ham":`Hak asasi manusia diatur dalam Pasal 28A sampai 28J, hasil perubahan kedua tahun 2000. Undang-undang pokoknya UU 39/1999.
# Peta pasal
| Pasal | Hak |
| 28A | Hidup |
| 28B | Berkeluarga, perlindungan anak |
| 28C | Mengembangkan diri, pendidikan |
| 28D | Kepastian hukum, bekerja, kewarganegaraan |
| 28E | Beragama, berpendapat, berserikat |
| 28F | Berkomunikasi dan memperoleh informasi |
| 28G | Rasa aman, perlindungan pribadi |
| 28H | Sejahtera, tempat tinggal, jaminan sosial |
| 28I | Hak yang tidak bisa dikurangi dalam keadaan apa pun |
| 28J | Kewajiban menghormati hak orang lain |
# Hak yang tidak bisa dikurangi
Hak hidup, tidak disiksa, kemerdekaan pikiran dan hati nurani, beragama, tidak diperbudak, diakui sebagai pribadi di hadapan hukum, dan tidak dituntut atas dasar hukum yang berlaku surut.
# Hak selalu berpasangan dengan kewajiban
Pasal 28J membolehkan pembatasan hak, asalkan ditetapkan dengan undang-undang dan bertujuan menghormati hak orang lain serta menjaga moral, nilai agama, keamanan, dan ketertiban umum.
# Pelanggaran HAM berat
Menurut UU 26/2000: kejahatan genosida dan kejahatan terhadap kemanusiaan.
? Unjuk rasa boleh dilakukan, tetapi pesertanya wajib menjaga ketertiban dan fasilitas umum. Kewajiban itu berdasar pada Pasal …
+ 28A
+ 28E
+ 28F
+ 28I
+ 28J
= Jawabannya E. Pasal 28E memberi haknya, sedangkan Pasal 28J mengatur batasnya.`,

"hukum":`Urutan ini diatur UU 12/2011 yang telah diubah dengan UU 15/2019 dan UU 13/2022.
1. UUD 1945
2. Ketetapan MPR
3. Undang-undang atau peraturan pemerintah pengganti undang-undang (perppu)
4. Peraturan pemerintah
5. Peraturan presiden
6. Peraturan daerah provinsi
7. Peraturan daerah kabupaten/kota
# Tiga asas penyelesaian pertentangan
| Asas | Artinya |
| Lex superior derogat legi inferiori | Aturan yang lebih tinggi mengalahkan yang lebih rendah |
| Lex specialis derogat legi generali | Aturan khusus mengalahkan aturan umum |
| Lex posterior derogat legi priori | Aturan baru mengalahkan aturan lama yang setingkat |
# Tentang perppu
- Ditetapkan Presiden dalam hal ihwal kegentingan yang memaksa.
- Harus mendapat persetujuan DPR pada persidangan berikutnya.
- Bila tidak disetujui, perppu harus dicabut.
# Tahap pembentukan undang-undang
Perencanaan, penyusunan, pembahasan, pengesahan, dan pengundangan. Rancangan bisa datang dari DPR, Presiden, atau DPD untuk bidang tertentu.
? Peraturan daerah kabupaten bertentangan dengan undang-undang. Asas yang dipakai untuk menyelesaikannya adalah …
+ lex specialis derogat legi generali
+ lex posterior derogat legi priori
+ praduga tak bersalah
+ lex superior derogat legi inferiori
+ nonretroaktif
= Jawabannya D. Keduanya berbeda tingkat, jadi yang lebih tinggi yang berlaku.`,

"bahasa":`Soal bahasa cepat dikerjakan bila kamu sudah hafal bentuk bakunya. Sediakan sepuluh menit sehari untuk bagian ini.
# Kata baku yang sering menjebak
| Baku | Tidak baku | Baku | Tidak baku |
| analisis | analisa | izin | ijin |
| antre | antri | jadwal | jadual |
| apotek | apotik | karier | karir |
| cedera | cidera | konkret | konkrit |
| ekstrem | ekstrim | kuitansi | kwitansi |
| hakikat | hakekat | nasihat | nasehat |
| hierarki | hirarki | praktik | praktek |
| imbau | himbau | risiko | resiko |
| saksama | seksama | sekadar | sekedar |
| standardisasi | standarisasi | telanjur | terlanjur |
# Di, ke, dan dari
Tulis terpisah bila menunjukkan tempat: di kantor, ke luar kota, dari rumah. Tulis serangkai bila di- membentuk kata kerja pasif: ditulis, dikirim. Cara menguji: kalau bisa diganti me-, tulis serangkai.
# Huruf k, p, s, t luluh
Bila bertemu me-, huruf awalnya luluh: memengaruhi, menaati, menyukseskan, mengikis. Tidak luluh bila huruf awalnya rangkap: memproduksi, mentransfer, mengkritik.
# Penulisan partikel
- pun ditulis terpisah: apa pun, siapa pun. Kecuali kata penghubung seperti meskipun, walaupun, adapun, bagaimanapun.
- per yang berarti tiap atau mulai ditulis terpisah: per orang, per 1 Januari.
? Penulisan yang seluruhnya baku terdapat pada …
+ Ia menasehati adiknya agar tidak mengambil resiko.
+ Kami mempengaruhi mereka supaya mentaati jadwal.
+ Petugas mengimbau warga antre di depan apotek.
+ Kwitansi itu sekedar bukti pembayaran.
+ Analisa itu perlu di tulis ulang.
= Jawabannya C. Perbaikan yang lain: menasihati dan risiko, memengaruhi dan menaati, kuitansi dan sekadar, analisis dan ditulis.`,

"kalimat":`Kalimat efektif menyampaikan maksud dengan tepat dan hemat. Ada empat kesalahan yang hampir selalu diuji.
# 1. Subjek hilang karena kata depan
Salah: "Bagi peserta yang terlambat tidak boleh masuk." Benar: "Peserta yang terlambat tidak boleh masuk." Buang kata depan di awal supaya subjeknya kembali.
# 2. Kata mubazir
| Mubazir | Hemat |
| para peserta-peserta | para peserta |
| agar supaya | agar |
| adalah merupakan | adalah |
| sejak dari kemarin | sejak kemarin |
| naik ke atas | naik |
| disebabkan karena | disebabkan oleh |
# 3. Pasangan kata penghubung tidak cocok
| Pasangan yang benar |
| tidak … tetapi … |
| bukan … melainkan … |
| baik … maupun … |
| tidak hanya … tetapi juga … |
| antara … dan … |
# 4. Bentuk tidak sejajar
Salah: "Tugasnya menyusun jadwal, mengirim undangan, dan pencatatan hasil." Benar: "Tugasnya menyusun jadwal, mengirim undangan, dan mencatat hasil."
? Kalimat yang efektif adalah …
+ Dalam rapat itu membahas anggaran tahun depan.
+ Rapat itu membahas anggaran tahun depan.
+ Rapat itu adalah merupakan pembahasan anggaran.
+ Para peserta-peserta rapat membahas anggaran.
+ Bagi peserta rapat harap membahas anggaran.
= Jawabannya B. Pilihan A dan E kehilangan subjek, C dan D memakai kata mubazir.`,

"ejaan":`Pedomannya Ejaan Bahasa Indonesia yang Disempurnakan (EYD) edisi kelima.
# Huruf kapital
- Nama jabatan yang diikuti nama orang: Menteri Rini, Gubernur Bali. Tanpa nama, huruf kecil: ia dilantik menjadi menteri.
- Nama geografi: Sungai Kapuas, Selat Sunda. Sebagai jenis, huruf kecil: menyeberangi sungai, jeruk bali.
- Nama bangsa, suku, dan bahasa: bangsa Indonesia, suku Sasak, bahasa Jawa. Perhatikan, kata bangsa, suku, dan bahasa tetap kecil.
- Judul: semua kata kecuali kata tugas seperti di, ke, dari, dan, yang, untuk.
# Tanda koma
- Sebelum tetapi, melainkan, dan sedangkan.
- Sesudah kata penghubung antarkalimat: Oleh karena itu, … Akan tetapi, …
- Sesudah anak kalimat yang mendahului induk kalimat: Karena hujan, upacara dipindahkan.
- Bila induk kalimat lebih dulu, tanpa koma: Upacara dipindahkan karena hujan.
# Titik dua dan angka
- Titik dua dipakai sebelum rincian yang didahului pernyataan lengkap.
- Bilangan satu atau dua kata ditulis dengan huruf: tiga puluh orang. Dalam rincian memakai angka: 12 meja, 48 kursi, dan 2 papan tulis.
- Bilangan di awal kalimat ditulis dengan huruf.
- Jam ditulis dengan titik: pukul 08.30.
? Penulisan yang tepat adalah …
+ Ia lahir di Pulau Sumba dan menguasai bahasa Indonesia.
+ Ia lahir di pulau Sumba dan menguasai Bahasa Indonesia.
+ Ia lahir di Pulau sumba dan menguasai bahasa indonesia.
+ Ia lahir di pulau Sumba, dan menguasai bahasa Indonesia.
+ Ia lahir di Pulau Sumba dan menguasai Bahasa indonesia.
= Jawabannya A. Pulau bagian dari nama geografi, jadi kapital. Kata bahasa bukan bagian nama, jadi huruf kecil.`,

"paragraf":`# Mencari ide pokok
1. Baca kalimat pertama dan terakhir dulu.
2. Tanyakan: kalimat mana yang dijelaskan oleh kalimat lain? Itu kalimat utamanya.
3. Ambil gagasannya saja, buang contoh dan angkanya.
| Letak | Jenis paragraf | Tandanya |
| Awal | Deduktif | Pernyataan umum, lalu rincian |
| Akhir | Induktif | Rincian, lalu jadi, dengan demikian, oleh karena itu |
| Awal dan akhir | Campuran | Kalimat akhir menegaskan yang awal |
| Menyebar | Naratif atau deskriptif | Tidak ada satu kalimat utama |
# Kalimat sumbang
Kalimat yang topiknya bergeser. Cari kata kunci paragraf, lalu temukan kalimat yang tidak membicarakannya walaupun terdengar dekat.
# Menarik simpulan
Simpulan harus didukung semua kalimat, tidak boleh menambah fakta baru, dan tidak boleh lebih luas daripada isinya. Waspadai kata semua, pasti, dan selalu.
? (1) Layanan daring memangkas waktu antre. (2) Warga cukup mengunggah berkas dari rumah. (3) Petugas bisa memeriksa berkas di luar jam sibuk. (4) Gedung kantor dicat ulang tahun lalu. (5) Waktu tunggu rata-rata turun dari dua jam menjadi dua puluh menit. Kalimat yang sumbang adalah nomor …
+ 1
+ 2
+ 3
+ 4
+ 5
= Jawabannya D. Paragraf ini membahas waktu layanan. Pengecatan gedung tidak ada hubungannya.`,

"verbal":`# Pola yang selalu sah
| Pernyataan 1 | Pernyataan 2 | Simpulan |
| Semua A adalah B | Semua B adalah C | Semua A adalah C |
| Semua A adalah B | Sebagian C adalah A | Sebagian C adalah B |
| Semua A adalah B | Tidak ada B yang C | Tidak ada A yang C |
| Jika P maka Q | P terjadi | Q terjadi |
| Jika P maka Q | Q tidak terjadi | P tidak terjadi |
| Jika P maka Q | Jika Q maka R | Jika P maka R |
# Pola yang menjebak
- Semua A adalah B, dan semua C adalah B. **Tidak ada simpulan** tentang hubungan A dan C.
- Sebagian A adalah B, dan sebagian B adalah C. **Tidak ada simpulan** tentang A dan C.
- Jika P maka Q, dan Q terjadi. P **belum tentu** terjadi.
# Cara cepat: lingkaran
1. Gambar lingkaran untuk setiap kelompok.
2. "Semua A adalah B" berarti lingkaran A di dalam lingkaran B.
3. "Sebagian" berarti lingkarannya berpotongan.
4. Pilih simpulan yang benar pada semua gambar yang mungkin, bukan hanya pada satu gambar.
? Semua auditor teliti. Sebagian pegawai baru adalah auditor. Simpulan yang tepat adalah …
+ semua pegawai baru teliti
+ sebagian auditor tidak teliti
+ semua yang teliti adalah auditor
+ sebagian pegawai baru teliti
+ tidak ada pegawai baru yang teliti
= Jawabannya D. Pegawai baru yang menjadi auditor pasti teliti. Pegawai baru yang lain belum diketahui, jadi kata "semua" terlalu luas.
! Simpulan mengikuti pernyataan yang paling lemah. Kalau salah satunya "sebagian", simpulannya juga "sebagian".`,

"analogi":`Buat satu kalimat yang menjelaskan hubungan pasangan pertama, lalu pakai kalimat yang sama untuk setiap pilihan. Semakin rinci kalimatmu, semakin cepat pilihan yang salah tersingkir.
# Hubungan yang sering muncul
| Hubungan | Contoh |
| Alat : fungsi | Termometer : suhu |
| Pelaku : tempat kerja | Hakim : pengadilan |
| Pelaku : hasil kerja | Arsitek : rancangan bangunan |
| Bagian : keseluruhan | Bab : buku |
| Sebab : akibat | Hujan lebat : banjir |
| Tingkatan makna | Hangat : panas |
| Lawan kata | Boros : hemat |
| Bahan : produk | Tepung : roti |
| Urutan proses | Menanam : memanen |
| Kelompok : anggota | Armada : kapal |
# Tiga langkah
1. Tulis hubungannya: "Termometer dipakai untuk mengukur suhu."
2. Perhatikan urutannya. Bab : buku berbeda dengan buku : bab.
3. Bila dua pilihan cocok, tambahkan rincian: mengukur apa, dilakukan siapa, sebelum atau sesudah.
? PILOT : KOKPIT = …
+ guru : murid
+ sopir : jalan raya
+ dokter : obat
+ petani : cangkul
+ masinis : kabin lokomotif
= Jawabannya E. Kalimatnya: pilot mengendalikan kendaraan dari kokpit. Masinis mengendalikan kereta dari kabin lokomotif. Pilihan B menyebut tempat kendaraannya, bukan tempat mengendalikannya.`,

"logika":`# Arti kata penghubung
| Bentuk | Bernilai benar bila |
| P dan Q | Keduanya benar |
| P atau Q | Salah satu atau keduanya benar |
| Jika P maka Q | Selalu benar, kecuali P benar dan Q salah |
| P jika dan hanya jika Q | Nilainya sama |
# Bentuk yang setara
"Jika P maka Q" setara dengan:
- "Jika tidak Q maka tidak P" (kontraposisi),
- "Tidak P atau Q".
"Jika P maka Q" **tidak setara** dengan "Jika Q maka P".
# Negasi yang sering salah
| Pernyataan | Negasinya |
| Semua A adalah B | Ada A yang bukan B |
| Ada A yang B | Tidak ada A yang B |
| P dan Q | Tidak P atau tidak Q |
| P atau Q | Tidak P dan tidak Q |
| Jika P maka Q | P dan tidak Q |
? Pernyataan "Jika berkas lengkap, permohonan diproses hari itu" setara dengan …
+ Jika permohonan diproses hari itu, berkas lengkap.
+ Jika berkas tidak lengkap, permohonan tidak diproses hari itu.
+ Jika permohonan tidak diproses hari itu, berkas tidak lengkap.
+ Berkas lengkap dan permohonan tidak diproses hari itu.
+ Permohonan selalu diproses hari itu.
= Jawabannya C, yaitu kontraposisinya. Pilihan A membalik arah, B menegasikan keduanya tanpa membalik, dan D justru negasinya.`,

"analitis":`Satu cerita biasanya dipakai untuk beberapa soal. Gambar yang rapi di awal menghemat waktu untuk semuanya.
# Langkah kerja
1. Tulis semua nama dengan satu huruf dan siapkan kotak kosong sebanyak posisinya.
2. Pasang petunjuk yang **pasti**, misalnya "Dodi pertama".
3. Gabungkan petunjuk yang berpasangan menjadi satu balok, misalnya "Citra tepat setelah Ani" menjadi [A C].
4. Coba letak balok itu satu per satu dan coret yang melanggar.
5. Untuk pertanyaan "pasti", jawabannya harus benar di semua susunan yang tersisa.
# Terjemahkan kata petunjuk
| Petunjuk | Artinya |
| tepat setelah | bersebelahan, urutannya tetap |
| setelah | boleh ada yang di antaranya |
| bersebelahan dengan | urutannya bebas |
| tidak lebih awal dari | boleh bersamaan atau sesudahnya |
? Ani, Budi, Citra, Dodi, dan Eka presentasi bergiliran. Dodi tampil pertama. Citra tampil tepat setelah Ani. Budi tampil sebelum Ani. Eka tidak tampil terakhir. Siapa yang pasti tampil terakhir?
+ Ani
+ Citra
+ Budi
+ Dodi
+ Eka
= Jawabannya B. Susunan yang mungkin hanya D-B-E-A-C dan D-E-B-A-C. Letak Budi dan Eka bisa bertukar, tetapi Citra selalu terakhir.
! Kalau satu petunjuk terasa sulit dipakai, lewati dulu. Petunjuk itu biasanya berguna di langkah akhir.`,

"numerik":`# Pecahan dan persen yang wajib hafal
| Pecahan | Persen | Pecahan | Persen |
| 1/8 | 12,5% | 1/6 | 16,67% |
| 1/4 | 25% | 1/3 | 33,33% |
| 3/8 | 37,5% | 2/3 | 66,67% |
| 5/8 | 62,5% | 1/5 | 20% |
| 7/8 | 87,5% | 3/4 | 75% |
# Trik perkalian
- **Kali 25**: bagi 4 lalu kali 100. 48 × 25 = 12 × 100 = 1.200.
- **Kali 11**: 34 × 11, tulis 3, lalu 3+4, lalu 4 = 374.
- **Kuadrat berakhiran 5**: 35² = 3 × 4 lalu 25 = 1.225.
- **Angka yang berjarak sama dari angka bulat**: 48 × 52 = 50² − 2² = 2.496.
- **Persen dibalik**: 16% dari 25 = 25% dari 16 = 4.
# Urutan pengerjaan
Kurung, pangkat dan akar, kali dan bagi dari kiri, lalu tambah dan kurang. Contoh: 18 + 6 × 4 − 15 ÷ 3 = 18 + 24 − 5 = 37.
# Menaksir lebih dulu
Bulatkan angkanya, lihat pilihan jawaban, lalu hitung teliti hanya bila ada dua pilihan yang berdekatan. Periksa juga angka satuannya, karena sering kali sudah cukup untuk mencoret tiga pilihan.
? (0,75 × 64) + (37,5% × 80) − 2³ = …
+ 62
+ 66
+ 70
+ 74
+ 78
= Jawabannya C. 3/4 × 64 = 48, 3/8 × 80 = 30, dan 2³ = 8. Jadi 48 + 30 − 8 = 70.`,

"deret":`# Urutan pemeriksaan
1. Lihat selisihnya. Tetap atau bertambah teratur?
2. Lihat rasionya. Dikali angka yang sama?
3. Angkanya naik turun? Pisahkan menjadi dua deret.
4. Cocok dengan jumlah dua suku sebelumnya?
5. Dekat dengan bilangan kuadrat, kubik, atau prima?
# Contoh tiap pola
| Pola | Deret | Suku berikutnya |
| Selisih tetap | 4, 9, 14, 19 | 24 |
| Selisih bertingkat | 3, 5, 9, 15, 23 | 33 |
| Rasio tetap | 2, 6, 18, 54 | 162 |
| Dua deret berselang | 4, 10, 8, 20, 16, 40 | 32 |
| Jumlah dua suku | 2, 3, 5, 8, 13 | 21 |
| Kuadrat ditambah satu | 2, 5, 10, 17, 26 | 37 |
# Deret huruf
Ubah huruf menjadi angka: A = 1 sampai Z = 26. Hafalkan patokannya: E = 5, J = 10, O = 15, T = 20, Y = 25. Contoh: B, E, H, K berarti 2, 5, 8, 11, jadi berikutnya 14 = N.
? 7, 12, 11, 16, 15, 20, …
+ 17
+ 18
+ 19
+ 24
+ 25
= Jawabannya C. Polanya tambah 5, kurang 1, berulang. Setelah 20 giliran kurang 1, jadi 19.
! Bila dalam 45 detik polanya belum terlihat, tandai ragu-ragu dan lanjutkan. Semua soal bernilai sama.`,

"kuantitatif":`Kamu diminta membandingkan P dan Q: P lebih besar, Q lebih besar, sama, atau tidak dapat ditentukan. Tujuannya membandingkan, bukan menghitung sampai habis.
# Cara menyederhanakan
- Kurangi atau bagi kedua sisi dengan angka yang sama. Jangan membagi dengan variabel yang tandanya belum diketahui.
- Bandingkan pecahan dengan mengalikan silang.
- Samakan bentuknya: 15% dari 60 dan 60% dari 15 pasti sama.
# Kapan tidak dapat ditentukan
Uji variabel dengan beberapa jenis angka: positif, nol, negatif, dan pecahan. Bila hasil perbandingannya berubah, jawabannya tidak dapat ditentukan.
| Yang diketahui | Jebakannya |
| x² = 49 | x bisa 7 atau −7 |
| x > y | x² belum tentu lebih besar dari y² |
| 0 < x < 1 | x² justru lebih kecil dari x |
? Diketahui x² = 49 dan y = 7. Hubungan x dan y yang benar adalah …
+ x > y
+ x < y
+ x = y
+ x = 2y
+ hubungan x dan y tidak dapat ditentukan
= Jawabannya E. Bila x = 7, keduanya sama. Bila x = −7, x lebih kecil.`,

"persen":`# Rumus inti
| Yang dicari | Cara |
| Persentase untung | untung ÷ harga **beli** × 100% |
| Harga setelah diskon d% | harga × (100 − d)% |
| Harga sebelum diskon | harga akhir ÷ (100 − d)% |
| Kenaikan persen | selisih ÷ nilai **awal** × 100% |
| Bunga tunggal | modal × bunga per tahun × lama (tahun) |
# Perubahan beruntun dikalikan, bukan dijumlahkan
- Diskon 20% lalu 10%: 0,8 × 0,9 = 0,72. Total diskonnya 28%, bukan 30%.
- Naik 20% lalu turun 20%: 1,2 × 0,8 = 0,96. Hasilnya turun 4%, bukan kembali semula.
# Memakai angka 100
Kalau soalnya hanya menyebut persen, misalkan harga awalnya 100. Hitungan menjadi jauh lebih ringan.
? Setelah diskon 20%, harga sepatu menjadi Rp240.000. Harga sebelum diskon adalah …
+ Rp260.000
+ Rp280.000
+ Rp288.000
+ Rp300.000
+ Rp320.000
= Jawabannya D. Rp240.000 adalah 80% dari harga awal, jadi harga awalnya 240.000 ÷ 0,8 = 300.000. Pilihan C berasal dari kesalahan menambah 20% pada harga diskon.`,

"cerita":`# Pekerja dan hari
Jumlah pekerja × hari selalu tetap untuk pekerjaan yang sama. Kalau pekerja bertambah, harinya berkurang.
Contoh: 12 orang menyelesaikan pekerjaan dalam 10 hari. Setelah 4 hari, 3 orang keluar. Sisa pekerjaan 12 × 6 = 72. Dikerjakan 9 orang, butuh 72 ÷ 9 = 8 hari lagi. Totalnya 12 hari.
# Bekerja bersama
Hitung bagian yang selesai setiap hari. Ani selesai 6 hari, Budi 12 hari. Bersama: 1/6 + 1/12 = 1/4 bagian per hari, jadi 4 hari.
# Perbandingan
| Jenis | Cirinya | Contoh |
| Senilai | Naik bersama | Jumlah barang dan harganya |
| Berbalik nilai | Satu naik, satu turun | Jumlah pekerja dan lama kerja |
Perbandingan 3 : 5 dengan jumlah 48 berarti satu bagian 48 ÷ 8 = 6, jadi 18 dan 30.
# Soal umur
Selisih umur dua orang selalu tetap. Buat tabel kecil: sekarang, lalu, dan nanti.
? Perbandingan umur Rani dan Sari sekarang 3 : 5. Enam tahun lagi jumlah umur mereka 60 tahun. Umur Rani sekarang adalah …
+ 15 tahun
+ 18 tahun
+ 21 tahun
+ 24 tahun
+ 30 tahun
= Jawabannya B. Sekarang jumlahnya 60 − 12 = 48, karena keduanya bertambah enam tahun. Bagian Rani 3/8 × 48 = 18.`,

"jarak":`Jarak = kecepatan × waktu. Samakan satuannya dulu: 72 km/jam = 20 m/detik, karena km/jam dibagi 3,6 menjadi m/detik.
# Tiga keadaan
| Keadaan | Rumus |
| Berpapasan, berangkat bersamaan | jarak ÷ (v1 + v2) |
| Menyusul | jarak awal ÷ (v cepat − v lambat) |
| Kecepatan rata-rata | jarak total ÷ waktu total |
# Contoh menyusul
Ani berangkat pukul 07.00 dengan 40 km/jam. Budi menyusul pukul 08.00 dengan 60 km/jam. Saat Budi berangkat, Ani sudah 40 km di depan. Selisih kecepatannya 20 km/jam, jadi tersusul 2 jam kemudian, pukul 10.00.
# Jebakan kecepatan rata-rata
Pergi 60 km/jam dan pulang 40 km/jam di jalan yang sama. Rata-ratanya bukan 50. Misalkan jaraknya 120 km: pergi 2 jam, pulang 3 jam, jadi 240 ÷ 5 = 48 km/jam.
? Kota A dan B berjarak 180 km. Mobil dari A melaju 50 km/jam dan motor dari B melaju 40 km/jam, berangkat bersamaan pukul 08.00 dan saling mendekat. Keduanya berpapasan pukul …
+ 09.30
+ 09.45
+ 10.00
+ 10.15
+ 10.30
= Jawabannya C. 180 ÷ (50 + 40) = 2 jam setelah pukul 08.00.`,

"peluang":`# Menghitung banyak cara
| Keadaan | Cara | Contoh |
| Urutan diperhatikan | Kalikan pilihan tiap tempat | Kode 3 angka berbeda dari 1–5: 5 × 4 × 3 = 60 |
| Urutan tidak diperhatikan | Bagi dengan susunan yang sama | Memilih 2 dari 5 orang: (5 × 4) ÷ 2 = 10 |
| Semua berputar | n! | 4 orang berjajar: 24 cara |
# Peluang
Peluang = banyak kejadian yang diinginkan ÷ banyak semua kejadian. Dua dadu berjumlah 7: ada 6 pasangan dari 36, jadi 1/6. Untuk kata "paling sedikit satu", lebih cepat memakai 1 − peluang tidak ada sama sekali.
# Himpunan
Jumlah semua = A + B − keduanya + bukan keduanya.
Contoh: dari 40 pegawai, 25 suka kopi, 20 suka teh, dan 5 tidak suka keduanya. Yang suka keduanya: 25 + 20 + 5 − 40 = 10 orang.
? Dari 4 pria dan 3 wanita akan dipilih 2 orang secara acak. Peluang keduanya wanita adalah …
+ 1/7
+ 2/7
+ 3/7
+ 1/6
+ 3/49
= Jawabannya A. Memilih 2 dari 3 wanita ada 3 cara. Memilih 2 dari 7 orang ada 21 cara. 3 ÷ 21 = 1/7.`,

"statistik":`# Kunci soal rata-rata
Selalu ubah rata-rata menjadi **jumlah total** dulu. Jumlah = rata-rata × banyak data.
- Lima bilangan rata-ratanya 14, jadi jumlahnya 70. Ditambah satu bilangan, rata-ratanya 15, jadi jumlahnya 90. Bilangan baru itu 20.
- Rata-rata gabungan: 20 orang rata-rata 70 dan 30 orang rata-rata 80. (1.400 + 2.400) ÷ 50 = 76.
# Median dan modus
- **Median**: urutkan datanya, ambil yang di tengah. Bila datanya genap, rata-ratakan dua data tengah.
- **Modus**: data yang paling sering muncul.
- Data yang sangat besar atau kecil mengubah rata-rata, tetapi hampir tidak mengubah median.
# Membaca tabel dan grafik
1. Baca judul, satuan, dan keterangan dulu.
2. Bedakan selisih dan persentase. Dari 2.400 ke 3.000 selisihnya 600, kenaikannya 25%.
3. Taksir dengan angka bulat sebelum menghitung.
? Rata-rata nilai 8 pegawai adalah 75. Dua pegawai dengan nilai 66 dan 72 pindah. Rata-rata nilai pegawai yang tersisa adalah …
+ 75
+ 76
+ 77
+ 78
+ 79
= Jawabannya C. Jumlah awal 600, dikurangi 138 menjadi 462. Dibagi 6 orang hasilnya 77.`,

"geometri":`| Bangun | Luas | Keliling |
| Persegi | s × s | 4 × s |
| Persegi panjang | p × l | 2 × (p + l) |
| Segitiga | ½ × alas × tinggi | jumlah ketiga sisi |
| Lingkaran | π × r² | 2 × π × r |
| Trapesium | ½ × jumlah sisi sejajar × tinggi | jumlah keempat sisi |
# Volume
Kubus s³, balok p × l × t, tabung π × r² × t, kerucut 1/3 dari tabung yang alas dan tingginya sama.
# Angka yang menghemat waktu
- Segitiga siku-siku: 3-4-5, 5-12-13, 8-15-17, dan kelipatannya.
- r = 7: keliling 44, luas 154. r = 14: keliling 88, luas 616.
- Sisi dikali 2: luas menjadi 4 kali, volume menjadi 8 kali.
- 1 m³ = 1.000 liter.
# Soal gabungan
Pecah bangunnya menjadi bentuk yang kamu kenal, atau hitung bangun besar lalu kurangi bagian yang kosong.
? Taman berbentuk persegi panjang kelilingnya 36 m. Panjangnya dua kali lebarnya. Luas taman itu adalah …
+ 54 m²
+ 64 m²
+ 72 m²
+ 81 m²
+ 96 m²
= Jawabannya C. Keliling = 2 × (2l + l) = 6l = 36, jadi l = 6 dan p = 12. Luasnya 72.`,

"figural":`Jangan melihat gambar sebagai satu kesatuan. Pecah menjadi sifat, lalu lacak satu sifat dalam satu waktu.
# Lima sifat yang berubah
| Sifat | Yang diperiksa |
| Arah | Berputar searah atau berlawanan jarum jam, 45 atau 90 derajat |
| Posisi | Berpindah satu sudut, dua sudut, atau bolak-balik |
| Jumlah | Bertambah atau berkurang satu |
| Isi | Gelap dan terang bergantian |
| Bentuk | Segitiga, segi empat, segi lima, dan seterusnya |
# Langkah kerja
1. Bandingkan gambar 1 dan 2. Tulis apa yang berubah.
2. Uji pada gambar 2 dan 3. Bila tidak cocok, perbaiki.
3. Terapkan pada gambar terakhir.
4. Coret pilihan yang salah pada satu sifat saja. Dua kali coret biasanya sudah cukup.
%figural
! Panah yang berputar 90 derajat searah jarum jam bergerak: atas, kanan, bawah, kiri.`,

"figural-pola":`# Analogi gambar
Gambar 1 berubah menjadi gambar 2 dengan aturan tertentu. Terapkan aturan yang sama pada gambar 3.
1. Daftar semua perubahan: diputar, dicerminkan, ditambah, dihapus, ditukar isi dan luarnya.
2. Urutkan dari perubahan yang paling besar.
3. Kerjakan pada gambar 3 satu per satu.
# Bedakan putar dan cermin
Pada huruf L yang diputar, kakinya tetap berada di sisi yang sama dari batangnya. Pada huruf L yang dicerminkan, kakinya pindah sisi. Coba bayangkan huruf itu ditegakkan kembali.
# Matriks 3 × 3
- Periksa tiap baris: apakah ketiga bentuk selalu muncul sekali?
- Periksa tiap kolom untuk sifat lain, misalnya isi atau jumlah.
- Kadang kotak ketiga adalah gabungan kotak pertama dan kedua, atau hanya bagian yang sama dari keduanya.
%figural
# Mengatur waktu
Sediakan paling lama satu menit untuk satu soal figural. Kalau polanya belum terlihat, pindah dulu. Mata sering menemukan pola setelah beristirahat dari gambar itu.`,

"tkp":`TKP berisi 45 soal dan menyumbang 225 dari 550 poin, terbesar di antara tiga subtes. Tidak ada jawaban salah. Setiap pilihan bernilai 1 sampai 5, jadi jangan pernah mengosongkan satu soal pun.
# Kenapa TKP menentukan
Ambang batas umumnya 166. Itu berarti rata-rata 3,7 poin per soal. Kalau banyak skor akhir sama, nilai TKP menjadi penentu pertama sebelum TIU dan TWK.
# Tangga nilai
| Nilai | Ciri jawabannya |
| 5 | Menyelesaikan masalah, mengikuti aturan, dan mencegah terulang |
| 4 | Menyelesaikan masalah, tetapi hanya untuk saat ini |
| 3 | Membantu sebagian atau menunggu arahan |
| 2 | Menyerahkan seluruhnya kepada orang lain |
| 1 | Membiarkan, melanggar aturan, atau merugikan orang |
# Lima pertanyaan penyaring
1. Siapa yang paling butuh dibantu di cerita ini?
2. Apakah tindakannya masih dalam wewenangku?
3. Apakah ada aturan yang dilanggar?
4. Apakah masalahnya benar-benar selesai?
5. Apakah orang lain ikut terbantu setelahnya?
# Mengatur waktu
Kerjakan sekitar 40 detik per soal. Kerjakan TKP saat kepala masih segar, karena beda nilai 4 dan 5 sering hanya pada satu kata.
? Kamu sedang mengejar laporan yang harus selesai sore ini. Rekan baru datang bertanya cara mengisi formulir yang antreannya sudah panjang. Kamu akan …
+3 memintanya menunggu sampai laporanmu selesai
+5 menjelaskan langkah pentingnya sebentar, memberi contoh yang sudah terisi, lalu kembali ke laporan
+2 menyuruhnya bertanya kepada pegawai lain
+4 mengisikan formulirnya supaya antrean cepat berkurang
+1 mengatakan bahwa itu bukan urusanmu
= Nilai 5 menolong rekan, antrean berjalan, dan laporanmu tetap selesai. Mengisikan formulirnya memang cepat, tetapi besok ia akan bertanya lagi.`,

"tkp-jebakan":`Kebanyakan peserta bisa menghindari nilai 1 dan 2. Yang membedakan skor 165 dan 190 adalah kemampuan memilih 5, bukan 4.
# Empat jebakan
| Jebakan | Kenapa hanya 4 atau kurang |
| Terlalu baik | Mengerjakan semuanya sendiri, sehingga orang lain tidak belajar |
| Terlalu cepat melapor | Langsung ke atasan padahal bisa dibicarakan dulu |
| Terlalu kaku | Menolak dengan alasan aturan tanpa memberi jalan keluar |
| Terlalu umum | "Berusaha lebih baik" tanpa tindakan yang jelas |
# Kata yang biasanya menaikkan nilai
Menjelaskan, menawarkan, mendampingi, menindaklanjuti, menyepakati, mengevaluasi, mencegah.
# Kata yang biasanya menurunkan nilai
Membiarkan, menunggu, menyerahkan, memaksa, menyembunyikan, memarahi.
# Kapan melapor justru benar
Langsung laporkan bila menyangkut korupsi, keselamatan, kebocoran data, kekerasan, atau ajakan kepada paham kekerasan. Untuk hal seperti ini, menegur berdua saja tidak cukup.
? Rekan satu tim beberapa kali terlambat mengirim bagiannya sehingga laporan tim tertunda. Kamu akan …
+2 melaporkannya kepada atasan supaya ditegur
+4 mengerjakan bagiannya supaya laporan selesai tepat waktu
+5 mengajaknya bicara, mencari penyebabnya, lalu menyepakati jadwal dan pembagian tugas yang baru
+3 mengingatkannya di grup setiap kali terlambat
+1 membiarkannya karena bukan tanggung jawabmu
= Nilai 5 menyentuh penyebab dan menghasilkan kesepakatan. Mengerjakan bagiannya menyelamatkan laporan sekali, tetapi bulan depan terulang.
! Bayangkan kejadian yang sama bulan depan. Jawaban mana yang membuatnya tidak terjadi lagi?`,

"tkp-layanan":`Aspek ini mengukur keramahan, kecepatan, dan kemauan menuntaskan kebutuhan orang. Tokoh di cerita bisa warga, pasien, murid, atau rekan dari bagian lain.
# Alur jawaban bernilai 5
1. **Dengarkan** sampai selesai dan akui kesulitannya.
2. **Jelaskan** keadaan sebenarnya dengan bahasa sederhana.
3. **Selesaikan** yang menjadi wewenangmu saat itu juga.
4. **Hubungkan** ke petugas yang tepat bila di luar wewenangmu, dan pastikan ia diterima.
5. **Beri kepastian** waktu dan cara memantau.
# Aturan dan kemanusiaan
Persyaratan tidak boleh dilanggar, tetapi selalu ada cara membantu tanpa melanggar: menunjukkan cara melengkapi, memesankan jadwal, atau mendahulukan yang memang berhak didahulukan.
| Situasi | Nilai tinggi | Nilai rendah |
| Berkas kurang | Menjelaskan yang kurang dan cara melengkapinya | Menolak berkas tanpa penjelasan |
| Lansia bingung memakai aplikasi | Mendampingi dan memberi panduan cetak | Menyuruh minta tolong anaknya |
| Loket hampir tutup | Melayani yang sudah mengantre atau memberi nomor prioritas | Menutup loket tepat waktu tanpa penjelasan |
? Seorang bapak sudah menempuh tiga jam perjalanan, tetapi berkasnya kurang satu dokumen. Kamu akan …
+1 menolak berkasnya karena tidak lengkap
+3 menjelaskan dokumen yang kurang dan memintanya kembali lain hari
+5 menjelaskan yang kurang, memeriksa apakah dokumen itu bisa dikirim secara daring, dan mencatat antreannya supaya tidak mengulang dari awal
+2 memintanya bertanya ke loket informasi
+4 menerima berkasnya sementara dan memintanya mengirim susulan melalui pesan pribadi
= Nilai 5 tetap mengikuti persyaratan dan menghemat perjalanannya. Menerima berkas lewat pesan pribadi terasa menolong, tetapi tidak tercatat secara resmi.`,

"tkp-keluhan":`# Tiga jenis orang yang sering muncul
| Orangnya | Yang dibutuhkan |
| Marah karena menunggu lama | Didengar, permintaan maaf, kepastian waktu |
| Meminta didahulukan tanpa alasan | Penjelasan aturan yang sopan dan tegas |
| Memberi hadiah supaya cepat | Penolakan yang santun dan layanan yang sama baiknya |
# Yang boleh didahulukan
Lansia, ibu hamil, penyandang disabilitas, orang dengan anak kecil, dan keadaan darurat. Di luar itu, kenalan atau pejabat tetap mengikuti antrean.
# Setelah keluhan selesai
Nilai tertinggi biasanya tidak berhenti pada orang yang mengeluh. Catat penyebabnya dan usulkan perbaikan, misalnya menambah petunjuk di pintu masuk karena banyak orang salah loket.
? Seorang warga memarahimu di depan umum karena layanan terlambat akibat gangguan sistem. Kamu akan …
+3 meminta maaf dan memintanya menunggu
+4 menjelaskan bahwa gangguan itu berasal dari pusat dan sedang diperbaiki
+5 meminta maaf, menjelaskan gangguannya, menawarkan pencatatan manual atau jadwal prioritas, dan menghubunginya setelah sistem pulih
+2 memanggil petugas keamanan supaya suasana tenang
+1 membalas supaya ia tahu kesalahannya bukan di pihakmu
= Nilai 5 menenangkan sekaligus memberi jalan keluar dan tindak lanjut. Penjelasan saja, walaupun benar, belum menolong warga itu.
! Jangan memilih jawaban yang membuat orang itu harus memulai dari awal.`,

"tkp-jejaring":`Aspek ini mengukur kemampuan membina hubungan, berbagi informasi, dan mencapai tujuan bersama. Ceritanya biasanya kerja tim, rapat lintas bagian, atau rekan yang sulit diajak bekerja.
# Ciri jawaban bernilai 5
- Menyamakan tujuan sebelum membagi tugas.
- Membagi tugas menurut kemampuan dan beban, bukan kedekatan.
- Memberi informasi lebih awal, terutama bila ada masalah.
- Mengakui sumbangan orang lain.
- Menyepakati cara memantau bersama.
# Contoh pilihan kata
| Kurang | Lebih baik |
| "Saya kerjakan saja semuanya." | "Kita bagi tiga, lalu bertemu hari Kamis untuk menggabungkannya." |
| "Itu tugas bagian lain." | "Saya hubungi bagian itu, lalu saya kabari hasilnya." |
| "Terserah kalian." | "Saya condong ke pilihan pertama karena datanya lengkap. Bagaimana menurut kalian?" |
? Kamu memimpin tim lintas bagian. Dua anggota dari bagian lain jarang hadir rapat karena tugas pokoknya padat. Kamu akan …
+3 mengirimkan notulen supaya mereka tidak tertinggal
+1 melanjutkan tanpa mereka
+5 membicarakan beban kerja mereka, menyesuaikan jadwal dan tugasnya, lalu menyepakati cara melapor yang singkat
+4 mengerjakan bagian mereka bersama anggota yang hadir
+2 meminta atasan mengganti mereka
= Nilai 5 menjaga kerja sama dan tetap mendapatkan hasil kerja mereka. Notulen membantu, tetapi tidak menyelesaikan sebab ketidakhadirannya.`,

"tkp-konflik":`# Urutan yang disarankan
1. Tenangkan suasana dan pisahkan masalah dari orangnya.
2. Dengarkan kedua pihak secara seimbang.
3. Cari tujuan yang sama.
4. Bandingkan pilihan memakai data, bukan senioritas.
5. Sepakati keputusan, lalu dukung bersama walaupun usulanmu tidak dipilih.
# Situasi yang sering ditanya
| Situasi | Sikap yang dinilai tinggi |
| Usulanmu ditolak | Menerima, menanyakan alasannya, ikut melaksanakan keputusan |
| Idemu diakui orang lain | Membicarakannya berdua dengan tenang, fokus pada hasil tim |
| Dua rekan berselisih | Menengahi tanpa memihak dan mengajak keduanya bicara |
| Rekan mengkritikmu | Berterima kasih, memilah masukannya, memperbaiki |
? Dalam rapat, usulanmu ditolak dan tim memilih cara yang menurutmu kurang efektif. Kamu akan …
+4 menerima keputusan itu dan mengerjakan bagianmu sebaik mungkin
+2 mengerjakannya seperlunya karena sudah memperkirakan hasilnya kurang baik
+3 meminta usulanmu dibahas lagi pada rapat berikutnya
+5 mendukung keputusan itu, menyampaikan risiko yang kamu lihat beserta cara mencegahnya, lalu ikut mengevaluasi hasilnya
+1 mengerjakan dengan caramu sendiri tanpa memberi tahu tim
= Nilai 5 patuh pada keputusan bersama dan tetap menyumbangkan pikiran. Pilihan bernilai 4 baik, tetapi risiko yang kamu ketahui tidak tersampaikan.`,

"tkp-budaya":`Aspek ini mengukur kepekaan terhadap perbedaan agama, suku, kebiasaan, usia, dan kemampuan. Penempatan di daerah baru adalah cerita yang paling sering dipakai.
# Yang dicari dari jawabanmu
- Mau mengenal kebiasaan setempat sebelum menilai.
- Memperlakukan semua orang setara.
- Menghormati ibadah dan pantangan orang lain tanpa harus mengikutinya.
- Mengajak yang berbeda untuk terlibat, bukan hanya membiarkan.
# Toleran bukan berarti diam
| Sikap | Nilai |
| Mengejek kebiasaan orang lain | Paling rendah |
| Membiarkan rekan mengejek | Rendah |
| Tidak ikut mengejek | Sedang |
| Menegur dengan santun | Tinggi |
| Menegur dan membuat semua orang merasa diterima | Tertinggi |
? Kamu baru ditempatkan di daerah yang adat dan bahasanya belum kamu kenal. Warga tampak enggan berbicara denganmu. Kamu akan …
+3 bekerja seperti biasa sambil menunggu warga terbiasa
+5 menemui tokoh setempat, belajar sapaan dan kebiasaannya, lalu hadir dalam kegiatan warga
+4 meminta rekan asli daerah itu mendampingimu setiap kali bertemu warga
+2 meminta warga memakai bahasa Indonesia supaya lebih mudah
+1 mengajukan pindah tugas
= Nilai 5 membangun kepercayaan lewat usahamu sendiri. Didampingi rekan membantu, tetapi hubungannya bergantung pada orang lain.`,

"tkp-kesetaraan":`# Siapa yang sering terlewat
Penyandang disabilitas, lansia, warga yang belum lancar membaca, penutur bahasa daerah, dan keluarga di daerah terpencil. Jawaban bernilai tinggi membuat mereka bisa ikut dengan mandiri dan bermartabat.
# Dari kasihan ke kesetaraan
| Kasihan | Setara |
| Mengerjakan semuanya untuk mereka | Menyediakan sarana supaya bisa melakukannya sendiri |
| Memutuskan tanpa bertanya | Bertanya apa yang dibutuhkan |
| Tempat khusus yang terpisah | Tempat yang sama dengan jalur yang bisa dilalui semua orang |
# Bahasa yang dipakai
Pakai sebutan yang menghormati, misalnya penyandang disabilitas. Bicaralah langsung kepada orangnya, bukan kepada pendampingnya.
? Rekan barumu pengguna kursi roda, sedangkan ruang rapat ada di lantai dua tanpa lift. Kamu akan …
+4 membantu mengangkat kursi rodanya setiap ada rapat
+3 mengirimkan catatan rapat kepadanya
+5 menanyakan kebutuhannya, memindahkan rapat ke lantai satu, dan mengusulkan perbaikan akses gedung
+2 menyarankannya ikut rapat dari mejanya saja
+1 menganggapnya tidak perlu hadir
= Nilai 5 membuatnya bisa hadir seperti yang lain dan memperbaiki sebabnya. Mengangkat kursi roda berisiko dan membuatnya bergantung pada orang lain.`,

"tkp-tik":`Kamu tidak diuji soal istilah komputer. Yang dinilai adalah kemauan belajar, memakai teknologi supaya pekerjaan lebih baik, dan menolong orang lain ikut memakainya.
# Ciri jawaban bernilai 5
- Memakai teknologi karena ada masalah yang ingin diselesaikan.
- Belajar sendiri lebih dulu, lalu berbagi kepada rekan.
- Memikirkan orang yang belum terbiasa.
- Menilai hasilnya dan memperbaikinya.
# Tangga sikap terhadap aplikasi baru
| Sikap | Nilai |
| Menolak dan memakai cara lama | 1 |
| Memakai kalau diwajibkan | 2 |
| Menunggu pelatihan | 3 |
| Belajar sendiri sampai bisa | 4 |
| Belajar, membantu rekan, dan mengusulkan perbaikan | 5 |
? Kantor beralih ke tanda tangan elektronik. Beberapa rekan senior masih meminta berkas kertas. Kamu akan …
+2 mengikuti permintaan mereka supaya pekerjaan lancar
+4 mengunggah berkas mereka ke sistem setiap hari
+5 menunjukkan caranya secara langsung, membuat panduan satu halaman, dan menemani beberapa kali pertama
+3 meminta bagian kepegawaian mengadakan pelatihan
+1 menolak berkas kertas mereka
= Nilai 5 membuat mereka mandiri. Mengunggahkan berkas setiap hari menolong, tetapi pekerjaanmu bertambah dan mereka tidak pernah bisa sendiri.`,

"tkp-keamanan":`# Kebiasaan yang dinilai baik
- Kata sandi tidak dibagikan, termasuk kepada rekan dekat dan atasan.
- Memakai verifikasi dua langkah untuk akun kantor.
- Mengunci layar saat meninggalkan meja.
- Menyimpan data warga hanya di sistem resmi, bukan di ponsel pribadi.
- Tidak membuka tautan yang meminta kata sandi, lalu melaporkannya.
# Ketika terjadi kebocoran
1. Hentikan dulu: ganti kata sandi, putuskan akses.
2. Laporkan segera kepada tim keamanan, walaupun kamu yang salah.
3. Catat apa yang terjadi.
4. Bantu memberi tahu pihak yang terkena sesuai prosedur.
5. Usulkan pencegahan.
# Media sosial aparatur
Periksa kebenaran sebelum membagikan. Jangan mengunggah data warga, keluhan tentang kantor, atau dukungan politik. Bila ada kabar bohong tentang instansimu, luruskan dengan sumber resmi atau teruskan kepada humas.
? Kamu tidak sengaja mengirim daftar data warga ke grup percakapan umum. Belum ada yang berkomentar. Kamu akan …
+3 menghapus pesannya dan berharap belum ada yang mengunduh
+5 menghapusnya, melapor kepada atasan dan tim keamanan saat itu juga, lalu meminta anggota grup menghapus salinannya
+4 menghapusnya dan meminta anggota grup tidak menyebarkannya
+2 keluar dari grup itu
+1 membiarkannya karena tidak ada yang berkomentar
= Nilai 5 menghentikan penyebaran dan membuka kesempatan penanganan resmi. Pilihan bernilai 4 baik, tetapi kejadiannya disembunyikan dari pihak yang harus tahu.`,

"tkp-profesional":`Aspek ini mengukur cara kamu bekerja ketika ada tekanan, kesalahan, atau perintah yang menyimpang.
# Tiga situasi paling sering
| Situasi | Urutan tindakan |
| Kamu berbuat salah | Akui, perbaiki, beri tahu yang terdampak, cegah terulang |
| Tugas menumpuk | Susun prioritas, sampaikan jadwal yang realistis, minta bantuan bila perlu |
| Atasan meminta yang menyimpang | Tanyakan maksudnya, jelaskan aturannya, tawarkan cara yang benar, laporkan bila dipaksa |
# Prioritas yang masuk akal
Dahulukan yang mendesak dan berdampak pada banyak orang, lalu yang penting tetapi bisa dijadwalkan. Urusan pribadi diselesaikan di luar jam kerja, kecuali keadaan darurat.
# Loyal kepada siapa
Loyalitas tertinggi adalah kepada negara dan aturan, bukan kepada perorangan. Menolak perintah yang salah dengan sopan termasuk loyal.
? Setelah laporan dikirim kepada pimpinan, kamu menemukan salah hitung yang belum diketahui siapa pun. Kamu akan …
+4 memperbaikinya untuk laporan bulan berikutnya dan mencatatnya
+2 menunggu sampai ada yang menanyakan
+5 segera memberi tahu atasan, mengirim perbaikannya, dan menambah langkah pemeriksaan sebelum laporan dikirim
+3 bertanya dulu kepada rekan apakah kesalahan itu penting
+1 mengubah berkasnya diam-diam di folder bersama
= Nilai 5 jujur, cepat, dan mencegah terulang. Memperbaiki bulan depan berarti pimpinan memutuskan dengan angka yang salah selama sebulan.`,

"tkp-tekanan":`# Yang dinilai ketika keadaan berubah
- Menerima tugas baru sambil menyampaikan apa yang kamu perlukan.
- Mencari tahu lebih dulu sebelum bertanya.
- Meminta umpan balik dan memakainya.
- Tetap tenang dan tidak menyalahkan keadaan.
# Tugas di luar keahlian
Menolak karena belum bisa bernilai rendah. Menerima lalu diam-diam kesulitan juga tidak tinggi. Yang tertinggi adalah menerima, menyampaikan bagian yang belum dikuasai, menyusun cara belajar, dan memberi kabar perkembangannya.
# Antara keluarga dan pekerjaan
| Situasi | Jawaban yang dinilai tinggi |
| Keluarga sakit keras | Meminta izin resmi, menyerahkan tugas dengan catatan lengkap |
| Acara keluarga bentrok dengan tugas penting | Menyelesaikan tugas, membicarakan waktu lain dengan keluarga |
| Diminta lembur mendadak | Mengatur ulang rencana, menyampaikan bila ada halangan yang nyata |
? Kamu ditunjuk mempresentasikan bidang yang belum kamu kuasai, waktunya tinggal tiga hari. Kamu akan …
+1 menolak karena bukan bidangmu
+3 menerima dan membaca bahan yang tersedia
+4 menerima dan meminta rekan yang ahli membuatkan bahannya
+5 menerima, belajar dari rekan yang ahli, menyusun bahan sendiri, lalu berlatih dan meminta masukan
+2 meminta jadwalnya diundur
= Nilai 5 menunjukkan kemauan belajar sekaligus persiapan yang matang. Bahan buatan orang lain membuatmu sulit menjawab pertanyaan.`,

"tkp-radikal":`Aspek ini menguji dua sikap sekaligus: tegas menolak kekerasan dan kebencian, serta tetap memperlakukan orang dengan manusiawi.
# Bedakan tiga istilah
| Istilah | Arti singkat |
| Intoleransi | Menolak hak orang lain untuk berbeda |
| Radikalisme | Ingin mengubah tatanan secara menyeluruh dengan membenarkan kekerasan |
| Terorisme | Memakai kekerasan untuk menimbulkan ketakutan yang meluas |
Rajin beribadah atau berpakaian tertentu **bukan** tanda radikalisme. Menuduh orang karena penampilannya bernilai rendah.
# Tanda yang perlu diwaspadai
- Mengajak mengganti Pancasila sebagai dasar negara.
- Menganggap kelompok lain boleh disakiti.
- Melarang bergaul dengan orang yang berbeda.
- Meminta merahasiakan pertemuan dan memutus hubungan dengan keluarga.
? Seorang rekan rajin menyebarkan tulisan yang membenarkan kekerasan terhadap kelompok lain. Kamu akan …
+3 tidak membacanya dan keluar dari grup
+4 menegurnya secara pribadi dan memintanya menghapus tulisan itu
+5 mengajaknya bicara dengan tenang, tidak ikut menyebarkan, dan melaporkannya melalui kanal resmi supaya mendapat pembinaan
+2 menjauhinya dan mengajak rekan lain ikut menjauh
+1 mempermalukannya di grup
= Nilai 5 melindungi orang lain sekaligus memberi jalan pembinaan. Menegur berdua saja baik, tetapi ajakan kekerasan perlu diketahui pihak yang berwenang.`,

"tkp-radikal-digital":`# Cara pengaruh itu masuk
Biasanya lewat orang yang dikenal, grup percakapan, atau tayangan pendek yang memancing marah. Sasarannya orang yang sedang kesepian, kecewa, atau mencari tujuan hidup.
# Yang bisa dilakukan
1. Tetap menjaga hubungan. Orang yang dijauhi justru makin mudah dipengaruhi.
2. Tanyakan dan dengarkan alasannya.
3. Tawarkan sudut pandang dan sumber yang tepercaya, misalnya tokoh agama setempat.
4. Libatkan keluarga atau pembimbing.
5. Laporkan ke pihak berwenang bila ada rencana kekerasan.
# Di lingkungan kerja
Jaga agar rumah ibadah, kegiatan, dan media kantor tidak dipakai menyebarkan kebencian. Aparatur wajib setia kepada Pancasila dan UUD 1945.
? Adikmu mulai mengikuti kajian daring yang mengajarkan bahwa bergaul dengan pemeluk agama lain dilarang. Kamu akan …
+2 menyita ponselnya
+5 menanyakan apa yang menarik baginya, mendiskusikannya, dan mengajaknya bertemu pembimbing agama yang tepercaya
+3 memintanya berhenti mengikuti kajian itu
+4 mengirimkan video dari penceramah lain
+1 membiarkannya karena itu hak pribadinya
= Nilai 5 menjaga kepercayaan adikmu dan memberi pembimbing yang nyata. Melarang atau menyita bisa membuatnya bersembunyi.
! Dialog dulu untuk ajakan yang keliru. Lapor segera bila ada rencana menyakiti orang.`,

"tkp-latihan":`Tutup jawabannya dulu, urutkan kelima pilihan dari yang terbaik, lalu bandingkan.
# Kasus 1: pelayanan
? Kamu bertugas di loket. Seorang ibu menangis karena berkas bantuannya ditolak tanpa penjelasan oleh petugas lain. Kamu akan …
+4 meminta maaf dan memberinya formulir baru
+1 menjelaskan bahwa itu kesalahan petugas lain
+5 menenangkannya, menelusuri alasan penolakan di sistem, menjelaskan cara memperbaikinya, dan memastikan berkasnya diproses lagi
+3 menyarankannya menulis pengaduan
+2 memintanya kembali besok
= Pilihan terbaik menuntaskan masalah tanpa menjelekkan rekan.
# Kasus 2: jejaring dan profesionalisme
? Atasanmu memuji hasil kerjamu di depan umum, padahal sebagian besar dikerjakan rekanmu. Kamu akan …
+3 berterima kasih, lalu menyampaikannya kepada rekanmu setelah rapat
+5 berterima kasih dan langsung menyebut sumbangan rekanmu di forum itu
+4 menjelaskannya kepada atasan secara pribadi keesokan harinya
+2 diam karena takut merusak suasana
+1 menerima pujian itu karena kamu ketua tim
= Mengakui di forum yang sama paling adil bagi rekanmu.
# Kasus 3: TIK
? Aplikasi layanan mendadak lambat ketika antrean sedang ramai. Kamu akan …
+2 meminta warga pulang dan datang lagi besok
+3 menunggu sampai aplikasinya normal
+5 mencatat permohonan secara manual, menghubungi tim teknis, dan memberi tahu warga perkiraan waktunya
+4 menghubungi tim teknis dan meminta warga menunggu
+1 menutup loket
= Layanan tetap berjalan, penyebabnya ditangani, dan warga mendapat kepastian.
# Kasus 4: sosial budaya
? Panitia lomba kantor membagi tim berdasarkan daerah asal. Kamu akan …
+4 ikut saja sambil tetap ramah kepada tim lain
+3 menyarankan nama timnya diganti
+5 mengusulkan pembagian acak supaya semua saling mengenal
+2 tidak ikut lomba
+1 mengajak teman sedaerah supaya menang
= Pembagian acak mengubah penyebab pengelompokan, bukan hanya namanya.`,

"skb":`Nilai akhir dihitung dari **40% SKD + 60% SKB**, keduanya dalam skala 100. Skor SKD diubah dulu dengan membaginya 550 lalu dikali 100.
# Contoh hitungan
| | Peserta A | Peserta B |
| Skor SKD | 420 | 400 |
| SKD skala 100 | 76,4 | 72,7 |
| Nilai SKB | 70 | 75 |
| Nilai akhir | 72,5 | 74,1 |
Selisih 20 poin SKD terkejar oleh 5 poin SKB. Jadi skor SKD yang biasa saja masih bisa menang bila SKB kuat.
# Siapa yang ikut
Peserta yang melewati ambang batas dan masuk peringkat paling banyak tiga kali kuota jabatannya. Kuota 2 berarti paling banyak 6 orang. Bila nilai di batas akhir sama persis, semuanya ikut.
# Bentuk tes
Semua instansi memakai CAT. Sebagian menambah praktik kerja, wawancara, psikotes, atau kesamaptaan. Bobot tiap tes tercantum di pengumuman instansi.
# Rencana lima minggu
1. **Minggu 1**: unduh pengumuman, catat materi pokok jabatanmu, kumpulkan peraturan induknya.
2. **Minggu 2–3**: pelajari tugas instansi dan istilah teknis jabatanmu.
3. **Minggu 4**: latihan soal dan ringkasan satu halaman per topik.
4. **Minggu 5**: simulasi waktu, latihan wawancara atau praktik.
? Skor SKD-mu 440 dan nilai SKB-mu 80. Nilai akhirnya adalah …
+ 72,0
+ 76,0
+ 78,0
+ 80,0
+ 84,0
= Jawabannya D. SKD skala 100: 440 ÷ 550 × 100 = 80. Nilai akhirnya 40% × 80 + 60% × 80 = 32 + 48 = 80.
! Jangan menunggu pengumuman hasil SKD untuk mulai. Jedanya pendek.`,

"asn":`# Siapa ASN
ASN terdiri atas **PNS** dan **PPPK**. PNS diangkat tetap, sedangkan PPPK diangkat berdasarkan perjanjian kerja untuk jangka waktu tertentu.
# Fungsi
1. Pelaksana kebijakan publik
2. Pelayan publik
3. Perekat dan pemersatu bangsa
# Jabatan
| Kelompok | Isinya |
| Manajerial | Pimpinan tinggi utama, madya, pratama, administrator, dan pengawas |
| Nonmanajerial | Jabatan fungsional dan jabatan pelaksana |
# Sistem merit
Kebijakan ASN didasarkan pada kualifikasi, kompetensi, potensi, dan kinerja, serta integritas dan moralitas, tanpa membedakan suku, agama, ras, asal-usul, umur, atau jenis kelamin.
# Kewajiban yang sering ditanya
- Setia dan taat kepada Pancasila, UUD 1945, NKRI, dan pemerintahan yang sah.
- Menjaga netralitas. ASN bebas dari pengaruh semua golongan dan partai politik.
- Bersedia ditempatkan di seluruh wilayah Indonesia.
? Kebijakan ASN yang didasarkan pada kualifikasi, kompetensi, dan kinerja secara adil disebut …
+ sistem merit
+ sistem karier tertutup
+ sistem senioritas
+ sistem kuota
+ sistem patronase
= Jawabannya A. Sistem patronase justru kebalikannya, yaitu pengangkatan berdasarkan kedekatan.`,

"berakhlak":`Nilai dasar ASN dirangkum menjadi BerAKHLAK. Soal biasanya memberi perilaku, lalu menanyakan nilainya.
| Nilai | Intinya | Contoh perilaku |
| Berorientasi pelayanan | Memahami dan memenuhi kebutuhan masyarakat | Memperbaiki alur layanan setelah menerima keluhan |
| Akuntabel | Jujur, bertanggung jawab, cermat | Memakai kendaraan dinas hanya untuk tugas |
| Kompeten | Terus belajar | Mengikuti pelatihan dan membagikan ilmunya |
| Harmonis | Peduli dan menghargai perbedaan | Menolong rekan apa pun latar belakangnya |
| Loyal | Setia pada bangsa dan menjaga rahasia jabatan | Tidak membocorkan dokumen |
| Adaptif | Cepat menyesuaikan diri dan proaktif | Mengusulkan cara baru yang lebih cepat |
| Kolaboratif | Terbuka bekerja sama | Mengajak instansi lain menyelesaikan masalah |
# Semboyan
Employer branding ASN berbunyi "Bangga Melayani Bangsa".
# Yang sering tertukar
- **Harmonis atau kolaboratif?** Menghargai orang yang berbeda: harmonis. Bekerja bersama untuk hasil: kolaboratif.
- **Kompeten atau adaptif?** Meningkatkan kemampuan: kompeten. Menanggapi perubahan: adaptif.
? Seorang pegawai mengembalikan sisa uang perjalanan dinas dan melampirkan bukti lengkap. Nilai yang paling sesuai adalah …
+ kompeten
+ harmonis
+ adaptif
+ akuntabel
+ kolaboratif
= Jawabannya D. Jujur dan bertanggung jawab memakai uang negara adalah inti akuntabel.`,

"disiplin":`Aturannya PP 94/2021 tentang Disiplin Pegawai Negeri Sipil.
# Tingkat hukuman
| Tingkat | Bentuknya |
| Ringan | Teguran lisan, teguran tertulis, pernyataan tidak puas secara tertulis |
| Sedang | Pemotongan tunjangan kinerja 25% selama 6, 9, atau 12 bulan |
| Berat | Penurunan jabatan setingkat lebih rendah selama 12 bulan, pembebasan dari jabatan menjadi pelaksana selama 12 bulan, pemberhentian dengan hormat tidak atas permintaan sendiri |
# Tidak masuk kerja
Tidak masuk tanpa alasan yang sah dihitung kumulatif selama satu tahun. Pemberhentian dapat dijatuhkan bila mencapai 28 hari kerja atau lebih dalam setahun, atau 10 hari kerja terus-menerus.
# Netralitas
Yang dilarang antara lain ikut kampanye, memasang atribut partai, menyatakan dukungan di media sosial, dan memakai fasilitas negara untuk calon. ASN tetap punya hak memilih di bilik suara.
? Menurut PP 94/2021, teguran tertulis termasuk hukuman disiplin tingkat …
+ berat
+ sedang
+ ringan
+ administratif
+ etik
= Jawabannya C. Hukuman ringan terdiri atas teguran lisan, teguran tertulis, dan pernyataan tidak puas secara tertulis.`,

"layananpublik":`Dasar hukumnya UU 25/2009 tentang Pelayanan Publik.
# Yang wajib disediakan penyelenggara
- **Standar pelayanan**: syarat, alur, waktu, biaya, dan produk layanannya.
- **Maklumat pelayanan**: pernyataan sanggup melaksanakan standar itu, dipasang di tempat yang mudah dilihat.
- **Sistem informasi** dan tempat pengaduan.
- **Survei kepuasan masyarakat** secara berkala.
# Asas pelayanan yang sering ditanya
Kepentingan umum, kepastian hukum, kesamaan hak, keseimbangan hak dan kewajiban, keprofesionalan, partisipatif, tidak diskriminatif, keterbukaan, akuntabilitas, perlakuan khusus bagi kelompok rentan, ketepatan waktu, serta kecepatan, kemudahan, dan keterjangkauan.
# Ombudsman
Ombudsman Republik Indonesia mengawasi pelayanan publik menurut UU 37/2008. Yang diperiksanya adalah **maladministrasi**, misalnya penundaan berlarut, penyimpangan prosedur, permintaan imbalan, dan tidak memberi pelayanan.
| Mengadu ke | Untuk |
| Penyelenggara layanan | Langkah pertama |
| SP4N-LAPOR! | Pengaduan daring ke semua instansi |
| Ombudsman | Bila tidak ditanggapi atau ada maladministrasi |
? Pernyataan tertulis yang memuat kesanggupan penyelenggara melaksanakan standar pelayanan disebut …
+ standar operasional prosedur
+ maklumat pelayanan
+ indeks kepuasan masyarakat
+ perjanjian kinerja
+ nota kesepahaman
= Jawabannya B. Standar operasional prosedur mengatur langkah kerja petugas, bukan janji kepada masyarakat.`,

"informasi":`# Keterbukaan informasi publik (UU 14/2008)
Prinsipnya: informasi publik terbuka, kecuali yang dikecualikan. Pengecualian bersifat ketat dan terbatas.
| Jenis informasi | Contoh |
| Diumumkan berkala | Laporan keuangan, kinerja |
| Diumumkan serta-merta | Bencana, wabah |
| Tersedia setiap saat | Daftar informasi, perjanjian dengan pihak ketiga |
| Dikecualikan | Mengganggu penegakan hukum, pertahanan, rahasia pribadi |
Permohonan ditanggapi paling lambat 10 hari kerja dan dapat diperpanjang 7 hari kerja. Pengelolanya disebut PPID. Sengketa diselesaikan Komisi Informasi.
# Pelindungan data pribadi (UU 27/2022)
- **Data umum**: nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan.
- **Data spesifik**: kesehatan, biometrik, genetika, catatan kejahatan, data anak, data keuangan pribadi.
- Data hanya boleh diproses secara sah, terbatas, dan sesuai tujuannya.
- Pemilik data berhak mengetahui, memperbaiki, dan meminta penghapusan datanya.
? Seorang wartawan meminta daftar penerima bantuan lengkap dengan nomor rekeningnya. Tindakan yang tepat adalah …
+ memberikan jumlah dan data yang boleh dibuka, serta menutup data pribadinya
+ menolak semuanya
+ memberikan semuanya karena informasi publik
+ meminta wartawan itu menandatangani janji lalu memberikan semuanya
+ mengabaikan permintaan itu
= Jawabannya A. Kedua undang-undang berlaku bersamaan: informasi umum dibuka, data keuangan pribadi dilindungi.`,

"keuangan":`# Tiga undang-undang induk
| Undang-undang | Isi |
| UU 17/2003 | Keuangan negara |
| UU 1/2004 | Perbendaharaan negara |
| UU 15/2004 | Pemeriksaan pengelolaan dan tanggung jawab keuangan negara |
# Siklus APBN
1. **Penyusunan**: pemerintah menyiapkan rancangan.
2. **Pengajuan**: Presiden menyampaikan RUU APBN dan nota keuangan pada Agustus.
3. **Penetapan**: disetujui DPR paling lambat dua bulan sebelum tahun anggaran.
4. **Pelaksanaan**: 1 Januari sampai 31 Desember.
5. **Pertanggungjawaban**: laporan keuangan diperiksa BPK, lalu disampaikan kepada DPR paling lambat enam bulan setelah tahun anggaran berakhir.
# Pejabat perbendaharaan
| Sebutan | Tugas |
| PA | Menteri atau pimpinan lembaga, pengguna anggaran |
| KPA | Kuasa pengguna anggaran di satuan kerja |
| PPK | Membuat komitmen, misalnya kontrak |
| PPSPM | Menguji tagihan dan menandatangani perintah membayar |
| Bendahara | Menerima, menyimpan, membayar, dan mencatat uang |
# Opini BPK
Wajar tanpa pengecualian, wajar dengan pengecualian, tidak wajar, dan tidak menyatakan pendapat.
? Pejabat yang menandatangani kontrak pengadaan atas nama satuan kerja adalah …
+ bendahara pengeluaran
+ auditor internal
+ pejabat penanda tangan surat perintah membayar
+ pejabat pembuat komitmen
+ kepala bagian umum
= Jawabannya D. Tugasnya sengaja dipisahkan dari yang menguji tagihan dan yang membayar supaya saling mengawasi.`,

"pengadaan":`Aturan pokoknya Perpres 16/2018 yang diubah beberapa kali, antara lain dengan Perpres 12/2021. Periksa perubahan terbarunya sebelum ujian.
# Prinsip
Efisien, efektif, transparan, terbuka, bersaing, adil, dan akuntabel.
# Pelaku utama
| Pelaku | Perannya |
| PA atau KPA | Menetapkan perencanaan dan anggaran |
| PPK | Menyusun spesifikasi, perkiraan harga, dan kontrak |
| Pejabat pengadaan atau pokja pemilihan | Memilih penyedia |
| Penyedia | Mengerjakan sesuai kontrak |
# Cara memilih penyedia
- **E-purchasing**: membeli lewat katalog elektronik.
- **Pengadaan langsung**: untuk nilai kecil.
- **Penunjukan langsung**: keadaan tertentu, misalnya bencana.
- **Tender dan seleksi**: untuk nilai besar, lewat sistem elektronik.
- **Swakelola**: dikerjakan sendiri oleh instansi, instansi lain, atau kelompok masyarakat.
# Etika
Tidak saling memengaruhi, menghindari konflik kepentingan, tidak menerima imbalan, dan menjaga rahasia dokumen.
? Memecah satu paket besar menjadi beberapa paket kecil untuk menghindari tender adalah tindakan yang …
+ dianjurkan supaya cepat
+ boleh bila penyedianya lokal
+ wajib untuk usaha kecil
+ boleh bila disetujui bendahara
+ dilarang karena menghindari persaingan
= Jawabannya E. Pemecahan paket untuk menghindari tender melanggar prinsip bersaing dan terbuka.`,

"administrasi":`UU 30/2014 mengatur cara pejabat mengambil keputusan dan tindakan.
# Asas umum pemerintahan yang baik
Kepastian hukum, kemanfaatan, ketidakberpihakan, kecermatan, tidak menyalahgunakan kewenangan, keterbukaan, kepentingan umum, dan pelayanan yang baik.
# Tiga sumber wewenang
| Sumber | Dari mana | Tanggung jawab |
| Atribusi | Langsung dari UUD atau undang-undang | Penerima |
| Delegasi | Pelimpahan dari pejabat lain dengan peraturan | Berpindah kepada penerima |
| Mandat | Penugasan dari atasan | Tetap pada pemberi mandat |
# Diskresi
Keputusan atas pertimbangan sendiri ketika aturan tidak mengatur, tidak lengkap, atau tidak jelas. Syaratnya: sesuai tujuan, tidak melanggar aturan, sesuai asas umum pemerintahan yang baik, beralasan objektif, tanpa konflik kepentingan, dan beritikad baik.
# Bila warga keberatan
Ajukan keberatan kepada pejabat yang menetapkan, lalu banding administratif kepada atasannya. Setelah itu dapat menggugat ke Pengadilan Tata Usaha Negara.
? Kepala bagian menandatangani surat "atas nama" kepala dinas. Tanggung jawabnya tetap pada kepala dinas. Pelimpahan ini disebut …
+ atribusi
+ delegasi
+ mandat
+ diskresi
+ dekonsentrasi
= Jawabannya C. Pada mandat, penerima bertindak atas nama pemberi. Pada delegasi, tanggung jawabnya ikut berpindah.`,

"naskah":`# Bentuk naskah dinas
| Kelompok | Contoh |
| Arahan | Peraturan, keputusan, surat edaran, instruksi, surat tugas |
| Korespondensi | Nota dinas, surat dinas, surat undangan |
| Khusus | Berita acara, surat kuasa, surat keterangan, perjanjian |
| Lainnya | Laporan, telaahan staf, notula |
# Nota dinas atau surat dinas
Nota dinas dipakai di dalam satu instansi. Surat dinas dipakai untuk pihak di luar instansi.
# Menulis telaahan staf
1. **Persoalan**: satu kalimat.
2. **Praanggapan**: dugaan yang beralasan.
3. **Fakta**: data yang memengaruhi persoalan.
4. **Analisis**: akibat tiap pilihan.
5. **Simpulan dan saran**: tindakan yang diusulkan.
# Kearsipan (UU 43/2009)
- **Arsip dinamis**: masih dipakai dalam kegiatan, terbagi menjadi arsip aktif dan inaktif, termasuk arsip vital.
- **Arsip statis**: tidak dipakai lagi tetapi bernilai sejarah, disimpan permanen oleh lembaga kearsipan.
- **Penyusutan**: pemindahan, pemusnahan sesuai jadwal retensi, dan penyerahan arsip statis.
? Kepala seksi ingin meminta data kepada kepala seksi lain di kantor yang sama. Naskah yang tepat adalah …
+ surat dinas
+ nota dinas
+ surat edaran
+ surat keputusan
+ berita acara
= Jawabannya B. Komunikasi antarpejabat di dalam satu instansi memakai nota dinas.`,

"kebijakan":`# Lima tahap kebijakan
1. **Agenda**: masalah masuk perhatian pemerintah.
2. **Perumusan**: menyusun dan membandingkan pilihan.
3. **Penetapan**: dipilih dan disahkan.
4. **Pelaksanaan**: dijalankan dengan orang, dana, dan aturan.
5. **Evaluasi**: dinilai, lalu dilanjutkan, diperbaiki, atau dihentikan.
# Perencanaan pembangunan (UU 25/2004)
| Dokumen | Jangka waktu |
| RPJP | 20 tahun |
| RPJM | 5 tahun |
| RKP atau RKPD | 1 tahun |
# Menulis tujuan yang baik
Pakai SMART: jelas, terukur, bisa dicapai, relevan, dan punya batas waktu. Contoh: "Menurunkan waktu layanan surat dari tiga hari menjadi satu hari sebelum Juni."
# Input sampai dampak
| Tingkat | Contoh pelatihan petani |
| Masukan | Anggaran, pelatih |
| Keluaran | 200 petani selesai dilatih |
| Hasil | 150 petani memakai cara baru |
| Dampak | Pendapatan petani naik |
? "Jumlah puskesmas yang selesai dibangun" adalah ukuran pada tingkat …
+ masukan
+ proses
+ hasil
+ dampak
+ keluaran
= Jawabannya E. Bangunannya adalah keluaran. Kunjungan warga yang meningkat adalah hasil, dan warga yang lebih sehat adalah dampak.`,

"wawancara":`# Pertanyaan yang sering muncul
- Mengapa memilih instansi dan jabatan ini?
- Ceritakan masalah kerja yang pernah kamu selesaikan.
- Bagaimana bila ditempatkan jauh dari keluarga?
- Apa yang kamu lakukan bila atasan meminta sesuatu yang melanggar aturan?
- Apa kekuranganmu dan bagaimana memperbaikinya?
# Menyusun jawaban dengan STAR
| Bagian | Isinya | Contoh |
| Situasi | Keadaan singkat | Arsip kantor lama tidak tertata |
| Tugas | Peranmu | Saya diminta merapikannya dalam sebulan |
| Aksi | Yang kamu lakukan | Saya membuat daftar, memilah, dan melatih dua rekan |
| Hasil | Angka atau perubahan | Waktu mencari berkas turun dari 30 menit menjadi 5 menit |
Batasi satu cerita paling lama dua menit.
# Praktik kerja
Baca uraian jabatan di pengumuman, lalu latih tugas pokoknya. Calon analis berlatih menulis telaahan satu halaman. Calon pranata komputer berlatih menyelesaikan kasus kecil. Calon guru dan dosen berlatih mengajar sepuluh menit.
# Hari wawancara
Datang lebih awal, berpakaian sesuai ketentuan, jawab langsung ke pokok pertanyaan, dan akui bila tidak tahu.
? Pewawancara bertanya, "Apa kekuranganmu?" Jawaban yang paling baik adalah …
+ "Saya dulu sulit membagi tugas. Sekarang saya menulis pembagiannya di awal dan mengeceknya setiap minggu."
+ "Saya terlalu perfeksionis, jadi hasil kerja saya selalu bagus."
+ "Saya tidak punya kekurangan yang berarti."
+ "Saya sering terlambat, tetapi pekerjaan saya selesai."
+ "Mungkin lebih baik ditanyakan kepada rekan saya."
= Jawabannya A. Jawaban itu jujur, menyebut kekurangan yang nyata, dan menunjukkan cara memperbaikinya.
! Pelajari visi, tugas, dan satu program terbaru instansimu. Itu menunjukkan bahwa pilihanmu sungguh-sungguh.`,

"psikotes":`Tidak semua jabatan memakai tes ini. Lihat bentuk tes di halaman formasimu.
# Psikotes
- Tes kecerdasan mirip TIU: deret, gambar, dan hitungan cepat.
- Tes kepribadian tidak punya kunci. Jawab jujur dan konsisten, karena pernyataan yang sama diulang dengan kata berbeda.
- Tes ketelitian menguji kestabilan. Lebih baik kecepatannya rata daripada cepat di awal lalu turun.
- Tidur cukup sebelum hari tes.
? Dalam tes kepribadian muncul dua pernyataan yang mirip dengan kata berbeda. Sikap yang tepat adalah …
+ menjawabnya berlawanan supaya terlihat seimbang
+ memilih jawaban yang paling ingin didengar instansi
+ mengosongkan salah satunya
+ menjawab keduanya sesuai keadaanmu yang sebenarnya
+ menebak karena tidak ada kuncinya
= Jawabannya D. Pernyataan yang mirip dipakai untuk memeriksa konsistensi. Jawaban jujur paling mudah dijaga sampai akhir.
# Kesehatan
Periksa mata, gigi, dan tekanan darah beberapa minggu sebelumnya supaya masih ada waktu berobat. Ikuti persyaratan yang tertulis di pengumuman instansi dan bicarakan hasilnya dengan dokter.
# Kesamaptaan
Umumnya berisi lari, push-up, sit-up, dan lari angka delapan. Jenis dan penilaiannya mengikuti pengumuman instansi.
1. Mulai beberapa minggu sebelum tes.
2. Naikkan beban sedikit demi sedikit, sediakan hari istirahat.
3. Latih gerakan yang benar lebih dulu, baru jumlahnya.
4. Bila punya riwayat penyakit, pernah cedera, atau merasa nyeri, bicarakan dengan dokter sebelum meneruskan.`,

"tokoh":`Soal sejarah jarang menanyakan tahun saja. Yang diuji biasanya pasangan: siapa melakukan apa, dan apa akibatnya.
# Pasangan yang mirip
| Sering tertukar | Bedanya |
| BPUPKI dan PPKI | BPUPKI menyelidiki persiapan dan merumuskan dasar negara, PPKI mengesahkan UUD pada 18 Agustus 1945 |
| Linggarjati dan Renville | Linggarjati mengakui Jawa, Madura, dan Sumatra. Renville mempersempitnya dengan garis Van Mook |
| Roem-Royen dan KMB | Roem-Royen mengembalikan pemerintah ke Yogyakarta. KMB menghasilkan pengakuan kedaulatan |
| Trikora dan Dwikora | Trikora tentang Irian Barat (1961). Dwikora tentang konfrontasi dengan Malaysia (1964) |
# Peran tokoh di sekitar proklamasi
| Tokoh | Peran |
| Achmad Soebardjo | Menjamin proklamasi dilaksanakan dan ikut menyusun naskahnya |
| Sayuti Melik | Mengetik naskah |
| Soekarni | Mengusulkan Soekarno dan Hatta menandatangani atas nama bangsa Indonesia |
| Fatmawati | Menjahit bendera |
| Latief Hendraningrat | Mengibarkan bendera |
# Cara menjawab soal makna peristiwa
Pilih jawaban yang menyebut nilai di balik tindakannya, misalnya mendahulukan persatuan. Coret jawaban yang hanya mengulang ceritanya.
! Hafalkan pasangan, bukan daftar tahun. Tahun akan ikut teringat.
? Tokoh yang mengusulkan agar naskah proklamasi ditandatangani Soekarno dan Hatta saja adalah …
+ Wikana
+ Sayuti Melik
+ Soekarni
+ Achmad Soebardjo
+ Chaerul Saleh
= Jawabannya C. Semula ada usul agar semua yang hadir menandatanganinya.`,

"dunia":`Dasarnya alinea pertama dan keempat Pembukaan UUD 1945: menolak penjajahan dan ikut melaksanakan ketertiban dunia.
# Garis waktunya
| Tahun | Peristiwa |
| 1950 | Indonesia menjadi anggota ke-60 PBB |
| 1955 | Konferensi Asia Afrika di Bandung, menghasilkan Dasasila Bandung |
| 1957 | Pasukan perdamaian Garuda pertama bertugas di Mesir |
| 1961 | KTT pertama Gerakan Nonblok di Beograd |
| 1967 | ASEAN berdiri melalui Deklarasi Bangkok |
| 1982 | Konvensi Hukum Laut PBB mengakui konsep negara kepulauan |
# Bebas aktif
- **Bebas**: tidak terikat pada blok mana pun dan menentukan sikap sendiri.
- **Aktif**: ikut mencari penyelesaian damai, bukan sekadar menonton.
- Bebas aktif bukan netral pasif. Indonesia tetap bersikap, misalnya mendukung kemerdekaan bangsa yang terjajah.
# Contoh penerapan
Mengirim pasukan perdamaian, menjadi tuan rumah perundingan, dan memberi bantuan kemanusiaan tanpa memihak salah satu pihak yang bertikai.
? Sikap yang paling sesuai dengan politik luar negeri bebas aktif ketika dua negara sahabat bertikai adalah …
+ mendukung negara yang lebih banyak berdagang dengan Indonesia
+ menawarkan diri menjadi penengah perundingan
+ tidak memberi tanggapan apa pun
+ mengikuti sikap negara besar
+ memutus hubungan dengan keduanya
= Jawabannya B. Diam saja tidak aktif, dan memihak karena dagang tidak bebas.`,

"pencegahan":`Penindakan mengurus kasus yang sudah terjadi. Pencegahan menutup celahnya.
# Alat pencegahan yang perlu dikenal
| Alat | Gunanya |
| LHKPN | Pejabat melaporkan harta kekayaannya kepada KPK |
| Unit pengendalian gratifikasi | Menerima laporan gratifikasi di instansi |
| Saluran pengaduan pelanggaran | Melapor dengan identitas dilindungi |
| Deklarasi benturan kepentingan | Menyatakan hubungan yang bisa memengaruhi keputusan |
| Zona integritas | Pembangunan unit menuju wilayah bebas korupsi (WBK) dan birokrasi bersih melayani (WBBM) |
# Tiga celah yang harus ditutup
1. **Kesempatan**: wewenang satu orang tanpa pemeriksaan. Tutup dengan memisahkan tugas pengusul, penyetuju, dan pembayar.
2. **Tekanan**: utang atau gaya hidup. Tutup dengan pembinaan dan pola hidup sederhana.
3. **Pembenaran**: “semua orang juga begitu”. Tutup dengan teladan dan sanksi yang konsisten.
# Ciri jawaban terbaik
Jawabannya mengubah cara kerja, bukan hanya mengimbau. Memisahkan tugas dan membuka informasi lebih kuat daripada meminta pegawai jujur.
? Satu pegawai memilih penyedia, menerima barang, dan mencairkan pembayaran. Perbaikan yang paling tepat adalah …
+ memisahkan ketiga tugas itu kepada orang yang berbeda
+ mengganti pegawai itu setiap bulan
+ memintanya menandatangani pakta integritas
+ menaikkan tunjangannya
+ mengingatkannya sebelum setiap pembelian
= Jawabannya A. Pemisahan tugas menghilangkan kesempatan, siapa pun pegawainya.`,

"wilayah":`# Batas laut dari garis pangkal
| Wilayah | Lebar | Hak Indonesia |
| Laut teritorial | 12 mil laut | Kedaulatan penuh |
| Zona tambahan | sampai 24 mil laut | Mencegah pelanggaran bea cukai, imigrasi, fiskal, dan kesehatan |
| Zona ekonomi eksklusif | sampai 200 mil laut | Hak berdaulat atas sumber daya alam |
Satu mil laut sama dengan 1.852 meter.
# Alur laut kepulauan
Ada tiga alur laut kepulauan Indonesia untuk pelayaran internasional. Kapal asing boleh melintas dengan syarat tidak mengganggu keamanan.
# Batas darat
Indonesia berbatasan darat dengan **Malaysia**, **Papua Nugini**, dan **Timor Leste**.
# Mengapa membangun perbatasan termasuk pertahanan
Warga yang sejahtera dan merasa diperhatikan menjadi penjaga pertama wilayahnya. Sekolah, listrik, dan pasar di perbatasan sama pentingnya dengan pos jaga.
! Kedaulatan penuh berbeda dari hak berdaulat. Di zona ekonomi eksklusif, negara lain tetap bebas berlayar.
? Kapal asing berlayar melintasi zona ekonomi eksklusif Indonesia tanpa menangkap ikan. Sikap yang tepat adalah …
+ menahan kapal itu karena memasuki wilayah kedaulatan
+ memungut pajak pelayaran
+ mengusirnya sampai 12 mil laut
+ membiarkannya melintas sambil tetap mengawasi
+ meminta persetujuan DPR
= Jawabannya D. Di zona itu Indonesia berhak atas sumber dayanya, bukan melarang pelayaran.`,

"presiden":`# Cara dipilih
- Dipilih langsung oleh rakyat dalam satu pasangan yang diusulkan partai politik atau gabungan partai politik.
- Menang bila memperoleh lebih dari 50% suara nasional, dengan sedikitnya 20% suara di lebih dari separuh jumlah provinsi.
- Bila tidak ada yang memenuhi, dua pasangan teratas dipilih lagi oleh rakyat.
# Masa jabatan
Lima tahun, dan sesudahnya dapat dipilih kembali untuk satu kali masa jabatan (Pasal 7).
# Urutan pemberhentian
1. DPR berpendapat Presiden melanggar hukum atau tidak lagi memenuhi syarat.
2. DPR meminta **Mahkamah Konstitusi** memeriksanya. MK memutus paling lama 90 hari.
3. Bila terbukti, DPR meneruskan usul pemberhentian kepada **MPR**.
4. MPR bersidang paling lambat 30 hari. Rapatnya dihadiri sedikitnya 3/4 anggota dan disetujui sedikitnya 2/3 dari yang hadir.
# Kewenangan yang perlu pertimbangan
| Tindakan | Memperhatikan |
| Grasi dan rehabilitasi | Mahkamah Agung |
| Amnesti dan abolisi | DPR |
| Mengangkat duta | DPR |
| Menyatakan perang | Persetujuan DPR |
? Lembaga yang akhirnya memutuskan pemberhentian Presiden adalah …
+ DPR
+ Mahkamah Konstitusi
+ Mahkamah Agung
+ DPD
+ MPR
= Jawabannya E. MK memutus benar tidaknya pendapat DPR, sedangkan yang memberhentikan adalah MPR.`,

"legislasi":`# Lima tahap
1. **Perencanaan**: masuk Program Legislasi Nasional.
2. **Penyusunan**: naskah akademik dan rancangan pasal.
3. **Pembahasan**: DPR bersama Presiden. DPD ikut membahas untuk bidang tertentu.
4. **Pengesahan**: Presiden mengesahkan rancangan yang sudah disetujui bersama.
5. **Pengundangan**: ditempatkan dalam Lembaran Negara.
# Siapa boleh mengajukan
DPR, Presiden, dan DPD. DPD hanya untuk rancangan yang berkaitan dengan otonomi daerah, hubungan pusat dan daerah, pemekaran, sumber daya alam, serta perimbangan keuangan.
# Keadaan khusus
- Disetujui bersama tetapi tidak disahkan dalam **30 hari**: tetap sah menjadi undang-undang.
- Tidak mendapat persetujuan bersama: tidak boleh diajukan lagi dalam masa persidangan itu.
- Keadaan genting: Presiden menetapkan **perppu**, yang harus mendapat persetujuan DPR dalam persidangan berikutnya. Bila ditolak, perppu dicabut.
# Menguji peraturan
Undang-undang terhadap UUD diuji di Mahkamah Konstitusi. Peraturan di bawah undang-undang diuji di Mahkamah Agung.
? DPR dan Presiden sudah menyetujui sebuah rancangan undang-undang. Setelah 30 hari Presiden belum menandatanganinya. Rancangan itu …
+ batal demi hukum
+ dibahas kembali dari awal
+ sah menjadi undang-undang dan wajib diundangkan
+ diputuskan oleh Mahkamah Konstitusi
+ berubah menjadi peraturan pemerintah
= Jawabannya C. Ketentuannya terdapat dalam Pasal 20 ayat (5) UUD 1945.`,

"makna":`# Imbuhan yang maknanya berubah
| Imbuhan | Makna | Contoh |
| ke-an | menderita | kehujanan, kecurian |
| ke-an | terlalu | kebesaran, kepanasan |
| ke-an | hal atau keadaan | keadilan, kebersihan |
| me-kan | menyebabkan jadi | merapikan, meratakan |
| me-i | berulang atau memberi | memukuli, menggarami |
| ter- | tidak sengaja | tertidur, terbawa |
| ter- | paling | tertinggi, terbaik |
# Huruf awal yang luluh
Kata dasar berawalan k, p, s, t luluh setelah me-: **mengirim**, **memakai**, **menyapu**, **menata**. Gugus konsonan tidak luluh: **memproses**, **mentransfer**.
# Mencari makna dari kalimat
1. Baca kalimat sebelum dan sesudahnya.
2. Ganti kata itu dengan setiap pilihan.
3. Pilih yang tidak mengubah maksud kalimat.
! “Mengentaskan warga dari kemiskinan” tepat. “Mengentaskan kemiskinan” keliru karena yang diangkat adalah orangnya.
? Imbuhan ke-an yang bermakna “menderita sesuatu” terdapat pada kata …
+ kerajinan
+ kecopetan
+ kelurahan
+ kepandaian
+ kekecilan
= Jawabannya B. Kekecilan bermakna terlalu kecil, dan kelurahan bermakna tempat.`,

"kosakata":`Analogi menjadi sulit bila artinya tidak dikenal. Hafalkan sepuluh kata setiap hari bersama lawannya.
# Kata dan artinya
| Kata | Arti | Lawan |
| skeptis | kurang percaya | yakin |
| apatis | tidak peduli | peduli |
| impulsif | bertindak tanpa berpikir | terencana |
| eksplisit | dinyatakan terang-terangan | implisit |
| absurd | tidak masuk akal | logis |
| statis | tetap | dinamis |
| abolisi | penghapusan penuntutan | penuntutan |
| moratorium | penghentian sementara | kelanjutan |
| preseden | contoh kejadian terdahulu | hal baru |
| residu | sisa | bahan utuh |
# Jenis hubungan yang paling sering
- Alat dan kegunaan: kompas, arah.
- Sebab dan akibat: virus, penyakit.
- Bagian dan keseluruhan: bab, buku.
- Tingkat: hangat, panas.
- Pelaku dan hasil: penyair, puisi.
# Kalimat jembatan
Buat kalimat pendek dari pasangan soal, lalu masukkan pasangan jawaban ke kalimat yang sama. “Moratorium menghentikan sementara izin” cocok dengan “gencatan senjata menghentikan sementara perang”.
? MORATORIUM : IZIN = …
+ senjata : gudang
+ perang : tentara
+ damai : perjanjian
+ izin : usaha
+ gencatan senjata : perang
= Jawabannya E. Keduanya penghentian sementara atas sesuatu.`,

"aljabar":`# Rumus yang menghemat waktu
| Bentuk | Hasil |
| a² − b² | (a + b)(a − b) |
| (a + b)² | a² + 2ab + b² |
| a² + b² | (a + b)² − 2ab |
| a³ + b³ | (a + b)³ − 3ab(a + b) |
| 1/a + 1/b | (a + b)/ab |
# Pangkat
- Dikali berarti pangkat ditambah: 3² × 3⁴ = 3⁶.
- Dibagi berarti pangkat dikurangi: 5⁶ : 5³ = 5³.
- Dipangkatkan berarti pangkat dikali: (2³)² = 2⁶.
# Memfaktorkan pangkat
3ˣ⁺² + 3ˣ = 90. Keluarkan 3ˣ: 3ˣ × (9 + 1) = 90, jadi 3ˣ = 9 dan x = 2.
# Akar
Sederhanakan dulu sebelum menjumlahkan: √50 + √18 = 5√2 + 3√2 = 8√2 = √128.
! Jangan menjumlahkan isi akarnya. √50 + √18 bukan √68.
? Jika a + b = 10 dan ab = 21, nilai a² + b² adalah …
+ 58
+ 79
+ 100
+ 121
+ 142
= Jawabannya A. 10² − 2 × 21 = 58.`,

"campuran":`Ketiganya diselesaikan dengan cara yang sama: hitung berapa bagian yang selesai dalam satu satuan.
# Kerja bersama
A selesai dalam 6 jam, B dalam 12 jam. Dalam satu jam keduanya menyelesaikan 1/6 + 1/12 = 3/12. Jadi selesai dalam 12/3 = **4 jam**.
Cara cepat untuk dua orang: (6 × 12) ÷ (6 + 12) = 4.
# Pipa dan kebocoran
Pipa pengisi bernilai tambah, lubang pembuangan bernilai kurang: 1/4 + 1/6 − 1/12 = 4/12, jadi penuh dalam 3 jam.
# Campuran dengan jarak kadar
Larutan 25% dicampur larutan 60% menjadi 40%. Jaraknya 15 dan 20. Perbandingan banyaknya dibalik: 20 : 15, atau 4 : 3.
# Pekerja yang pergi di tengah jalan
1. Hitung total pekerjaan: orang × hari.
2. Kurangi yang sudah dikerjakan.
3. Bagi sisanya dengan jumlah orang yang tersisa.
? Dua belas orang menyelesaikan pekerjaan dalam 15 hari. Setelah 5 hari, dua orang pergi. Sisa pekerjaan selesai dalam … hari.
+ 10
+ 11
+ 12
+ 13
+ 14
= Jawabannya C. Sisanya 12 × 10 = 120 hari-orang, dibagi 10 orang.`,

"menebak":`Jawaban salah tidak mengurangi nilai, jadi setiap soal harus diisi. Mencoret dua pilihan menaikkan peluangmu dari 20% menjadi 33%.
# Lima cara mencoret
1. **Angka satuan**: 47 × 23 berakhiran 1, karena 7 × 3 = 21.
2. **Taksiran**: 62,5% dari 803 sedikit di atas 500.
3. **Ganjil atau genap**: hasil kali dengan bilangan genap selalu genap.
4. **Habis dibagi 9**: jumlah angkanya harus habis dibagi 9.
5. **Masuk akal**: dua orang bekerja bersama pasti lebih cepat daripada yang tercepat.
# Kapan meninggalkan soal
Bila setelah 30 detik belum tahu caranya, tandai ragu-ragu, isi tebakan terbaik, lalu lanjut. Kembali lagi bila ada sisa waktu.
# Urutan mengerjakan TIU
| Urutan | Jenis | Alasan |
| 1 | Analogi dan hitung cepat | Paling singkat |
| 2 | Silogisme dan deret | Polanya tetap |
| 3 | Figural | Cepat bila aturannya terlihat |
| 4 | Soal cerita dan analitis | Paling lama |
! Pilihan yang sama dengan salah satu angka di soal sering kali pengecoh.
? Hasil dari 38 × 47 adalah …
+ 1.766
+ 1.783
+ 1.786
+ 1.794
+ 1.806
= Jawabannya C. Hasilnya berakhiran 6 (8 × 7 = 56) dan mendekati 40 × 47 = 1.880 dikurangi 94, yaitu 1.786.`,

"figural-gabung":`# Gabungan dua gambar
Pada soal matriks, gambar ketiga sering dibentuk dari dua gambar sebelumnya. Ada tiga aturan:
| Aturan | Garis yang tersisa |
| Digabung | Semua garis dari kedua gambar |
| Irisan | Hanya garis yang ada di keduanya |
| Beda | Hanya garis yang ada di salah satu gambar |
Uji aturannya pada baris pertama, lalu pastikan berlaku juga di baris kedua sebelum menjawab baris ketiga.
# Petak berjalan
1. Ikuti **satu** petak saja lebih dulu.
2. Hitung langkahnya searah atau berlawanan jarum jam.
3. Ulangi untuk petak kedua. Kecepatannya sering berbeda.
# Beberapa aturan sekaligus
Pisahkan menjadi bentuk, warna, jumlah, dan arah. Coret pilihan yang gagal pada satu aturan. Biasanya tersisa satu tanpa perlu membayangkan gambarnya.
! Bila dua pilihan hanya berbeda satu titik kecil, titik itulah yang sedang diuji.
? Baris pertama: gambar 1 berisi garis tegak dan mendatar, gambar 2 berisi garis mendatar dan miring, gambar 3 berisi garis tegak dan miring. Aturannya adalah …
+ hanya garis yang ada di salah satu gambar
+ irisan
+ digabung
+ diputar 90 derajat
+ dicerminkan
= Jawabannya A. Garis mendatar ada di kedua gambar, jadi hilang.`,

"figural-cermin":`Soal “gambar yang berbeda” biasanya memuat empat hasil putaran dan satu hasil pencerminan.
# Cara tercepat
1. Pilih satu ujung yang mudah dikenali, misalnya bagian yang bertitik.
2. Berdirilah di ujung itu, lalu lihat ke arah mana lengannya berbelok: kiri atau kanan.
3. Lakukan pada semua pilihan. Yang beloknya berlawanan adalah hasil pencerminan.
# Mengapa cara ini berhasil
Putaran tidak mengubah arah belok. Pencerminan selalu membaliknya.
# Latihan sederhana
Gambar huruf F di kertas, putar kertasnya, lalu bandingkan dengan bayangannya di cermin. Setelah beberapa kali, matamu akan mengenalinya tanpa memutar kertas.
| Huruf | Dicerminkan tetap sama? |
| A, H, M, O, T | Ya, pada sumbu tegak |
| F, G, J, L, R | Tidak |
? Huruf yang setelah dicerminkan pada sumbu tegak tetap terlihat sama adalah …
+ F
+ R
+ L
+ M
+ J
= Jawabannya D. Sisi kiri dan kanan huruf M sama.`,

"tkp-waktu":`Kamu punya sekitar 40 detik per soal. TKP tidak punya jawaban salah, tetapi selisih nilai 5 dan 3 di 45 soal mencapai 90 poin.
# Urutan membaca
1. Baca kalimat terakhir dulu: siapa kamu dan apa yang diminta.
2. Tentukan aspeknya: pelayanan, kerja sama, budaya, teknologi, profesionalisme, atau antiradikalisme.
3. Cari pilihan yang bertindak langsung, menyelesaikan penyebabnya, dan melibatkan pihak yang tepat.
# Pembagian waktu
| Menit | Yang dikerjakan |
| 0–25 | Semua soal, isi jawaban pertama yang terasa tepat |
| 25–28 | Soal yang ditandai ragu-ragu |
| 28–30 | Pastikan tidak ada yang kosong |
# Tanda jawaban bernilai rendah
- Menunggu, membiarkan, atau menyerahkan sepenuhnya kepada orang lain.
- Menyelesaikan hari ini, tetapi masalahnya terulang besok.
- Baik hati, tetapi melanggar aturan.
! Jangan mengubah jawaban hanya karena ragu. Ubah bila kamu menemukan alasannya.
? Kamu menemukan antrean berantakan setiap Senin. Pilihan yang paling mungkin bernilai 5 adalah …
+2 meminta warga lebih sabar
+3 membantu menertibkan antrean hari itu
+5 menertibkan antrean dan mengusulkan sistem jadwal kedatangan
+4 mengusulkan tambahan petugas pada hari Senin
+1 menunggu keadaan mereda
= Masalah hari ini tertangani dan penyebabnya ikut diselesaikan. Menambah petugas baik, tetapi belum menyentuh cara antre.`,

"tkp-digital":`Banyak soal baru memindahkan loket ke layar: keluhan lewat media sosial, aplikasi yang gagal, dan warga yang tidak terbiasa.
# Empat pegangan
- **Jangan menyebar data**: pindahkan pembicaraan ke pesan pribadi bila menyangkut identitas.
- **Beri kepastian**: sebutkan kapan warga mendapat jawaban.
- **Sediakan jalan lain**: warga yang tidak bisa memakai aplikasi tetap harus terlayani.
- **Perbaiki sumbernya**: catat keluhan yang berulang dan sampaikan kepada pengelola.
# Bandingkan jawabannya
| Situasi | Bernilai sedang | Bernilai tinggi |
| Warga marah di kolom komentar | Membalas permintaan maaf | Membalas singkat, menghubungi pribadi, dan mengabarkan hasilnya |
| Aplikasi gagal | Meminta mencoba lagi | Memproses lewat jalur manual sambil melaporkan gangguannya |
| Lansia bingung | Memberi buku panduan | Mendampinginya sampai selesai |
? Akun media sosial kantormu menerima keluhan bahwa berkas hilang. Kamu adminnya. Kamu …
+1 menghapus komentar itu agar tidak dibaca orang
+2 menjawab bahwa berkas tidak mungkin hilang
+5 meminta detailnya lewat pesan pribadi, menelusurinya, dan mengabarkan hasilnya
+3 membalas dengan permintaan maaf
+4 meneruskan keluhan itu ke bagian terkait dan memberi tahu pengirimnya
= Meneruskan sudah baik, tetapi nilai tertinggi ada pada yang mengawal sampai selesai.`,

"tkp-atasan":`# Bila perintahnya benar, tetapi berat
Jalankan, sampaikan risikonya sejak awal, dan tawarkan pilihan. Menolak langsung atau diam sampai gagal sama-sama bernilai rendah.
# Bila perintahnya melanggar aturan
1. Tolak dengan sopan dan jelaskan alasannya.
2. Tawarkan cara yang benar untuk mencapai tujuan yang sama.
3. Bila tetap dipaksa, gunakan saluran pelaporan.
# Bila ada dua tugas mendesak
| Langkah | Alasannya |
| Bandingkan dampak dan tenggatnya | Yang ramai belum tentu yang penting |
| Sampaikan kepada kedua pemberi tugas | Mereka bisa menyepakati urutannya |
| Kerjakan sesuai kesepakatan | Tidak ada pihak yang merasa ditinggalkan |
# Kata kunci
Loyal bukan berarti menurut pada semua hal. Loyal berarti setia kepada negara, aturan, dan tujuan pelayanan.
? Atasan memintamu membuat laporan dengan angka yang lebih baik daripada kenyataan. Kamu …
+3 menanyakan alasannya dan meminta waktu
+5 menyampaikan angka sebenarnya beserta rencana perbaikannya
+1 mengubahnya karena perintah
+4 menolak dan menjelaskan aturan pelaporan
+2 meminta rekan lain mengerjakannya
= Menolak sudah benar, tetapi yang tertinggi juga memberi jalan keluar bagi masalah yang membuat atasan khawatir.`,

"tkp-keyakinan":`# Yang diuji
Bukan pengetahuan agama, tetapi caramu menghormati tanpa mengorbankan pekerjaan dan tanpa memaksa orang lain.
# Tiga batas yang aman
- Memberi ruang beribadah, tanpa menilai cara orang lain beribadah.
- Mengikuti kebiasaan setempat selama tidak melanggar keyakinanmu dan aturan.
- Menghentikan ejekan, tanpa mempermalukan pelakunya.
# Contoh keadaan
| Keadaan | Sikap yang kuat |
| Jadwal rapat berbenturan dengan ibadah | Usulkan waktu tetap yang memberi ruang bagi semua |
| Makanan rapat tidak bisa dimakan sebagian orang | Tanyakan kebutuhan sejak undangan dikirim |
| Rekan menolak bersalaman | Hormati, dan jelaskan kepada pihak yang bingung |
| Dekorasi hari raya | Beri ruang yang setara bagi semua kelompok |
! Toleransi tidak meminta kamu ikut mempercayai. Cukup menghormati dan bersikap adil.
? Kantormu memesan makanan rapat, dan dua peserta tidak bisa memakannya karena keyakinan. Kamu panitia. Kamu …
+4 segera memesan makanan pengganti untuk mereka
+2 meminta maaf kepada mereka
+3 menawarkan buah dan minuman yang tersedia
+5 memesan pengganti dan menambahkan pertanyaan kebutuhan makanan di undangan berikutnya
+1 menganggapnya risiko mereka
= Kebutuhan hari itu terpenuhi, dan kejadian serupa dicegah.`,

"jenjang":`# Dua kelompok jabatan (UU 20/2023)
| Kelompok | Isinya |
| Manajerial | Pimpinan tinggi utama, madya, dan pratama, administrator, pengawas |
| Nonmanajerial | Jabatan fungsional dan jabatan pelaksana |
# Jenjang jabatan fungsional
- **Keahlian**: ahli pertama, ahli muda, ahli madya, ahli utama.
- **Keterampilan**: pemula, terampil, mahir, penyelia.
Lulusan S-1 dan D-IV umumnya mulai dari ahli pertama. Lulusan D-III mulai dari terampil.
# Yang menentukan kenaikan
Kinerja, kompetensi, dan kebutuhan instansi. Uji kompetensi biasanya diperlukan untuk naik jenjang.
# Istilah yang sering tertukar
- **Pangkat** menunjukkan tingkat seseorang dalam susunan kepegawaian.
- **Jabatan** menunjukkan tugas dan tanggung jawabnya.
- **Mutasi** adalah perpindahan tugas, bukan selalu hukuman.
? Statistisi ahli pertama termasuk jabatan …
+ administrator
+ pengawas
+ fungsional keahlian
+ pimpinan tinggi pratama
+ fungsional keterampilan
= Jawabannya C. Jenjang “ahli” menunjukkan kelompok keahlian.`,

"masacpns":`# Status dan penghasilan
- Masa percobaan berlangsung **satu tahun** dan disebut masa prajabatan.
- Gaji pokok dibayar **80%** selama masa itu. Tunjangan mengikuti ketentuan instansi.
- Diangkat menjadi PNS setelah lulus pelatihan dasar serta sehat jasmani dan rohani.
# Pelatihan dasar
Isinya sikap perilaku bela negara, nilai dasar ASN BerAKHLAK, kedudukan dan peran ASN, serta kompetensi teknis bidang.
Peserta biasanya menyusun **rancangan aktualisasi**: satu masalah nyata di unit kerja, gagasan penyelesaian, dan bukti penerapannya.
# Yang membuat gagal
- Memberi keterangan atau bukti yang tidak benar saat melamar.
- Dijatuhi hukuman disiplin tingkat sedang atau berat.
- Menjadi anggota atau pengurus partai politik.
- Mengundurkan diri. Sebagian instansi mengenakan ganti rugi.
! Kebiasaan kecil dinilai sejak hari pertama: hadir tepat waktu, mencatat tugas, dan bertanya bila tidak jelas.
? Gaji pokok yang diterima selama berstatus CPNS adalah …
+ 50%
+ 70%
+ 80%
+ 90%
+ 100%
= Jawabannya C. Setelah diangkat menjadi PNS, gaji pokok dibayar penuh.`,

"spip":`Dasarnya PP 60/2008 tentang Sistem Pengendalian Intern Pemerintah (SPIP).
# Lima unsur SPIP
1. Lingkungan pengendalian
2. Penilaian risiko
3. Kegiatan pengendalian
4. Informasi dan komunikasi
5. Pemantauan
# Menilai risiko
| Langkah | Pertanyaannya |
| Mengenali | Apa yang bisa membuat tujuan gagal? |
| Mengukur | Seberapa mungkin dan seberapa besar akibatnya? |
| Menangani | Dihindari, dikurangi, dibagi, atau diterima? |
| Memantau | Apakah penanganannya berhasil? |
# Contoh
Risiko: laporan terlambat karena data dari daerah belum masuk. Kemungkinannya tinggi dan akibatnya sedang. Penanganan: templat tunggal, pengingat otomatis, dan petugas pengganti.
# Siapa yang memeriksa
APIP memeriksa dari dalam. BPK memeriksa dari luar.
? Memisahkan tugas pencatat dan penyimpan uang termasuk unsur …
+ lingkungan pengendalian
+ kegiatan pengendalian
+ penilaian risiko
+ informasi dan komunikasi
+ pemantauan
= Jawabannya B. Pemisahan fungsi adalah tindakan untuk mencegah kesalahan dan kecurangan.`,

"spbe":`# Dua aturan yang perlu dikenal
| Aturan | Isi |
| Perpres 95/2018 | Sistem pemerintahan berbasis elektronik (SPBE) |
| Perpres 39/2019 | Satu Data Indonesia |
# Tujuan SPBE
Tata kelola yang bersih, efektif, dan transparan, serta layanan yang terpadu. Aplikasi yang sama tidak perlu dibuat berulang oleh setiap instansi.
# Prinsip Satu Data Indonesia
1. Memenuhi standar data.
2. Memiliki metadata, yaitu keterangan tentang data itu.
3. Memenuhi kaidah interoperabilitas, supaya bisa dipertukarkan antarsistem.
4. Memakai kode referensi dan data induk.
# Keamanan
- Berikan akses seperlunya, bukan kepada semua orang.
- Catat siapa membuka data.
- Pisahkan data umum dan data yang dilindungi.
? Dua aplikasi pemerintah bisa saling bertukar data tanpa mengetik ulang. Sifat ini disebut …
+ interoperabilitas
+ transparansi
+ digitalisasi
+ akuntabilitas
+ sentralisasi
= Jawabannya A. Interoperabilitas berarti sistem yang berbeda dapat bekerja sama.`,

"datakerja":`Hampir semua jabatan diminta membaca tabel lalu memberi saran. Yang dinilai adalah ketepatan simpulannya.
# Tiga pertanyaan sebelum menyimpulkan
1. Dari mana datanya dan kapan diambil?
2. Berapa jumlah dasarnya? Naik 100% dari 2 menjadi 4 tidak sama artinya dengan dari 2.000 menjadi 4.000.
3. Apakah ada sebab lain yang mungkin?
# Memilih bentuk
| Yang ingin ditunjukkan | Bentuk |
| Perubahan dari waktu ke waktu | Garis |
| Perbandingan antarkelompok | Batang |
| Bagian dari keseluruhan | Batang bertumpuk atau lingkaran dengan sedikit bagian |
| Angka persis | Tabel |
# Ukuran pemusatan
Rata-rata mudah tertarik nilai yang sangat besar. **Median** lebih mewakili bila ada nilai ekstrem, misalnya data penghasilan.
# Menulis simpulan
Satu kalimat berisi temuan, angka pendukung, dan artinya bagi keputusan.
? Penghasilan lima pedagang: 2, 2, 3, 3, dan 20 juta. Ukuran yang paling mewakili pedagang pada umumnya adalah …
+ rata-rata, 6 juta
+ jumlah, 30 juta
+ nilai terbesar, 20 juta
+ median, 3 juta
+ selisih, 18 juta
= Jawabannya D. Satu nilai 20 juta menarik rata-ratanya ke atas.`,

"esai":`# Kerangka lima bagian
1. **Masalah**: satu kalimat, siapa yang terdampak.
2. **Bukti**: satu atau dua angka atau aturan.
3. **Penyebab**: yang paling besar pengaruhnya, bukan semuanya.
4. **Usulan**: dua langkah yang bisa dijalankan, beserta pelaksananya.
5. **Risiko**: apa yang bisa gagal dan cadangannya.
# Pembagian waktu 60 menit
| Menit | Kegiatan |
| 0–10 | Membaca soal dan membuat kerangka |
| 10–50 | Menulis |
| 50–60 | Membaca ulang, memperbaiki ejaan, menghitung kata |
# Yang menaikkan nilai
- Menyebut nama aturan dengan benar.
- Usulan sesuai dengan wewenang jabatan yang dilamar.
- Kalimat pendek dan satu gagasan setiap paragraf.
# Yang menurunkan nilai
Mengulang soal, memakai kata besar tanpa isi, dan mengusulkan hal yang memerlukan anggaran tanpa batas.
? Pembuka esai yang paling kuat adalah …
+ Sejak dahulu kala, manusia membutuhkan pelayanan.
+ Pelayanan publik adalah hal yang sangat penting sekali.
+ Banyak sekali masalah pelayanan di negeri ini.
+ Pada kesempatan ini saya akan membahas pelayanan publik.
+ Empat dari sepuluh pemohon di kantor ini harus datang dua kali karena syaratnya tidak jelas.
= Jawabannya E. Masalahnya jelas, terukur, dan langsung menuju pokok bahasan.`
};
