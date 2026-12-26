/* Pemeriksaan semua isi yang disimpan admin. Yang tidak dikenal dibuang, yang salah ditolak dengan pesan jelas. */
export class Salah extends Error{}
const tolak=p=>{throw new Salah(p)};
const teks=(v,m,n,wajib=true)=>{v=typeof v==="string"?v.replace(/[\u0000-\u0008\u000b-\u001f]/g,"").trim():"";if(wajib&&!v)tolak(`${n} belum diisi.`);if(v.length>m)tolak(`${n} terlalu panjang, maksimal ${m} karakter.`);return v};
const angka=(v,a,b,n)=>{v=Number(v);if(!Number.isFinite(v)||v<a||v>b)tolak(`${n} harus antara ${a} dan ${b}.`);return v};
const tanggal=(v,n)=>/^\d{4}-\d{2}-\d{2}$/.test(v||"")&&!Number.isNaN(Date.parse(v))?v:tolak(`${n} belum benar.`);
/* tautan: https, mailto, wa.me, atau halaman di situs ini (#halaman). javascript: dan sejenisnya ditolak */
const tautan=(v,n="Tautan",wajib=true)=>{v=teks(v,500,n,wajib);if(!v)return"";if(/^#[\w-]+$/.test(v)||/^mailto:[^\s<>"]+$/i.test(v))return v;try{const u=new URL(v);if(u.protocol==="https:")return u.href}catch{}return tolak(`${n} harus diawali https:// atau # untuk halaman di situs ini.`)};
const gambar=v=>/^api\/gambar\/[a-z0-9]{8,40}$/.test(v||"")||/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(v||"")?v:tautan(v,"Alamat gambar");
const ruas=r=>(Array.isArray(r)?r:[]).slice(0,400).map(x=>{const t=typeof x?.[0]==="string"?x[0].slice(0,8000):"";const f=String(x?.[1]||"").replace(/[^bi]/g,"").slice(0,2);let u="";if(x?.[2])u=tautan(x[2]);return u?[t,f,u]:f?[t,f]:[t]}).filter(x=>x[0]);
export const blok=B=>{if(!Array.isArray(B))tolak("Isi tulisan belum benar.");if(B.length>400)tolak("Tulisan terlalu panjang.");const o=B.map(b=>{if(["p","h2","h3","q"].includes(b?.t))return{t:b.t,r:ruas(b.r)};if(["ul","ol"].includes(b?.t))return{t:b.t,b:(Array.isArray(b.b)?b.b:[]).slice(0,100).map(ruas).filter(r=>r.length)};if(b?.t==="img")return{t:"img",s:gambar(b.s),a:teks(b.a,200,"Keterangan gambar",false)};return null}).filter(b=>b&&(b.t==="img"||(b.r||b.b).length));if(!o.length)tolak("Isi tulisan masih kosong.");return o};
const IKON=["s-tryout","s-analisis","s-formasi","s-belajar","s-jadwal","s-artikel","s-bayar","siap","tryout","rasio","posisi","gedung","latihan","materi","menu","artikel","banding","kartu","piala","mahkota","twk","tiu","tkp","l-segera","l-target","l-ujian","l-lampu","l-naik","l-kalender","l-baca","l-latih","o-tryout","o-analisis","o-formasi","o-belajar","o-jadwal","o-artikel","o-latihan","o-target","o-progres","o-instansi","o-tim","o-akun","o-bayar"];
const daftar=(v,m,n,f)=>{if(!Array.isArray(v))tolak(`${n} belum benar.`);if(v.length>m)tolak(`${n} maksimal ${m} baris.`);return v.map(f)};
/* topik SKB hanya untuk soal latihan, bukan paket tryout SKD */
export const TOPIK_SKB=["asn","publik","keuangan","administrasi"];
export const TOPIK_SAH=["nasionalisme","integritas","belanegara","pilar","bahasa","verbal","numerik","figural","layanan","jejaring","budaya","tik","profesional","radikal"];
/* KOLEKSI: disimpan per id. DAFTAR: disimpan utuh. */
export const KOLEKSI={
 artikel:d=>({k:teks(d.k,40,"Kategori"),j:teks(d.j,160,"Judul"),t:tanggal(d.t,"Tanggal"),m:angka(d.m||3,1,60,"Lama baca"),isi:blok(d.isi),draf:!!d.draf}),
 materi:d=>({tes:["TWK","TIU","TKP","SKB"].includes(d.tes)?d.tes:tolak("Pilih kelompok materi."),latih:TOPIK_SAH.includes(d.latih)||TOPIK_SKB.includes(d.latih)?d.latih:"",j:teks(d.j,160,"Judul"),m:angka(d.m||5,1,60,"Lama baca"),isi:blok(d.isi),draf:!!d.draf}),
 halaman:d=>({j:teks(d.j,160,"Judul"),isi:blok(d.isi),draf:!!d.draf}),
 soal:d=>({t:TOPIK_SAH.includes(d.t)||TOPIK_SKB.includes(d.t)?d.t:tolak("Pilih topik soal."),s:teks(d.s,3000,"Soal"),o:(o=>{if(!Array.isArray(o)||o.length!==5)tolak("Isi lima pilihan jawaban.");o=o.map((x,i)=>teks(x,600,`Pilihan ${i+1}`));if(new Set(o).size<5)tolak("Ada pilihan jawaban yang sama.");return o})(d.o),x:teks(d.x,2000,"Pembahasan",false),g:d.g?gambar(d.g):"",draf:!!d.draf})
};
/* bagian halaman depan yang bisa diatur, sesuai data-bg di index.html */
export const BAGIAN_DEPAN=["hitung","menu","tryout","analisis","kartu","formasi","tahap","harga","tanya","tutup"];
export const DAFTAR={
 depan:v=>{const o=daftar(v,BAGIAN_DEPAN.length,"Halaman depan",b=>BAGIAN_DEPAN.includes(b?.id)?{id:b.id,mati:!!b.mati}:tolak("Bagian halaman depan tidak dikenal."));if(new Set(o.map(b=>b.id)).size<BAGIAN_DEPAN.length)tolak("Daftar bagian halaman depan belum lengkap.");return o},
 /* logo instansi yang diunggah admin: {kode instansi: alamat gambar} */
 logo:v=>{if(!v||typeof v!=="object"||Array.isArray(v))tolak("Logo belum benar.");const o={};for(const[k,x]of Object.entries(v).slice(0,60))if(/^[a-z]{2,20}$/.test(k)&&x)o[k]=gambar(x);return o},
 /* tulisan yang diganti admin: [halaman atau *, tulisan asli dengan # sebagai angka, tulisan baru dengan {1} sebagai angka pertama] */
 tulisan:v=>daftar(v,1500,"Tulisan",t=>[/^([a-z]{2,20}|\*)$/.test(t?.[0]||"")?t[0]:tolak("Halaman tulisan belum benar."),teks(t[1],900,"Tulisan asli"),teks(t[2],1200,"Tulisan baru",false)]),
 menu:v=>daftar(v,16,"Menu",m=>({id:teks(m.id,40,"Kode menu"),n:teks(m.n,40,"Nama menu"),d:teks(m.d,140,"Keterangan menu",false),i:IKON.includes(m.i)?m.i:"menu",h:tautan(m.h,"Tujuan menu"),f:daftar(m.f||[],6,"Isi menu",x=>teks(x,60,"Isi menu")),bayar:!!m.bayar,mati:!!m.mati,l:teks(m.l,14,"Label menu",false),t:teks(m.t,18,"Tulisan tombol",false)})),
 /* sorotan di beranda peserta: kartu yang bisa diberi tanggal tampil */
 sorotan:v=>daftar(v,8,"Sorotan",x=>{const a=x.a?tanggal(x.a,"Tanggal mulai"):"",z=x.z?tanggal(x.z,"Tanggal selesai"):"";if(a&&z&&z<a)tolak("Tanggal selesai sorotan lebih awal daripada tanggal mulai.");return{j:teks(x.j,70,"Judul sorotan"),d:teks(x.d,180,"Isi sorotan",false),t:teks(x.t,24,"Tulisan tombol",false),h:x.h?tautan(x.h,"Tujuan sorotan"):"",i:IKON.includes(x.i)?x.i:x.i?gambar(x.i):"",w:["mag","deep","blue","sky","pink"].includes(x.w)?x.w:"mag",a,z,mati:!!x.mati}}),
 tanya:v=>daftar(v,60,"Tanya jawab",q=>[teks(q[0],200,"Pertanyaan"),teks(q[1],1500,"Jawaban")]),
 jadwal:v=>{const o=daftar(v,60,"Jadwal",j=>{const a=tanggal(j[1],"Tanggal mulai"),b=tanggal(j[2],"Tanggal selesai");if(b<a)tolak(`Tanggal selesai "${j[0]}" lebih awal daripada tanggal mulai.`);return[teks(j[0],100,"Nama tahap"),a,b,["adm","skd","skb","akhir"].includes(j[3])?j[3]:tolak("Pilih fase jadwal."),teks(j[4],200,"Catatan",false)]});if(!o.length)tolak("Jadwal tidak boleh kosong.");return o},
 pelamar:v=>{const o={tanggal:teks(v.tanggal,60,"Tanggal data"),tambah:angka(v.tambah,1,2,"Perkiraan tambahan pelamar"),lolosAdm:angka(v.lolosAdm,.3,1,"Porsi lolos administrasi"),d:{}};for(const[k,x]of Object.entries(v.d||{}).slice(0,60))if(/^[a-z]{2,20}$/.test(k))o.d[k]={pelamar:Math.round(angka(x.pelamar,0,5e6,"Jumlah pelamar")),f:Math.round(angka(x.f,0,5e5,"Jumlah formasi"))};return o},
 pengaturan:v=>({judul:teks(v.judul,90,"Judul depan"),sub:teks(v.sub,200,"Kalimat depan"),umum:teks(v.umum,240,"Pengumuman",false),segera:teks(v.segera,90,"Kabar paket baru",false),umumUrl:v.umumUrl?tautan(v.umumUrl,"Tautan pengumuman"):"",harga:Math.round(angka(v.harga,1000,1e7,"Harga analisis")),sampai:tanggal(v.sampai,"Tanggal akhir akses"),pemilik:teks(v.pemilik,100,"Nama pengelola",false),email:teks(v.email,120,"Email pengelola",false),wa:teks(v.wa,20,"Nomor WhatsApp",false).replace(/[^\d]/g,"").replace(/^0/,"62"),alamat:teks(v.alamat,240,"Alamat",false)})
};
