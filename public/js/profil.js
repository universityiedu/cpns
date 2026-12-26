/* ============================================================
   KETIK JABATAN, TARGET, DAN AKUN SAYA
   ============================================================ */

/* ---------- mencari jabatan dengan mengetik ----------
   Setiap potongan kata dicocokkan di mana saja: nama jabatan, instansi, singkatan, atau jurusan.
   Kalau tidak ada yang cocok, dicari yang ejaannya paling dekat. */
const katanya=q=>q.trim().toLowerCase().split(/\s+/).filter(Boolean),tiga=s=>{const t=new Set(),x=` ${s} `;for(let i=0;i<x.length-2;i++)t.add(x.slice(i,i+3));return t};
let TIGA=null;
function cariPos(q){const K=katanya(q);if(!K.length)return{K,P:[],X:[],dekat:false};
 const nilai=p=>{const n=p.n.toLowerCase(),x=I(p.i),s=(x.n+" "+x.s).toLowerCase();return(K.every(k=>n.includes(k))?8:0)+(n.startsWith(K[0])?4:0)+(K.every(k=>(n+" "+s).includes(k))?3:0)},ada=t=>K.every(k=>t.includes(k));
 let P=POSISI.filter(p=>ada(teksCari.get(p))).map(p=>[p,nilai(p)]).sort((a,b)=>b[1]-a[1]||b[0].f-a[0].f).map(x=>x[0]),dekat=false;const X=INSTANSI.filter(x=>x.jj&&ada((x.n+" "+x.s).toLowerCase()));
 if(!P.length&&q.trim().length>3){TIGA??=new Map(POSISI.map(p=>[p,tiga((p.n+" "+I(p.i).s).toLowerCase())]));const Q=[...tiga(K.join(" "))];P=POSISI.map(p=>{const t=TIGA.get(p);return[p,Q.filter(g=>t.has(g)).length/Q.length]}).filter(x=>x[1]>=.42).sort((a,b)=>b[1]-a[1]||b[0].f-a[0].f).slice(0,8).map(x=>x[0]);dekat=P.length>0}
 return{K,P,X,dekat}}
