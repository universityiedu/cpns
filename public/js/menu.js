/* MENU PESERTA. Ini isi bawaan. Admin bisa mengubah nama, urutan, gambar, tujuan, dan menambah menu dari halaman Kelola.
   {id, n nama, d keterangan, i gambar, h tujuan, f isi singkat, l label kecil, t tulisan tombol, bayar, mati} */
const MENU_BAWAAN=[
 {id:"tryout",n:"Simulasi tryout SKD",d:"Rasakan ujian penuh dengan soal sulit dan waktu yang terus berjalan.",i:"o-tryout",h:"#tryout",f:["110 soal TWK, TIU, dan TKP","Skor langsung keluar","Paket ditambah berkala"],bayar:false},
 {id:"analisis",n:"Analisis peluang lolos",d:"Bandingkan skormu dengan pesaing di jabatan yang kamu incar.",i:"o-analisis",h:"#analisis",f:["Peluang masuk SKB","Prediksi skor untuk lolos","Posisi mirip yang lebih longgar"],bayar:true},
 {id:"formasi",n:"Info formasi CPNS 2026",d:"Tugas, gaji, syarat, SKB, dan perkiraan pelamar 730 jabatan.",i:"o-formasi",h:"#posisi",f:[],bayar:false},
 {id:"belajar",n:"Materi dan latihan soal",d:"Materi per topik, latihan dengan pembahasan, dan kartu hafalan.",i:"o-belajar",h:"#belajar",f:[],bayar:false},
 {id:"jadwal",n:"Jadwal dan persiapan ujian",d:"Hitung mundur, rencana belajar, dan daftar berkas.",i:"o-jadwal",h:"#linimasa",f:[],bayar:false},
 {id:"artikel",n:"Artikel dan strategi",d:"Kabar seleksi dan cara belajar yang bisa langsung dicoba.",i:"o-artikel",h:"#artikel",f:[],bayar:false}
];
let MENU=MENU_BAWAAN;
/* menu bawaan punya halaman program yang terbuka untuk umum. Menu buatan admin langsung ke tujuannya */
const PROG=["tryout","analisis","formasi","belajar","jadwal","artikel"];
const hProg=m=>PROG.includes(m.id)&&MENU_BAWAAN.find(b=>b.id===m.id).h===m.h?"#program-"+m.id:m.h;
const luarM=h=>/^https/.test(h)?' target="_blank" rel="noopener"':"",
/* ajakan di setiap kartu menu. Harga sengaja tidak ditulis di sini, hanya di kartu langganan dan saat membuka analisis */
AJAK={tryout:"Mulai tryout",analisis:"Lihat peluang",formasi:"Cari jabatan",belajar:"Mulai belajar",jadwal:"Buka jadwal",artikel:"Baca artikel"},ajakM=m=>esc(m.t||AJAK[m.id]||"Buka"),labelM=m=>m.l?`<i class="lbl-m">${esc(m.l)}</i>`:"";
/* menu lama yang tersimpan dengan gambar s-… otomatis memakai gambar o-… yang baru */
const gmbM=i=>String(i).replace(/^s-(?=(tryout|analisis|formasi|belajar|jadwal|artikel)$)/,"o-");
const gambarMenu=(m,k,h)=>`<a class="km km-${k}${/^o-/.test(gmbM(m.i))?" km-o":""}" href="${esc(h)}"${luarM(h)}><span class="km-t"><b>${esc(m.n)}</b><span>${esc(m.d)}</span>${m.f?.length?`<ul>${m.f.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</span><em>${ajakM(m)}</em>${labelM(m)}<img src="assets/${gmbM(m.i)}.webp" alt=""></a>`;
/* dua menu pertama tampil besar, sisanya kartu kecil */
const WM=["mag","deep","sky","pink","grey","blue"],menuA=()=>MENU.filter(m=>!m.mati);
const kartuMenu=umum=>menuA().map((m,i)=>gambarMenu(m,WM[i%6]+(i<2?" km-b":""),umum?hProg(m):m.h)).join("");
/* kotak Program di kepala halaman depan */
const kotakProg=()=>`<div class="mnk">${menuA().map((m,i)=>{const h=hProg(m);return`<a class="mk-${WM[i%6]}${i<2?" mk-b":""}" href="${esc(h)}"${luarM(h)}><img src="assets/${gmbM(m.i)}.webp" alt=""><span><b>${esc(m.n)}${labelM(m)}</b><small>${esc(m.d)}</small></span><em>${ajakM(m)}</em></a>`}).join("")}</div>`;
function segarkanMenu(){$$("#ld-to .mj").length&&segarkanMeja();pasang($("#ld-menu"),kartuMenu(true));pasang($("#b-menu"),kartuMenu());pasang($("#mn-i"),kotakProg())}
/* status paket di landing mengikuti akun yang sedang masuk */
function segarkanMeja(){for(const m of $$("#ld-to .mj")){const b=AKUN?terbaik(m.dataset.k):null;m.querySelector(".mj-l span").textContent=b?`Terbaik ${b.s}`:"110 soal"}}
