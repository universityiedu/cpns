/* ============================================================
   SEMUA RUTE /api/*
   buatApi({simpan,env,ambil}) menghasilkan fungsi tangani(permintaan).
   simpan = tempat data {ambil(k), taruh(k,v,{baru}), hapus(k), daftar(awalan)}
   ============================================================ */
import {sha,sama,acakTeks,sandiSementara,kunciSandi,cocokSandi,buatSesi,bacaSesi} from "./keamanan.mjs";
import {KOLEKSI,DAFTAR,Salah} from "./bersih.mjs";
import {hitungPeta,ANGGAPAN} from "./model.mjs";
import {PAKET_BAWAAN,STANDAR,isiBawaan,hitungIsi,lengkap,siapkan,nilaiKunci,untukAdmin,bersihkan} from "./tryout.mjs";

export const BAWAAN={judul:"Siap tes CPNS, tahu peluangmu",sub:"Kerjakan tryout SKD, lalu lihat seberapa dekat skormu dengan formasi impian.",umum:"",umumUrl:"",segera:"Paket tryout ditambah secara berkala",harga:25000,sampai:"2027-05-31",pemilik:"",email:"",wa:"",alamat:""};
const HARI=864e5,rapiEmail=e=>typeof e==="string"&&e.length<=120&&/^[^\s@~\/]+@[^\s@~\/]+\.[^\s@~\/]+$/.test(e.trim())?e.trim().toLowerCase():null;
const terbalik=t=>(9e12-t).toString(36).padStart(9,"0"); // kunci terbaru muncul lebih dulu