/* bagian yang cocok ditebalkan */
const tandai=(t,K)=>{const R=K.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).sort((a,b)=>b.length-a.length);return R.length?esc(t).replace(RegExp(`(${R.join("|")})`,"gi"),"<mark>$1</mark>"):esc(t)};
/* kotak ketik. o: id, label, nilai() kunci terpilih, pilih(kunci) dipanggil saat satu baris dipilih */
function ketikPos(E,o){let k=null,buka1=false,on=-1,L=[];
 E.classList.add("ktk");E.innerHTML=`<label for="${o.id}">${o.label}</label><div class="ktk-b"><span class="ktk-l" aria-hidden="true"></span><input id="${o.id}" type="text" role="combobox" aria-expanded="false" aria-controls="${o.id}-h" aria-autocomplete="list" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${o.tempat||"Ketik jabatan, instansi, atau jurusan"}"><button type="button" class="ktk-x" aria-label="Kosongkan" hidden></button></div><div class="ktk-h" id="${o.id}-h" role="listbox" aria-label="Hasil pencarian" hidden></div>`;
 const N=E.querySelector("input"),H=E.querySelector(".ktk-h"),G=E.querySelector(".ktk-l"),X=E.querySelector(".ktk-x"),teks=()=>{if(o.teks)return o.teks(k);const t=posK(k);return t?t.p?`${t.n}, ${t.x.s}`:`Semua jabatan, ${t.x.s}`:""};
 const tampil=()=>{const t=o.logo?null:posK(k);N.value=teks();G.innerHTML=o.logo||(t?tandaI(t.x):LUP);X.hidden=!N.value};
 const baris=(key,x,j,s,i)=>`<div role="option" id="${o.id}-${i}" data-k="${esc(key)}" aria-selected="${key===k}">${tandaI(x)}<span><b>${j}</b><small>${s}</small></span></div>`;
 function isi(q){if(o.isi){const r=o.isi(q,k);L=r.L;H.innerHTML=r.h+r.b.map(([key,j,s],i)=>`<div role="option" id="${o.id}-${i}" data-k="${esc(key)}" aria-selected="${key===(k||"")}" class="ktk-1"><span><b>${j}</b><small>${s}</small></span></div>`).join("");on=-1;N.removeAttribute("aria-activedescendant");H.scrollTop=0;return}
  const c=cariPos(q),P=c.K.length?c.P:awalPos(k),X1=c.K.length?c.X.slice(0,3):[];L=[];let h="";
  const jur=p=>{if(!c.K.length||c.dekat)return"";const t=(p.n+" "+I(p.i).n+" "+I(p.i).s).toLowerCase(),s=c.K.filter(k=>!t.includes(k));if(!s.length)return"";const j=jurusan(p)?.l.find(l=>s.every(k=>l.toLowerCase().includes(k)))||jurusan(p)?.l.find(l=>l.toLowerCase().includes(s[0]));return j?`, menerima ${tandai(j,s)}`:""};
  for(const x of X1){h+=baris("ins:"+x.id,x,`Semua jabatan di ${tandai(x.s,c.K)}`,`${tandai(x.n,c.K)}, ${x.jj} jabatan`,L.length);L.push("ins:"+x.id)}
  for(const p of P.slice(0,40)){h+=baris(kunciPos(p),I(p.i),tandai(p.n,c.K),`${tandai(I(p.i).s,c.K)}, ${fmt(p.f)} formasi, ${JENJANG[p.j]}${jur(p)}`,L.length);L.push(kunciPos(p))}
  H.innerHTML=`<p role="presentation">${!c.K.length?"Ketik apa saja, misalnya “hukum”, “perawat”, atau “bpk”":c.dekat?"Tidak ada yang persis. Mungkin maksudmu:":P.length?`${fmt(P.length)} jabatan cocok`:X1.length?"":"Belum ada yang cocok. Coba kata yang lebih pendek."}</p>${h}`;on=-1;N.removeAttribute("aria-activedescendant");H.scrollTop=0}
 const bukaH=q=>{isi(q);H.hidden=false;buka1=true;E.classList.add("on");N.setAttribute("aria-expanded",true)},tutup=()=>{H.hidden=true;buka1=false;E.classList.remove("on");N.setAttribute("aria-expanded",false);tampil()};
 const ambilK=x=>{k=x;tutup();N.blur();o.pilih(x)};
 N.addEventListener("focus",()=>{N.select();bukaH("");if(innerWidth<700)setTimeout(()=>E.scrollIntoView({block:"start",behavior:GERAK?"smooth":"auto"}),280)});
 N.addEventListener("input",()=>{X.hidden=!N.value;bukaH(N.value)});
 N.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(!buka1)return bukaH("");const O=H.querySelectorAll("[role=option]");if(!O.length)return;O[on]?.classList.remove("ak");on=(on+(e.key==="ArrowDown"?1:-1)+O.length)%O.length;O[on].classList.add("ak");O[on].scrollIntoView({block:"nearest"});N.setAttribute("aria-activedescendant",O[on].id)}else if(e.key==="Enter"){e.preventDefault();const x=L[on]??(N.value.trim()&&N.value!==teks()?L[0]:null);x!=null?ambilK(x):N.blur()}else if(e.key==="Escape"){tutup();N.blur()}});
 E.addEventListener("mousedown",e=>{if(e.target!==N)e.preventDefault()});
 H.addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b)ambilK(b.dataset.k)});
 X.addEventListener("click",()=>{N.value="";X.hidden=true;document.activeElement===N?bukaH(""):N.focus()});
 E.addEventListener("focusout",e=>{if(!E.contains(e.relatedTarget))tutup()});
 const A={atur(x){k=x;tampil()},cari(q){N.focus();N.value=q;X.hidden=false;bukaH(q)}};A.atur(o.nilai?.()??null);return A}
const LUP='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
/* sebelum mengetik: jabatan yang disimpan, jabatan lain di instansi yang sama, lalu yang formasinya terbanyak */
const awalPos=k=>{const t=posK(k);return[...new Set([...targetPos.map(q=>posK(q)?.p),...(t?POSISI.filter(p=>p.i===t.x.id).sort((a,b)=>b.f-a.f).slice(0,8):[]),...[...POSISI].sort((a,b)=>b.f-a.f).slice(0,12)].filter(Boolean))].slice(0,14)};

/* ---------- target ---------- */
const pasangTarget=k=>{fokus=k;simpan("fokus",k);if(!k.startsWith("ins:")){targetPos=[k,...targetPos.filter(x=>x!==k)].slice(0,8);simpan("targetPos",targetPos)}};
const punyaTarget=()=>!!(ambil("fokus",null)||ambil("targetPos",[]).length);
/* ditanyakan sekali setelah masuk, selama belum punya target */
const perluTarget=a=>a.peran!=="admin"&&!punyaTarget()&&!ambil("lewat",0);
const rincianT=t=>t.p?`${t.e?`${esc(namaL(t.e))}, `:""}${fmt(t.f??t.p.f)} kursi, ${JENJANG[t.p.j]}`:`${fmt(t.x.f)} formasi, ${t.x.jj} jabatan`;
RUTE.target=()=>{const E=$("#tj-i");let k=fokus||targetPos[0]||null;const P=INSTANSI.filter(x=>x.jj&&x.f).sort((a,b)=>b.f-a.f).slice(0,9);
 E.innerHTML=`<h1>Kamu mau ke mana?</h1><p>Pilih jabatan yang kamu incar. Rencana belajar dan analisismu akan mengikuti pilihan ini.</p><div id="tj-k"></div><div id="tj-lk" hidden></div><div id="tj-h"></div><div class="tj-b"><button class="btn mag" id="tj-s">Simpan target</button><button class="btn garis" id="tj-n">Nanti saja</button></div><p class="ket">Bisa diganti kapan saja di Akun saya.</p>`;
 const gb=()=>{const t=posK(k);if(t?.p){t.e=h?formasiPos(t.p).find(e=>e.h===h)||null:null;t.f=t.e?t.e.f:t.p.f}$("#tj-s").disabled=!t;$("#tj-h").innerHTML=t?`<div class="tj-p">${tandaI(t.x)}<div><b>${esc(t.n)}</b><span>${t.x.n}</span><em>${rincianT(t)}</em></div></div>`:`<p class="tj-t">Atau mulai dari instansinya</p><div class="tj-l">${P.map(x=>`<button type="button" data-in="${esc(x.s)}">${tandaI(x)}<span>${x.s}</span></button>`).join("")}</div>`},
 C=ketikPos($("#tj-k"),{id:"tj-c",label:"Jabatan atau instansi",nilai:()=>k,pilih:x=>{k=x;h=lokT[k]||"";gb();CL.atur(k)}}),CL=ketikLok($("#tj-lk"),{id:"tj-lc",label:"Lokasi yang kamu mau",nilai:()=>h,pilih:(_,x)=>{h=x;gb()}});let h=lokT[k]||"";gb();if(k)CL.atur(k).then(gb);
 $("#tj-h").onclick=e=>{const b=e.target.closest("[data-in]");if(b)C.cari(b.dataset.in)};
 $("#tj-s").onclick=()=>{pasangTarget(k);if(!k.startsWith("ins:"))pilihLok(k,h);ke(ambilTuju())};$("#tj-n").onclick=()=>{simpan("lewat",1);ke(ambilTuju())};};

/* ---------- avatar ----------
   Enam belas orang profesional. Avatar versi lama yang sudah tidak ada otomatis kembali ke huruf awal nama. */
const AVATAR=[["pratama","Kepala bidang"],["analis","Analis kebijakan"],["auditor","Auditor"],["humas","Pranata humas"],["dokter","Dokter"],["dosen","Dosen"],["komputer","Pranata komputer"],["statistisi","Statistisi"],["jaksa","Jaksa"],["perawat","Perawat"],["insinyur","Teknik bangunan"],["rimba","Polisi kehutanan"],["guru","Guru"],["peneliti","Peneliti"],["diplomat","Diplomat"],["sekretaris","Sekretaris"]],WARNA_A=["langit","muda","mint","kuning","biru","mag"];
const avatarHTML=(p,k="")=>AVATAR.some(a=>a[0]===p?.avatar)?`<span class="av av-${WARNA_A.includes(p.warna)?p.warna:"langit"} ${k}"><img src="assets/av/${p.avatar}.webp" alt="" width="320" height="320"></span>`:`<span class="av av-deep ${k}">${esc((AKUN?.nama||"?")[0].toUpperCase())}</span>`;
const panggilan=()=>AKUN.profil?.panggilan||AKUN.nama.split(" ")[0];