export function buatApi({simpan,env,ambil=globalThis.fetch,jam=()=>Date.now()}){
 const rahasia=()=>env("SITE_SECRET"),iter=+env("PUTARAN_SANDI")||600000;
 const siapBayar=()=>!!env("MIDTRANS_SERVER_KEY"),nyata=()=>env("MIDTRANS_PRODUCTION")==="true";
 const galat=(status,pesan,lain={})=>({status,data:{galat:pesan,...lain}}),ok=(data={},lain={})=>({status:200,data,...lain});
 const idEmail=async e=>(await sha("akun|"+e)).slice(0,24),akun=id=>simpan.ambil("akun/"+id),taruhAkun=a=>simpan.taruh("akun/"+a.id,a);
 const isi=async b=>await simpan.ambil("isi/"+b),pengaturan=async()=>({...BAWAAN,...await isi("pengaturan")});
 /* paket tryout: urutan dan nama dari admin, isi bawaan dipakai bila admin belum mengubahnya */
 /* paket bawaan baru otomatis ditambahkan di akhir daftar yang pernah diubah admin. Paket bawaan memang tidak bisa dihapus, hanya disembunyikan */
 const daftarPaket=async()=>{const L=await isi("paket");return L?[...L,...PAKET_BAWAAN.filter(p=>!L.some(x=>x.id===p.id))]:PAKET_BAWAAN},isiPaket=async id=>await simpan.ambil("paket/"+id)||isiBawaan(id);
 const akses=a=>a.peran==="admin"||(a.akses?.sampai||0)>jam();
 const profil=a=>({utama:a.email===rapiEmail(env("ADMIN_EMAIL")),nama:a.nama,email:a.email,peran:a.peran,analisis:akses(a),sampai:a.akses?.sampai||null,gantiSandi:!!a.sementara,profil:a.profil||{},sejak:a.dibuat});
 const masukkan=async a=>{const s=jam()+30*HARI;return ok(profil(a),{sesi:{nilai:await buatSesi(a.id,a.versi,s,rahasia()),umur:30*86400}})};
 /* batas percobaan: 8 kali per alamat jaringan dan 40 kali per akun dalam 15 menit */
 const hitung=async(k,m)=>{const x=await simpan.ambil("batas/"+k),w=x&&x.w>jam()?x:{n:0,w:jam()+15*6e4};return{penuh:w.n>=m,tambah:()=>simpan.taruh("batas/"+k,{n:w.n+1,w:w.w}),bersih:()=>w.n?simpan.hapus("batas/"+k):0}};
 const sandiSendiri=(a,sd)=>!!(a&&a.peran==="admin"&&a.sidik===sd&&a.sandi);
 const cekSandiBaru=s=>typeof s!=="string"||s.length<8?"Kata sandi minimal 8 karakter.":s.length>100?"Kata sandi terlalu panjang.":/^(.)\1+$|^12345678|^password/i.test(s)?"Kata sandi ini terlalu mudah ditebak.":null;

 const R={
 /* ---------- untuk semua pengunjung ---------- */
 "GET situs":async()=>{const[p,menu,tanya,jadwal,pel,pk,depan,tulisan,logo]=await Promise.all([pengaturan(),isi("menu"),isi("tanya"),isi("jadwal"),isi("pelamar"),daftarPaket(),isi("depan"),isi("tulisan"),isi("logo")]);return ok({pengaturan:p,menu,tanya,jadwal,depan,tulisan,logo,pelamar:pel,paket:pk.filter(x=>!x.mati).map(({id,n,m})=>({id,n,m})),bayar:siapBayar(),uji:!nyata()},{simpanan:60})},
 "GET saya":async q=>q.a?ok({masuk:true,...profil(q.a)}):ok({masuk:false}),
 "POST daftar":async q=>{const b=q.b,email=rapiEmail(b.email),nama=String(b.nama||"").trim().slice(0,60);
  if(nama.length<2)return galat(400,"Isi nama lengkapmu.");if(!email)return galat(400,"Alamat email belum benar.");const g=cekSandiBaru(b.sandi);if(g)return galat(400,g);if(!b.setuju)return galat(400,"Centang persetujuan ketentuan lebih dulu.");
  if(email===rapiEmail(env("ADMIN_EMAIL")))return galat(400,"Email ini dipakai pengelola. Silakan masuk.");
  const h=await hitung("daftar-"+q.ip,20);if(h.penuh)return galat(429,"Terlalu banyak pendaftaran dari jaringan ini. Coba lagi 15 menit lagi.");await h.tambah();
  const a={id:await idEmail(email),nama,email,sandi:await kunciSandi(b.sandi,iter),peran:"peserta",dibuat:jam(),versi:1};
  if(!await simpan.taruh("akun/"+a.id,a,{baru:true}))return galat(409,"Email ini sudah terdaftar. Silakan masuk.");
  await simpan.taruh(`daftar/${terbalik(a.dibuat)}~${a.id}`,{e:email});return masukkan(a)},
 "POST masuk":async q=>{const email=rapiEmail(q.b.email),sandi=String(q.b.sandi||"").slice(0,200);if(!email||!sandi)return galat(400,"Isi email dan kata sandi.");
  const id=await idEmail(email),h=[await hitung("masuk-"+id+"-"+q.ip,8),await hitung("masuk-"+id,40)];if(h.some(x=>x.penuh))return galat(429,"Terlalu banyak percobaan. Coba lagi 15 menit lagi.");
  let a=await akun(id),benar=false;
  /* pengelola utama: ADMIN_SANDI dipakai sampai ia menggantinya sendiri di Akun saya. Mengubah ADMIN_SANDI di Netlify selalu menang, jadi pengelola tidak bisa terkunci */
  if(email===rapiEmail(env("ADMIN_EMAIL"))){const s=env("ADMIN_SANDI");if(s.length<10)return galat(503,"ADMIN_SANDI di Netlify belum diisi atau kurang dari 10 karakter.");const sd=(await sha("s|"+s)).slice(0,12);
   if(sandiSendiri(a,sd))benar=await cocokSandi(sandi,a.sandi);
   else{benar=sama(await sha("a|"+sandi),await sha("a|"+s));if(benar&&(!a||a.peran!=="admin"||a.sidik!==sd)){a={id,nama:a?.nama||"Admin",email,peran:"admin",dibuat:a?.dibuat||jam(),versi:(a?.versi||0)+1,sidik:sd,...(a?.profil?{profil:a.profil}:{})};await taruhAkun(a)}}}
  else benar=a?await cocokSandi(sandi,a.sandi):(await kunciSandi(sandi,iter),false);
  if(!benar){await Promise.all(h.map(x=>x.tambah()));return galat(401,"Email atau kata sandi salah.")}
  if(a.blokir)return galat(403,"Akun ini dinonaktifkan. Hubungi pengelola.");await h[0].bersih();return masukkan(a)},
 /* lupa kata sandi: permintaan dicatat, lalu admin yang membuatkan kata sandi sementara. Jawabannya selalu sama supaya tidak membocorkan email mana yang terdaftar */
 "POST lupa":async q=>{const email=rapiEmail(q.b.email);if(!email)return galat(400,"Alamat email belum benar.");const h=await hitung("lupa-"+q.ip,6);if(h.penuh)return galat(429,"Terlalu banyak permintaan. Coba lagi 15 menit lagi.");await h.tambah();const a=await akun(await idEmail(email));if(a&&a.peran!=="admin"){const k="reset/"+a.id,x=await simpan.ambil(k);await simpan.taruh(k,{id:a.id,t:jam(),kali:(x?.kali||0)+1,status:"menunggu"})}return ok()},
 /* beli tanpa akun: bayar dulu, lalu buat kata sandi. Bila emailnya sudah punya akun, analisis langsung aktif di akun itu */
 "POST beli":async q=>{const email=rapiEmail(q.b.email),nama=String(q.b.nama||"").trim().slice(0,60);if(nama.length<2)return galat(400,"Isi nama lengkapmu.");if(!email)return galat(400,"Alamat email belum benar.");if(!q.b.setuju)return galat(400,"Centang persetujuan ketentuan lebih dulu.");if(email===rapiEmail(env("ADMIN_EMAIL")))return galat(400,"Email ini dipakai pengelola. Silakan masuk.");
  const h=await hitung("beli-"+q.ip,20);if(h.penuh)return galat(429,"Terlalu banyak percobaan. Coba lagi 15 menit lagi.");await h.tambah();const a=await akun(await idEmail(email));if(a?.blokir)return galat(403,"Akun ini dinonaktifkan. Hubungi pengelola.");if(a&&akses(a))return galat(409,"Analisis di akun ini sudah aktif. Silakan masuk.");
  let k="";const t=await buatPesanan(q,{akun:a?.id||null,email,nama:a?.nama||nama,tamu:true},async id=>{k=await kunciKlaim(id);return new URL(`/?bayar=${id}&k=${k}`,q.asal).href},false);if(!t.data.id)return t;if(a)await taruhAkun({...a,pesanan:[t.data.id,...(a.pesanan||[])].slice(0,5)});return ok({...t.data,k,ada:!!a})},
 "GET klaim":async q=>{const p=await pesananKlaim(q.q.get("id"),q.q.get("k"));if(!p)return galat(404,"Tautan ini tidak berlaku.");const s=await periksa(p),a=await akun(await idEmail(p.email));return ok({status:s,email:p.email,nama:p.nama,ada:!!a})},
 "POST klaim":async q=>{const p0=await pesananKlaim(q.b.id,q.b.k);if(!p0)return galat(404,"Tautan ini tidak berlaku.");if(await periksa(p0)!=="lunas")return galat(402,"Pembayaran belum masuk. Selesaikan dulu, lalu coba lagi.");const id=await idEmail(p0.email);if(await akun(id))return galat(409,"Email ini sudah punya akun dan analisisnya sudah aktif. Silakan masuk.");const g=cekSandiBaru(q.b.sandi);if(g)return galat(400,g);
  const a={id,nama:p0.nama,email:p0.email,sandi:await kunciSandi(q.b.sandi,iter),peran:"peserta",dibuat:jam(),versi:1,akses:{sampai:p0.sampai,cara:"bayar",id:p0.id},pesanan:[p0.id]};if(!await simpan.taruh("akun/"+id,a,{baru:true}))return galat(409,"Email ini sudah punya akun. Silakan masuk.");await simpan.taruh(`daftar/${terbalik(a.dibuat)}~${id}`,{e:a.email});await simpan.taruh("pesanan/"+p0.id,{...await simpan.ambil("pesanan/"+p0.id),akun:id});return masukkan(a)},
 "POST keluar":async()=>ok({masuk:false},{sesi:{nilai:"",umur:0}}),
 /* Midtrans memanggil alamat ini sendiri setelah pembayaran berubah status */
 "POST notifikasi":async q=>{const d=q.b,t=await sha(`${d.order_id}${d.status_code}${d.gross_amount}${env("MIDTRANS_SERVER_KEY")}`,"SHA-512");if(!siapBayar()||!sama(t,d.signature_key||""))return galat(403,"Tanda tangan tidak cocok.");await simpan.taruh("midtrans/kabar",{t:jam()});const p=await pesanan(d.order_id);if(p)await periksa(p);return ok()},
 };
 /* ---------- untuk peserta yang sudah masuk ---------- */
 const M={
 "GET isi":async()=>{const[a,m,h,s,sorotan]=await Promise.all(["artikel","materi","halaman","soal","sorotan"].map(isi)),terbit=o=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>!v.draf));return ok({artikel:terbit(a),materi:terbit(m),halaman:terbit(h),soal:terbit(s),sorotan:(sorotan||[]).filter(x=>!x.mati)})},
 "GET data":async q=>ok(await simpan.ambil("data/"+q.a.id)||{t:0,d:{}}),
 "POST data":async q=>{const d=q.b.d;if(!d||typeof d!=="object"||Array.isArray(d))return galat(400,"Data tidak dikenali.");if(JSON.stringify(d).length>4e5)return galat(413,"Data belajar terlalu besar.");const t=jam();await simpan.taruh("data/"+q.a.id,{t,d});return ok({t})},
 /* profil: hanya kolom yang dikirim yang diubah, kolom kosong menghapus isinya */
 "POST profil":async q=>{const b=q.b,p={...(q.a.profil||{})},a={...q.a},t=(k,m)=>String(b[k]??"").replace(/[<>\u0000-\u001f]/g,"").trim().slice(0,m),punya=k=>Object.hasOwn(b,k);
  if(punya("nama")){const n=t("nama",60);if(n.length<2)return galat(400,"Isi nama lengkapmu.");a.nama=n}
  for(const[k,m]of[["panggilan",20],["jurusan",80],["provinsi",40],["kesibukan",30]])if(punya(k))p[k]=t(k,m);
  for(const k of["avatar","warna"])if(punya(k)){const v=t(k,12);if(v&&!/^[a-z]{3,12}$/.test(v))return galat(400,"Avatar tidak dikenali.");p[k]=v}
  if(punya("didik")){const v=t("didik",1);if(v&&!"S342P".includes(v))return galat(400,"Pendidikan tidak dikenali.");p.didik=v}
  if(punya("lahir")){const v=t("lahir",10),d=new Date(v+"T00:00:00Z"),y=+v.slice(0,4);if(v&&(!/^\d{4}-\d\d-\d\d$/.test(v)||isNaN(d)||d.toISOString().slice(0,10)!==v||y<1950||y>2012))return galat(400,"Periksa lagi tanggal lahirmu.");p.lahir=v}
  if(punya("wa")){let v=t("wa",20).replace(/\D/g,"");if(v){v=v.replace(/^0/,"62");if(/^8/.test(v))v="62"+v;if(!/^62\d{8,13}$/.test(v))return galat(400,"Nomor WhatsApp belum benar.")}p.wa=v}
  for(const k in p)if(!p[k])delete p[k];a.profil=p;await taruhAkun(a);return ok(profil(a))},
 "POST sandi":async q=>{const utama=q.a.email===rapiEmail(env("ADMIN_EMAIL")),lama=String(q.b.lama||"");const h=await hitung("sandi-"+q.a.id,8);if(h.penuh)return galat(429,"Terlalu banyak percobaan. Coba lagi 15 menit lagi.");const s=env("ADMIN_SANDI");if(!(utama&&!sandiSendiri(q.a,(await sha("s|"+s)).slice(0,12))?sama(await sha("a|"+lama),await sha("a|"+s)):await cocokSandi(lama,q.a.sandi))){await h.tambah();return galat(400,"Kata sandi lama salah.")}const g=cekSandiBaru(q.b.baru)||(q.a.peran==="admin"&&q.b.baru.length<10?"Kata sandi pengelola minimal 10 karakter.":null);if(g)return galat(400,g);if(q.b.baru===lama)return galat(400,"Kata sandi baru masih sama dengan yang lama.");const a={...q.a,sandi:await kunciSandi(q.b.baru,iter),versi:q.a.versi+1,sementara:false,sandiPada:jam()};await taruhAkun(a);const x=await simpan.ambil("reset/"+a.id);if(x&&x.status==="dibuat")await simpan.taruh("reset/"+a.id,{...x,status:"selesai",selesai:jam()});return masukkan(a)},
 "GET peta":async q=>{if(!akses(q.a))return galat(402,"Analisis belum dibuka.");const p=await isi("pelamar");return ok(hitungPeta(p?.d||{},p?{tambah:p.tambah,lolosAdm:p.lolosAdm}:{}))},
 /* tryout: satu ujian berjalan per akun, dan setiap ujian hanya dinilai satu kali */
 "POST mulai":async q=>{const p=(await daftarPaket()).find(p=>p.id===String(q.b.paket)&&(!p.mati||q.a.peran==="admin"));if(!p)return galat(404,"Paket tryout tidak ditemukan.");const B=await isiPaket(p.id);if(!lengkap(B))return galat(409,"Soal paket ini belum lengkap. Pilih paket lain.");const kode=crypto.getRandomValues(new Uint32Array(1))[0]%1e9,{q:L,kunci}=siapkan(B,kode);await simpan.taruh("ujian/"+q.a.id,{p:p.id,kode,t:jam(),kunci});return ok({paket:p.id,n:p.n,m:p.m,kode,q:L})},
 "POST nilai":async q=>{const u=await simpan.ambil("ujian/"+q.a.id),j=q.b.jawaban;if(!u||u.kode!==q.b.kode)return galat(409,"Tryout ini sudah diganti dengan tryout lain, jadi tidak dapat dinilai.");if(u.s)return ok(u.s);if(!Array.isArray(j)||j.length>200)return galat(400,"Jawaban tidak terbaca.");const s={...nilaiKunci(u.kunci,j),paket:u.p};await simpan.taruh("ujian/"+q.a.id,{p:u.p,kode:u.kode,t:u.t,s});return ok(s)},
 "POST bayar":async q=>{const t=await buatPesanan(q,{akun:q.a.id,email:q.a.email,nama:q.a.nama},id=>new URL("/?bayar="+id,q.asal).href,akses(q.a));if(t.data.id)await taruhAkun({...q.a,pesanan:[t.data.id,...(q.a.pesanan||[])].slice(0,5)});return t},
 "POST cek":async q=>{if(akses(q.a)&&q.a.peran!=="admin")return ok({status:"lunas",...profil(q.a)});let akhir="tidak-ada";for(const id of q.a.pesanan||[]){const p=await pesanan(id);if(!p)continue;const s=await periksa(p);if(s==="lunas")return ok({status:s,...profil(await akun(q.a.id))});if(akhir==="tidak-ada"||s==="menunggu")akhir=s}return ok({status:akhir})},
 };
 /* kunci klaim dihitung dari nomor pesanan, jadi tidak perlu disimpan dan tidak bisa ditebak */
 const kunciKlaim=async id=>(await sha("klaim|"+id+"|"+rahasia())).slice(0,40),pesananKlaim=async(id,k)=>{const p=await pesanan(id);return p&&p.tamu&&sama(await kunciKlaim(id),String(k||""))?p:null};
 async function buatPesanan(q,siapa,balik,sudah){if(!siapBayar())return galat(503,"Pembayaran belum diaktifkan pengelola.");if(sudah)return galat(400,"Analisis di akunmu sudah aktif.");
  const p=await pengaturan(),akhir=Date.parse(p.sampai+"T23:59:59+07:00");if(akhir<jam())return galat(400,"Masa analisis musim ini sudah berakhir.");
  const id=`SA-${terbalik(jam())}-${acakTeks(6).replace(/[^A-Za-z0-9]/g,"x")}`,o={id,...siapa,jumlah:p.harga,sampai:akhir,status:"menunggu",dibuat:jam(),asal:q.asal};
  let r,d;try{r=await ambil(`https://app.${nyata()?"":"sandbox."}midtrans.com/snap/v1/transactions`,{method:"POST",headers:{accept:"application/json","content-type":"application/json",authorization:kunciM()},body:JSON.stringify({transaction_details:{order_id:id,gross_amount:p.harga},item_details:[{id:"analisis",price:p.harga,quantity:1,name:"Analisis peluang CPNS"}],customer_details:{first_name:siapa.nama.slice(0,50),email:siapa.email},callbacks:{finish:await balik(id)}})});d=await r.json()}catch{return galat(502,"Midtrans tidak dapat dihubungi. Coba lagi sebentar.")}
  if(!r.ok||!d.redirect_url)return galat(502,"Midtrans menolak permintaan. Coba lagi sebentar.");await simpan.taruh("pesanan/"+id,o);return ok({id,url:d.redirect_url})}
 /* email lewat Resend, hanya bila RESEND_API_KEY dan EMAIL_PENGIRIM diisi. Kegagalan email tidak boleh menggagalkan pembayaran */
 const siapEmail=()=>!!(env("RESEND_API_KEY")&&env("EMAIL_PENGIRIM")),aman=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 async function kirimEmail(ke,subject,isiE,tombol,tautan,kunci){if(!siapEmail())return false;const html=`<div style="font:16px/1.6 Arial,sans-serif;color:#0d2340;max-width:520px;margin:auto;padding:24px"><p style="font-size:22px;font-weight:700;color:#07407c">CekPNS</p>${isiE.map(p=>`<p>${p}</p>`).join("")}${tautan?`<p><a href="${aman(tautan)}" style="display:inline-block;background:#d6145a;color:#fff;text-decoration:none;font-weight:700;border-radius:10px;padding:14px 24px">${tombol}</a></p><p style="font-size:13px;color:#4a5c74">Bila tombol tidak bisa ditekan, buka alamat ini: ${aman(tautan)}</p>`:""}</div>`;try{const r=await ambil("https://api.resend.com/emails",{method:"POST",headers:{authorization:"Bearer "+env("RESEND_API_KEY"),"content-type":"application/json","idempotency-key":kunci},body:JSON.stringify({from:env("EMAIL_PENGIRIM"),to:[ke],subject,html})});return r.ok}catch{return false}}
 const kunciM=()=>"Basic "+btoa(env("MIDTRANS_SERVER_KEY")+":"),pesanan=id=>/^SA-[\w-]{5,40}$/.test(id||"")?simpan.ambil("pesanan/"+id):null;
 /* jam bayar menurut Midtrans (WIB), supaya pemasukan harian tepat walau kabarnya terlambat sampai. Kartu kredit memakai jam transaksi karena penyelesaiannya baru besok */
 const waktuBayar=(d,p)=>{const v=d.payment_type!=="credit_card"&&d.settlement_time||d.transaction_time,t=/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(v||"")?Date.parse(v.replace(" ","T")+"+07:00"):NaN;return t>=p.dibuat-36e5&&t<=jam()+6e5?t:jam()};
 /* status selalu ditanyakan langsung ke Midtrans, tidak pernah percaya kiriman peramban */
 async function periksa(p){if(p.manual)return p.status;let d;try{const r=await ambil(`https://api.${nyata()?"":"sandbox."}midtrans.com/v2/${encodeURIComponent(p.id)}/status`,{headers:{accept:"application/json",authorization:kunciM()}});d=await r.json()}catch{return p.status}
  /* Midtrans tidak mengenal pesanan yang jendela bayarnya tidak pernah dipakai. Setelah dua hari tidak mungkin dibayar lagi */
  if(!d.transaction_status&&String(d.status_code)==="404"&&p.status==="menunggu"&&jam()-p.dibuat>2*HARI){await simpan.taruh("pesanan/"+p.id,{...p,status:"gagal"});return"gagal"}
  const s=d.transaction_status;if(!s)return p.status;const lunas=d.order_id===p.id&&Number(d.gross_amount)===p.jumlah&&(s==="settlement"||(s==="capture"&&d.fraud_status==="accept")),baru=lunas?"lunas":["pending","authorize","capture"].includes(s)?"menunggu":["refund","partial_refund","chargeback"].includes(s)?"dikembalikan":"gagal";
  if(baru!==p.status){const ia=p.akun||await idEmail(p.email),a=await akun(ia);await simpan.taruh("pesanan/"+p.id,{...p,...(a?{akun:ia}:{}),status:baru,dibayar:lunas?p.dibayar||waktuBayar(d,p):p.dibayar||null,...(baru==="dikembalikan"?{kembali:jam()}:{}),cara:d.payment_type||""});
   if(lunas){const asal=p.asal||"";if(a)await kirimEmail(p.email,"Analisis peluangmu sudah aktif",[`Halo ${aman(p.nama)}, pembayaranmu sudah kami terima.`,"Analisis peluang langsung aktif di akunmu. Masuk dengan email ini untuk membukanya."],"Buka analisis",asal+"/#analisis","lunas-"+p.id);else await kirimEmail(p.email,"Satu langkah lagi: buat kata sandi",[`Halo ${aman(p.nama)}, pembayaranmu sudah kami terima.`,"Buat kata sandi untuk mengaktifkan akun dan membuka analisis peluang."],"Buat kata sandi",`${asal}/#aktif-${p.id}.${await kunciKlaim(p.id)}`,"lunas-"+p.id)}
   if(a&&lunas)await taruhAkun({...a,akses:{sampai:p.sampai,cara:"bayar",id:p.id}});if(a&&baru==="dikembalikan"&&a.akses?.id===p.id)await taruhAkun({...a,akses:null})}return baru}
 /* ---------- untuk admin ---------- */
 const ambilSemua=async(aw,dari,n)=>{const K=(await simpan.daftar(aw)).sort();return{jml:K.length,k:K.slice(dari,dari+n)}};
 const A={
 "GET ringkas":async()=>{const P=(await simpan.daftar("daftar/")).length,u=hitungUang(await semuaPesanan()),isiB=await Promise.all(["artikel","materi","soal","halaman"].map(isi));return ok({peserta:P,...u,buatan:isiB.map(x=>Object.keys(x||{}).length),bayar:siapBayar(),nyata:nyata(),email:siapEmail(),reset:(await ambilBanyak((await simpan.daftar("reset/")).slice(0,200))).filter(x=>x?.status==="menunggu").length})},
 /* pemasukan per hari menurut jam WIB, beserta pembayaran hari ini */
 "GET pemasukan":async()=>{const S=await semuaPesanan(),kini=hariW(jam());return ok({...hitungUang(S),harian:[...Array(14)].map((_,i)=>{const t=hariW(jam()-(13-i)*HARI),L=S.L.filter(o=>lunasM(o)&&hariW(o.dibayar||o.dibuat)===t);return{t,n:L.length,m:jumlahkan(L)}}),hariIni:S.L.filter(o=>lunasM(o)&&hariW(o.dibayar||o.dibuat)===kini).sort((a,b)=>b.dibayar-a.dibayar).slice(0,100).map(({id,nama,email,jumlah,dibayar,cara})=>({id,nama,email,jumlah,dibayar,cara})),bayar:siapBayar(),nyata:nyata(),kabar:(await simpan.ambil("midtrans/kabar"))?.t||null})},
 /* cek sambungan: Midtrans menjawab 404 untuk nomor yang tidak ada bila kuncinya benar, dan 401 bila kuncinya salah */
 "GET midtrans":async q=>{if(!siapBayar())return ok({kunci:"kosong"});let kode;try{const r=await ambil(`https://api.${nyata()?"":"sandbox."}midtrans.com/v2/SA-cek-sambungan/status`,{headers:{accept:"application/json",authorization:kunciM()}});kode=+((await r.json()).status_code||r.status)}catch{return ok({kunci:"putus"})}return ok({kunci:kode===404||kode===200?"benar":kode===401?"salah":"putus",nyata:nyata(),alamat:q.asal+"/api/notifikasi"})},
 /* permintaan kata sandi: yang menunggu di atas */
 "GET reset":async()=>{const L=(await Promise.all((await simpan.daftar("reset/")).slice(0,500).map(async k=>{const x=await simpan.ambil(k),a=x&&await akun(x.id);return a?{...x,nama:a.nama,email:a.email,analisis:akses(a)}:null}))).filter(Boolean),u={menunggu:0,dibuat:1,selesai:2};return ok({d:L.sort((a,b)=>u[a.status]-u[b.status]||b.t-a.t),email:siapEmail()})},
 "GET peserta":async q=>{const cari=rapiEmail(q.q.get("cari")||"");if(q.q.get("cari")){if(!cari)return galat(400,"Tulis alamat email lengkap.");const a=await akun(await idEmail(cari));return ok({jml:a?1:0,d:a?[kartuA(a)]:[]})}const d=+q.q.get("dari")||0,{jml,k}=await ambilSemua("daftar/",d,25),L=await Promise.all(k.map(x=>akun(x.split("~")[1])));return ok({jml,d:L.filter(Boolean).map(kartuA)})},
 "POST peserta":async q=>{const a=await akun(String(q.b.id||""));if(!a)return galat(404,"Peserta tidak ditemukan.");if(a.email===rapiEmail(env("ADMIN_EMAIL")))return galat(400,"Pengelola utama tidak bisa diubah dari sini.");let sandi,n={...a};const p=await pengaturan();
  switch(q.b.aksi){case"beri":n.akses={sampai:Date.parse(p.sampai+"T23:59:59+07:00"),cara:"admin"};break;case"cabut":n.akses=null;break;case"blokir":n.blokir=true;n.versi++;break;case"buka":n.blokir=false;break;case"admin":n.peran="admin";break;case"peserta":n.peran="peserta";n.versi++;break;case"sandi":sandi=sandiSementara();n.sandi=await kunciSandi(sandi,iter);n.versi++;n.sementara=true;break;default:return galat(400,"Tindakan tidak dikenal.")}
  await taruhAkun(n);let terkirim=false;if(sandi){const x=await simpan.ambil("reset/"+n.id);await simpan.taruh("reset/"+n.id,{id:n.id,t:x?.t||jam(),kali:x?.kali||0,status:"dibuat",dibuat:jam()});if(q.b.email)terkirim=await kirimEmail(n.email,"Kata sandi sementara CekPNS",[`Halo ${aman(n.nama)}, ini kata sandi sementaramu:`,`<b style="font-size:20px">${aman(sandi)}</b>`,"Setelah masuk, kamu akan diminta menggantinya."],"Masuk",q.asal+"/#masuk","sandi-"+n.id+"-"+n.versi)}return ok({...kartuA(n),sandi,terkirim})},
 /* pembeli yang membayar di luar situs (transfer, live, dan sebagainya). Email yang sudah punya akun langsung aktif; yang belum mendapat tautan membuat kata sandi */
 "POST undang":async q=>{const email=rapiEmail(q.b.email),nama=String(q.b.nama||"").trim().slice(0,60);if(nama.length<2)return galat(400,"Isi nama pembeli.");if(!email)return galat(400,"Alamat email belum benar.");if(email===rapiEmail(env("ADMIN_EMAIL")))return galat(400,"Itu email pengelola.");const sampai=Date.parse((await pengaturan()).sampai+"T23:59:59+07:00"),a=await akun(await idEmail(email));
  if(a){await taruhAkun({...a,akses:{sampai,cara:"admin"}});await kirimEmail(email,"Analisis peluangmu sudah aktif",[`Halo ${aman(a.nama)}, analisis peluang di akunmu sudah dibuka.`,"Masuk dengan email ini untuk membukanya."],"Buka analisis",q.asal+"/#analisis","undang-"+a.id+"-"+jam());return ok({ada:true,nama:a.nama,email})}
  const o={id:`SA-${terbalik(jam())}-${acakTeks(6).replace(/[^A-Za-z0-9]/g,"x")}`,akun:null,email,nama,tamu:true,manual:true,jumlah:0,sampai,status:"lunas",cara:"manual",dibuat:jam(),dibayar:jam(),asal:q.asal};await simpan.taruh("pesanan/"+o.id,o);const tautan=`${q.asal}/#aktif-${o.id}.${await kunciKlaim(o.id)}`,terkirim=await kirimEmail(email,"Buat kata sandi untuk membuka analisis",[`Halo ${aman(nama)}, aksesmu sudah disiapkan.`,"Buat kata sandi untuk mengaktifkan akun dan membuka analisis peluang."],"Buat kata sandi",tautan,"undang-"+o.id);return ok({ada:false,nama,email,tautan,terkirim})},
 "GET pesanan":async q=>{const d=+q.q.get("dari")||0,{jml,k}=await ambilSemua("pesanan/",d,25);return ok({jml,d:await Promise.all((await Promise.all(k.map(x=>simpan.ambil(x)))).filter(Boolean).map(async({akun:ia,asal,...o})=>({...o,...(o.tamu&&o.status==="lunas"&&!ia?{klaim:`${q.asal}/#aktif-${o.id}.${await kunciKlaim(o.id)}`}:{})})))})},
 "POST pesanan":async q=>{
  /* cocokkan semua yang masih menunggu dari delapan hari terakhir */
  if(q.b.semua){const L=(await semuaPesanan()).L.filter(o=>o.status==="menunggu"&&jam()-o.dibuat<8*HARI).slice(0,60),H=[];for(let i=0;i<L.length;i+=8)H.push(...await Promise.all(L.slice(i,i+8).map(periksa)));return ok({diperiksa:L.length,lunas:H.filter(x=>x==="lunas").length,gagal:H.filter(x=>x==="gagal").length})}
  const p=await pesanan(q.b.id);return p?ok({status:await periksa(p)}):galat(404,"Pesanan tidak ditemukan.")},
 "GET isi":async()=>{const B=[...Object.keys(KOLEKSI),...Object.keys(DAFTAR)],V=await Promise.all(B.map(isi));return ok({...Object.fromEntries(B.map((b,i)=>[b,V[i]])),pengaturan:await pengaturan(),anggapan:ANGGAPAN})},
 "POST isi":async q=>{const{bagian:b,id,data}=q.b;
  if(Object.hasOwn(DAFTAR,b)){const v=data===null?null:DAFTAR[b](data);v===null?await simpan.hapus("isi/"+b):await simpan.taruh("isi/"+b,v);return ok({data:v})}
  if(!Object.hasOwn(KOLEKSI,b))return galat(400,"Bagian tidak dikenal.");if(!q.b.banyak&&!/^[a-z0-9][a-z0-9-]{1,79}$/.test(id||"")||id==="constructor")return galat(400,"Kode tulisan belum benar.");
  if(q.b.banyak){if(b!=="soal"||!Array.isArray(q.b.banyak)||q.b.banyak.length>200)return galat(400,"Kiriman soal belum benar. Maksimal 200 soal sekali kirim.");const K={...await isi(b)},t0=jam().toString(36);q.b.banyak.forEach((x,i)=>{try{K[`q-${t0}-${i}`]=KOLEKSI.soal(x)}catch(e){if(e instanceof Salah)throw new Salah(`Soal nomor ${i+1}: ${e.message}`);throw e}});if(Object.keys(K).length>3000)return galat(400,"Isi bagian ini sudah penuh.");await simpan.taruh("isi/"+b,K);return ok({data:K})}
  const K={...await isi(b)};if(data===null)delete K[id];else if(data.hapus)K[id]={hapus:true};else K[id]=KOLEKSI[b](data);if(Object.keys(K).length>3000)return galat(400,"Isi bagian ini sudah penuh.");await simpan.taruh("isi/"+b,K);return ok({data:K[id]||null})},
 "POST gambar":async q=>{const m=/^data:(image\/(?:webp|jpeg|png));base64,([A-Za-z0-9+/=]+)$/.exec(q.b.d||"");if(!m)return galat(400,"Berkas ini bukan gambar yang didukung.");if(m[2].length>1.4e6)return galat(413,"Gambar terlalu besar. Maksimal 1 MB.");const id=(await sha(m[2])).slice(0,20);await simpan.taruh("gambar/"+id,{t:m[1],d:m[2]});return ok({alamat:"api/gambar/"+id})},
 "GET peta":async()=>{const p=await isi("pelamar");return ok(hitungPeta(p?.d||{},p?{tambah:p.tambah,lolosAdm:p.lolosAdm}:{}))},
 /* paket tryout. Tanpa id: daftar paket. Dengan id: seluruh soal satu paket beserta kuncinya */
 "GET paket":async q=>{const L=await daftarPaket(),id=q.q.get("id");if(id){const p=L.find(p=>p.id===id);return p?ok({...p,asli:!!isiBawaan(id).length,ubah:!!await simpan.ambil("paket/"+id),standar:STANDAR,soal:untukAdmin(await isiPaket(id))}):galat(404,"Paket tidak ditemukan.")}return ok({standar:STANDAR,d:await Promise.all(L.map(async p=>({...p,asli:!!isiBawaan(p.id).length,jml:hitungIsi(await isiPaket(p.id))})))})},
 "POST paket":async q=>{const{aksi,id}=q.b;let L=structuredClone(await daftarPaket());const p=L.find(p=>p.id===id),nama=v=>{v=String(v||"").trim();if(!v)throw new Salah("Nama paket belum diisi.");if(v.length>24)throw new Salah("Nama paket maksimal 24 karakter.");return v};
  if(aksi==="baru"){if(L.length>=30)return galat(400,"Maksimal 30 paket.");const b={id:"x"+terbalik(jam()).slice(-7)+acakTeks(3).toLowerCase().replace(/[^a-z0-9]/g,"0"),n:nama(q.b.n),m:100,mati:true},B=q.b.salin&&L.some(p=>p.id===q.b.salin)?await isiPaket(q.b.salin):[];await simpan.taruh("paket/"+b.id,B);L.push(b);await simpan.taruh("isi/paket",L);return ok({id:b.id})}
  if(aksi==="urut"){const U=q.b.urut;if(!Array.isArray(U)||U.length!==L.length||!L.every(p=>U.includes(p.id)))return galat(400,"Urutan paket belum benar.");L.sort((a,b)=>U.indexOf(a.id)-U.indexOf(b.id));await simpan.taruh("isi/paket",L);return ok()}
  if(!p)return galat(404,"Paket tidak ditemukan.");
  if(aksi==="hapus"){if(isiBawaan(id).length)return galat(400,"Paket bawaan tidak bisa dihapus, tetapi bisa disembunyikan.");L=L.filter(x=>x!==p);await simpan.taruh("isi/paket",L);await simpan.hapus("paket/"+id);return ok()}
  if(aksi==="asli"){if(!isiBawaan(id).length)return galat(400,"Paket ini tidak punya isi awal.");await simpan.hapus("paket/"+id);return ok()}
  if(aksi!=="simpan")return galat(400,"Tindakan tidak dikenal.");
  if(q.b.n!==undefined)p.n=nama(q.b.n);if(q.b.m!==undefined){const m=Math.round(+q.b.m);if(!(m>=10&&m<=300))return galat(400,"Waktu harus antara 10 dan 300 menit.");p.m=m}
  const B=q.b.soal?bersihkan(q.b.soal):await isiPaket(id),h=hitungIsi(B);if(q.b.mati!==undefined)p.mati=!!q.b.mati;let ditutup=false;
  if(!p.mati&&!lengkap(B)){if(q.b.mati===false&&!q.b.soal)return galat(400,`Paket bisa ditampilkan setelah isinya TWK ${STANDAR.TWK}, TIU ${STANDAR.TIU}, dan TKP ${STANDAR.TKP} soal. Sekarang ${h.TWK}, ${h.TIU}, dan ${h.TKP}.`);p.mati=ditutup=true}
  if(q.b.soal)await simpan.taruh("paket/"+id,B);await simpan.taruh("isi/paket",L);return ok({...p,jml:h,ditutup,...(q.b.soal?{soal:untukAdmin(B)}:{})})},
 };
 /* ---------- hitungan pemasukan ---------- */
 const ambilBanyak=async K=>{const o=[];for(let i=0;i<K.length;i+=50)o.push(...await Promise.all(K.slice(i,i+50).map(k=>simpan.ambil(k))));return o},MAKS_P=3000;
 const semuaPesanan=async()=>{const K=(await simpan.daftar("pesanan/")).sort();return{L:(await ambilBanyak(K.slice(0,MAKS_P))).filter(Boolean),terbatas:K.length>MAKS_P}};
 const hariW=t=>new Date(t+7*36e5).toISOString().slice(0,10),lunasM=o=>o.status==="lunas"&&!o.manual,jumlahkan=L=>L.reduce((a,o)=>a+o.jumlah,0);
 function hitungUang({L,terbatas}){const B=L.filter(lunasM),kini=hariW(jam()),t=o=>hariW(o.dibayar||o.dibuat),g=f=>{const x=B.filter(f);return{n:x.length,m:jumlahkan(x)}};return{hari:g(o=>t(o)===kini),kemarin:g(o=>t(o)===hariW(jam()-HARI)),tujuh:g(o=>t(o)>hariW(jam()-7*HARI)),bulan:g(o=>t(o).slice(0,7)===kini.slice(0,7)),total:{n:B.length,m:jumlahkan(B)},menunggu:L.filter(o=>o.status==="menunggu").length,kembali:(x=>({n:x.length,m:jumlahkan(x)}))(L.filter(o=>o.status==="dikembalikan")),terbatas}}
 const kartuA=a=>({sandiPada:a.sandiPada||null,sementara:!!a.sementara,id:a.id,nama:a.nama,email:a.email,dibuat:a.dibuat,peran:a.peran,blokir:!!a.blokir,analisis:akses(a),sampai:a.akses?.sampai||null,cara:a.akses?.cara||"",profil:a.profil||{}});

 /* permintaan: {metode,jalur:"admin/peserta",q:URLSearchParams,b,sesi,asal,ip,tanda} */
 return async function tangani(q){try{
  const g=/^gambar\/([a-f0-9]{20})$/.exec(q.jalur);if(g&&q.metode==="GET"){const x=await simpan.ambil("gambar/"+g[1]);return x?{status:200,gambar:x}:galat(404,"Gambar tidak ditemukan.")}
  const adm=q.jalur.startsWith("admin/"),k=q.metode+" "+(adm?q.jalur.slice(6):q.jalur);
  if(rahasia().length<32)return galat(503,"SITE_SECRET di Netlify belum diisi atau kurang dari 32 karakter.");
  if(q.metode!=="GET"&&k!=="POST notifikasi"&&!q.tanda)return galat(403,"Permintaan ditolak.");
  q.b??={};q.q??=new URLSearchParams;const s=q.sesi&&await bacaSesi(q.sesi,rahasia(),jam());if(s){const a=await akun(s.id);if(a&&a.versi===s.versi&&!a.blokir)q.a=a}
  if(adm){if(!q.a)return galat(401,"Masuk dulu.");if(q.a.peran!=="admin")return galat(403,"Halaman ini khusus admin.");return Object.hasOwn(A,k)?await A[k](q):galat(404,"Tidak ditemukan.")}
  if(Object.hasOwn(R,k))return await R[k](q);
  if(Object.hasOwn(M,k))return q.a?await M[k](q):galat(401,"Masuk dulu untuk membuka bagian ini.");
  return galat(404,"Tidak ditemukan.")
 }catch(e){if(e instanceof Salah)return galat(400,e.message);console.error(e);return galat(500,"Terjadi gangguan di server. Coba lagi.")}}
}