/* ---------- akun saya ---------- */
const PROV="Aceh,Sumatera Utara,Sumatera Barat,Riau,Kepulauan Riau,Jambi,Bengkulu,Sumatera Selatan,Kepulauan Bangka Belitung,Lampung,Banten,DKI Jakarta,Jawa Barat,Jawa Tengah,DI Yogyakarta,Jawa Timur,Bali,Nusa Tenggara Barat,Nusa Tenggara Timur,Kalimantan Barat,Kalimantan Tengah,Kalimantan Selatan,Kalimantan Timur,Kalimantan Utara,Sulawesi Utara,Gorontalo,Sulawesi Tengah,Sulawesi Barat,Sulawesi Selatan,Sulawesi Tenggara,Maluku,Maluku Utara,Papua,Papua Barat,Papua Barat Daya,Papua Tengah,Papua Pegunungan,Papua Selatan".split(",");
const KESIBUKAN=["Baru lulus","Belum bekerja","Karyawan swasta","Honorer atau PPPK","Wirausaha","Mahasiswa","Lainnya"];
const LENGKAP=[["avatar","Avatar"],["panggilan","Nama panggilan"],["lahir","Tanggal lahir"],["didik","Pendidikan"],["jurusan","Jurusan"],["provinsi","Provinsi"],["kesibukan","Kesibukan"],["target","Target"]];
const lengkapnya=()=>{const p=AKUN.profil||{},K=LENGKAP.filter(([k])=>k==="target"?!punyaTarget():!p[k]);return{K,n:Math.round((1-K.length/LENGKAP.length)*100)}};
const pilihan=(L,v,kosong)=>`<option value="">${kosong}</option>`+L.map(([a,b])=>`<option value="${esc(a)}"${a===v?" selected":""}>${b}</option>`).join("");
/* hari belajar berturut-turut, hari ini boleh belum diisi */
const beruntun=()=>{let n=0;for(let i=0;i<400;i++){const d=new Date(H);d.setDate(d.getDate()-i);if(harian[kunciHari(d)])n++;else if(i)break}return n};
const kepalaAk=()=>{const a=AKUN,{K,n}=lengkapnya(),t=punyaTarget()&&T();$("#pf-h").innerHTML=`<button type="button" class="pf-a" data-pf="av">${avatarHTML(a.profil)}<em>${a.profil?.avatar?"Ganti":"Pilih avatar"}</em></button><div class="pf-n"><h1>${esc(a.nama)}</h1><p>${esc(a.email)}</p>${t?`<p class="pf-t">${tandaI(t.x)}<span>Menuju <b>${esc(t.penuh)}</b></span></p>`:""}</div><div class="pf-l"><p><b>${n}%</b> profil terisi</p><i><u style="width:${n}%"></u></i><span>${K.length?`Tinggal ${K.map(x=>x[1].toLowerCase()).slice(0,3).join(", ")}${K.length>3?`, dan ${K.length-3} lagi`:""}.`:"Lengkap. Mantap!"}</span></div>`};
RUTE.akun=()=>{const a=AKUN,p=a.profil||{},t=punyaTarget()&&T(),dt=$("#v-akun").dataset;dt.b="";
 $("#akn").innerHTML=`<div class="pf-h"><div class="w" id="pf-h"></div></div><div class="w pf">
 <div class="pf-s">${[["tryout",riw.length,"tryout selesai"],["piala",riw.length?Math.max(...riw.map(total)):"–","skor terbaik"],["materi",ambil("dibaca",[]).length,`dari ${MATERI.length} materi dibaca`],["siap",beruntun(),"hari beruntun"]].map(([g,n,k])=>`<div><img src="assets/${g}.webp" alt="" width="240" height="240"><b>${n}</b><span>${k}</span></div>`).join("")}</div>
 <div class="pf-g"><div>
 ${a.gantiSandi?sandiHTML(true):""}
 <section class="pf-k" id="pf-av"><h2>Pilih avatarmu</h2><p>Enam belas profesi di pemerintahan. Pilihanmu juga tampil di kartu peserta.</p><div class="pf-v" role="group" aria-label="Avatar">${AVATAR.map(([k,n])=>`<button type="button" data-av="${k}" aria-pressed="${p.avatar===k}">${avatarHTML({avatar:k,warna:p.warna})}<span>${n}</span></button>`).join("")}</div><div class="pf-w" role="group" aria-label="Warna latar"><span>Warna latar</span>${WARNA_A.map(w=>`<button type="button" class="av-${w}" data-wr="${w}" aria-label="${w}" aria-pressed="${(p.warna||"langit")===w}"></button>`).join("")}</div></section>
 <section class="pf-k"><h2>Data diri</h2><p>Dipakai untuk mencocokkan formasi dan mengecek batas usia. Yang belum mau kamu isi boleh dikosongkan.</p><form id="f-pf" class="kisi" novalidate>
 <label>Nama lengkap<input name="nama" autocomplete="name" maxlength="60" value="${esc(a.nama)}"></label><label>Nama panggilan<input name="panggilan" autocomplete="nickname" maxlength="20" value="${esc(p.panggilan||"")}"></label>
 <label>Tanggal lahir<input name="lahir" type="date" autocomplete="bday" min="1960-01-01" max="2010-12-31" value="${esc(p.lahir||"")}"></label><label>Pendidikan terakhir<select name="didik">${pilihan(Object.entries({S:1,3:1,4:1,2:1,P:1}).map(([k])=>[k,JENJANG[k]]).sort((x,y)=>"S342P".indexOf(x[0])-"S342P".indexOf(y[0])),p.didik,"Pilih jenjang")}</select></label>
 <label>Jurusan<input name="jurusan" maxlength="80" list="pf-j" placeholder="Contoh: akuntansi" value="${esc(p.jurusan||"")}"></label><label>Provinsi<select name="provinsi" autocomplete="address-level1">${pilihan(PROV.map(x=>[x,x]),p.provinsi,"Pilih provinsi")}</select></label>
 <label>Kesibukan sekarang<select name="kesibukan">${pilihan(KESIBUKAN.map(x=>[x,x]),p.kesibukan,"Pilih kesibukan")}</select></label><label>WhatsApp (boleh kosong)<input name="wa" type="tel" inputmode="tel" autocomplete="tel" maxlength="18" placeholder="08…" value="${esc(p.wa?"0"+p.wa.slice(2):"")}"></label>
 <datalist id="pf-j">${jurSemua().map(x=>`<option value="${esc(x)}">`).join("")}</datalist><button class="btn mag">Simpan profil</button><p id="pf-p" role="status"></p></form><div id="pf-u"></div></section></div>
 <aside><section class="pf-k pf-tg"><h2>Targetku</h2><div id="pf-tk"></div><div id="pf-lk" hidden></div><div id="pf-ti"></div></section>
 <section class="pf-k ${a.analisis?"pf-on":"pf-off"}"><h2>Analisis peluang</h2>${a.analisis?`<p>Aktif${a.sampai?" sampai "+ft(new Date(a.sampai)):""}.</p><a class="btn putih" href="#analisis">Buka analisis</a>`:`<p>Lihat peluang, target skor, dan perkiraan pelamar di jabatan incaranmu.</p><a class="btn putih" href="#beli">Buka analisis</a>`}<img src="assets/o-analisis.webp" alt="" width="760" height="497"></section>
 <section class="pf-k pf-m"><a href="#kartuku"><img src="assets/kartu.webp" alt="" width="240" height="240">Kartu peserta</a><a href="#progres"><img src="assets/rasio.webp" alt="" width="240" height="240">Lihat progres</a><a href="#persiapan"><img src="assets/siap.webp" alt="" width="240" height="240">Rencana belajar</a>${a.peran==="admin"?'<a href="#kelola"><img src="assets/menu.webp" alt="" width="240" height="240">Kelola situs</a>':""}</section>
 ${a.gantiSandi?"":sandiHTML(false)}
 <button class="btn garis" id="akn-keluar">Keluar dari akun</button></aside></div></div>`;
 kepalaAk();targetAk();usiaAk()};
const sandiHTML=w=>`<section class="pf-k${w?" pf-wj":""}"><h2>Kata sandi</h2>${w?'<p class="gagal">Kamu masuk dengan kata sandi sementara. Ganti sekarang.</p>':""}<details${w?" open":""}><summary>Ganti kata sandi</summary><form id="f-sandi" class="pf-sd" novalidate><label>Kata sandi lama<input id="sd-l" type="password" autocomplete="current-password"></label><label>Kata sandi baru<input id="sd-b" type="password" autocomplete="new-password" minlength="8"><small>Minimal ${AKUN.peran==="admin"?10:8} karakter.${AKUN.utama?" Kalau suatu saat lupa, ganti ADMIN_SANDI di Netlify, lalu masuk dengan yang baru itu.":""}</small></label><button class="btn biru">Simpan kata sandi</button></form></details><p id="sd-p" role="status"></p></section>`;
/* jurusan yang tercantum di formasi, untuk saran saat mengetik */
let JSM=null;const jurSemua=()=>JSM??=[...new Set(POSISI.flatMap(p=>jurusan(p)?.l||[]).map(x=>x.replace(/^(S-?[123]|D-?(IV|III|4|3)|Diploma \S+|Sarjana)\s+/i,"").trim()).filter(x=>x.length>2&&x.length<48))].sort((a,b)=>a.localeCompare(b)).slice(0,600);
function targetAk(){const t=punyaTarget()&&T();if(!FM&&t&&lokT[t.k])muatFM().then(()=>{if(hal==="akun")targetAk()}).catch(()=>{});ketikLok($("#pf-lk"),{id:"pf-lc",label:"Lokasi formasinya",pilih:(k,h)=>{pilihLok(k,h);targetAk()}}).atur(t?t.k:null);ketikPos($("#pf-tk"),{id:"pf-c",label:t?"Ganti dengan mengetik":"Ketik jabatan incaranmu",nilai:()=>null,pilih:k=>{pasangTarget(k);kepalaAk();targetAk()}});
 $("#pf-ti").innerHTML=t?`<div class="tj-p">${tandaI(t.x)}<div><b>${esc(t.n)}</b><span>${t.x.n}</span><em>${rincianT(t)}</em></div></div>${t.p?`<a class="btn garis kc" href="#formasi-${slugP(t.p)}${t.e?"~"+t.e.h:""}">Lihat formasinya</a>`:""}`:"";}
/* usia pada hari terakhir pendaftaran */
function usiaAk(){const l=AKUN.profil?.lahir,E=$("#pf-u"),j=JADWAL.find(j=>/^Pendaftaran/.test(j[0]));if(!l||!j){E.innerHTML="";return}const a=tgl(l),b=tgl(j[2]);let n=b.getFullYear()-a.getFullYear();if(b.getMonth()<a.getMonth()||b.getMonth()===a.getMonth()&&b.getDate()<a.getDate())n--;const t=punyaTarget()&&T(),u=t&&t.p&&batasUsia(t.p);E.innerHTML=`<p class="pf-us"><b>${n} tahun</b><span>usiamu saat pendaftaran ditutup${u?`. Batas umum di jabatan targetmu ${u} tahun`:""}. <a href="#persiapan">Cek rinciannya</a></span></p>`}
async function kirimProfil(d){AKUN={...AKUN,...await api("profil",d)};const p=AKUN.profil||{};if(p.jurusan)simpan("jurusan",p.jurusan);tampilAkun();return p}
$("#akn").addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;if(b.id==="akn-keluar")return keluar();if(b.dataset.pf==="av")return $("#pf-av").scrollIntoView({block:"start",behavior:GERAK?"smooth":"auto"});
 const v=b.dataset.av,w=b.dataset.wr;if(!v&&!w)return;const lama=AKUN.profil||{},p={...lama,...(v?{avatar:v}:{warna:w})};AKUN.profil=p;$$("[data-av]").forEach(x=>{x.setAttribute("aria-pressed",x.dataset.av===p.avatar);if(w)x.querySelector(".av").className=`av av-${w} `});$$("[data-wr]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.wr===(p.warna||"langit")));kepalaAk();tampilAkun();
 try{await kirimProfil(v?{avatar:v}:{warna:w})}catch(x){AKUN.profil=lama;RUTE.akun();$("#pf-p").innerHTML=`<span class="gagal">${esc(x.message)}</span>`}});
$("#akn").addEventListener("submit",async e=>{e.preventDefault();
 if(e.target.id==="f-pf"){const P=$("#pf-p");P.textContent="";try{await sibuk(e.target.querySelector(".btn"),"Menyimpan…",()=>kirimProfil(Object.fromEntries(new FormData(e.target))));kepalaAk();usiaAk();P.innerHTML='<span class="lolos">Profil disimpan.</span>'}catch(x){P.innerHTML=`<span class="gagal">${esc(x.message)}</span>`}return}
 const P=$("#sd-p");try{AKUN=await sibuk(e.target.querySelector("button"),"Menyimpan…",()=>api("sandi",{lama:$("#sd-l").value,baru:$("#sd-b").value}));RUTE.akun();$("#sd-p").textContent="Kata sandi sudah diganti."}catch(x){P.innerHTML=`<span class="gagal">${esc(x.message)}</span>`}});
