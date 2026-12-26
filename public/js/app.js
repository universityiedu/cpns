const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* isi elemen hanya diganti bila berbeda, supaya gambar yang sudah tampil tidak berkedip */
const pasang=(e,h)=>{const t=document.createElement("template");t.innerHTML=h;if(t.innerHTML===e.innerHTML)return false;e.replaceChildren(t.content);return true};
const fmt=n=>n.toLocaleString("id-ID"),dc=(n,d=1)=>n.toLocaleString("id-ID",{maximumFractionDigits:d});
const KUNCI="cekpns:",ambil=(k,d)=>{try{return JSON.parse(localStorage.getItem(KUNCI+k))??d}catch{return d}},simpan=(k,v)=>{try{v==null?localStorage.removeItem(KUNCI+k):localStorage.setItem(KUNCI+k,JSON.stringify(v))}catch{}window.berubah?.(k)};
const acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ri=(a,b)=>a+(Math.random()*(b-a+1)|0),satu=a=>a[Math.random()*a.length|0];
const tgl=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)},hari=(a,b)=>Math.round((b-a)/864e5);
const kini=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const ft=d=>d.toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"});
/* h isi tambahan di atas kalimat, dipakai kotak mulai tryout */
const tanya=(t,ya,fn,h="")=>{$("#dlg-h").innerHTML=h;$("#dlg").classList.toggle("dlg-b",!!h);$("#dlg-t").textContent=t;$("#dlg-ya").textContent=ya;$("#dlg-ya").onclick=()=>{$("#dlg").close();fn()};$("#dlg").showModal()};
$("#dlg-no").onclick=()=>$("#dlg").close();

/* logo resmi instansi. Bawaannya di assets/logo, dan admin bisa menggantinya */
let LOGO={};const tandaI=(x,k="")=>`<img class="tdi rsm${k?" "+k:""}" src="${LOGO[x.id]?esc(LOGO[x.id]):`assets/logo/${x.id}.webp`}" alt="" width="200" height="200" loading="lazy">`;
/* nama jabatan tanpa jenjang, dipakai di tempat sempit */
const singkatJ=n=>n.replace(/ (Ahli (Pertama|Muda)|Terampil|Pemula)$/,"");

/* ---------- navigasi ---------- */
const HAL=["beranda","kartuku","masuk","target","aktif","live","program","dasbor","analisis","beli","posisi","formasi","instansi","latihan","tryout","belajar","materi","kartu","artikel","linimasa","persiapan","progres","akun","halaman","ketentuan","cari","kelola"];
const UMUM=["beranda","masuk","ketentuan","beli","aktif","program"],SAMA={daftar:"masuk",menu:"dasbor",premium:"beli",rasionalisasi:"analisis"},INDUK={formasi:"posisi",instansi:"posisi",beli:"analisis",materi:"belajar",latihan:"belajar",kartu:"belajar",linimasa:"dasbor",artikel:"dasbor",persiapan:"dasbor",progres:"dasbor",halaman:"dasbor",kartuku:"dasbor"};
const RUTE={};let hal="";
function buka(){let m=location.hash.slice(1),[,h,sub]=/^(instansi|posisi|formasi|materi|artikel|halaman|kelola|aktif|program)-(.+)$/.exec(m)||[,m.replace(/^analisis-.*/,"analisis"),""];const asli=h;h=SAMA[h]||h;if(!HAL.includes(h))h="beranda";
 /* semua halaman selain UMUM hanya untuk peserta yang sudah masuk */
 if(!UMUM.includes(h)&&!AKUN){if(AKUN===null){hal="tunggu";HAL.forEach(x=>$("#v-"+x).hidden=true);$("#v-tunggu").hidden=false;return}ingatTuju(m);return location.replace("#"+(ambil("pernah",0)?"masuk":h==="analisis"?"beli":"daftar"))}
 if(/^(kelola|live)$/.test(h)&&AKUN.peran!=="admin")return location.replace("#dasbor");
 $("#v-tunggu").hidden=true;hal=h;document.body.classList.toggle("ld",UMUM.includes(h)&&!(AKUN&&/^(ketentuan|beli|program)$/.test(h)));document.body.classList.toggle("bersih",/^(masuk|target|aktif|live)$/.test(h));
 HAL.forEach(x=>$("#v-"+x).hidden=x!==h);const ak=INDUK[h]||h;$$(".nav a").forEach(a=>a.hash==="#"+ak?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 scrollTo(0,0);segarkan($("#v-"+h));RUTE[h]?.(sub,asli);if(h==="beranda"&&/^l-/.test(m))$("#"+CSS.escape(m))?.scrollIntoView()}
const ke=h=>{location.hash===("#"+h)?buka():location.hash=h};

/* ---------- skor ---------- */
const MAKS={twk:150,tiu:175,tkp:225},TES3=["twk","tiu","tkp"];
let skor=ambil("skor",{twk:85,tiu:115,tkp:180,jalur:"umum",contoh:true});
const total=s=>s.twk+s.tiu+s.tkp,persen=v=>v<=.01?"< 1%":v>=.99?"> 99%":"± "+Math.round(v*100)+"%";
function cekAmbang(s){const j=JALUR[s.jalur],k=[];
 if(j.total){const t=total(s);if(t<j.total)k.push(`total kurang ${j.total-t} poin`);if(s.tiu<j.tiu)k.push(`TIU kurang ${j.tiu-s.tiu} poin`)}
 else for(const x of TES3)if(s[x]<j[x])k.push(`${x.toUpperCase()} kurang ${j[x]-s[x]} poin`);return k}
function pakai(s){skor={...s,jalur:s.jalur||skor.jalur};delete skor.contoh;simpan("skor",skor);ke("analisis")}
let riw=ambil("riwayat",[]);
function tambahRiw(n,s,lain={}){riw.push({id:Date.now(),n,twk:s.twk,tiu:s.tiu,tkp:s.tkp,...lain});riw=riw.slice(-60);simpan("riwayat",riw)}

/* ---------- pembuat soal numerik & figural ---------- */
const N=(s,ans,salah,x,f=v=>dc(v,2))=>{const u=new Set([ans]);for(const v of acak(salah))if(u.size<5&&v>0&&Number.isFinite(v)&&![...u].some(w=>f(w)===f(v)))u.add(v);for(let i=1;u.size<5;i++){const v=ans+(i%2?1:-1)*Math.ceil(i/2)*(ans>=50?5:1);if(v>0&&![...u].some(w=>f(w)===f(v)))u.add(v)}return["numerik",s,[...u].map(f),x]};
const NUM=[
()=>{const[p,a,b]=satu([[12.5,1,8],[37.5,3,8],[62.5,5,8],[87.5,7,8]]),k=ri(4,15)*b,c=ri(3,9),d=ri(11,19),r=k/b*a,h=r+c*d;return N(`${dc(p)}% × ${k} + ${c} × ${d} = …`,h,[h+c,h-d,(r+c)*d,h+10,h-10,r*c+d],`${dc(p)}% = ${a}/${b}, jadi ${k} × ${a}/${b} = ${r}. Lalu ${c} × ${d} = ${c*d}. Hasilnya ${r} + ${c*d} = ${h}.`)},
()=>{const a=ri(3,9)*10+5,b=a+ri(2,6)*2,h=b*b-a*a;return N(`${b}² − ${a}² = …`,h,[(b-a)**2,h+(b-a),h-2*a,h+100,(b+a)*2],`Pakai a² − b² = (a + b)(a − b): ${b+a} × ${b-a} = ${fmt(h)}.`)},
()=>{let a=ri(2,9),d=ri(2,4),s=[a];const i=ri(1,3),d0=d;for(let j=0;j<5;j++){a+=d;d+=i;s.push(a)}const h=s.pop();return N(`${s.join(", ")}, …`,h,[h-i,h+i,h+1,h-1,s[4]+d0],`Selisihnya ${s.slice(1).map((v,j)=>v-s[j]).join(", ")}, bertambah ${i} setiap kali. Selisih berikutnya ${h-s[4]}, jadi jawabannya ${h}.`)},
()=>{const a=ri(3,12),p=ri(2,5),b=ri(20,40),q=ri(2,6),s=[];for(let j=0;j<4;j++)s.push(a+j*p,b-j*q);const h=s.pop()-0;s.push(h);const j=s.pop();return N(`${s.join(", ")}, …`,j,[a+4*p,j+q,j-1,j+2,j+q+1],`Ada dua deret berselang-seling. Deret kedua ${b}, ${b-q}, ${b-2*q}, selalu turun ${q}. Berikutnya ${j}.`)},
()=>{const a=ri(2,5),r=satu([2,3]),k=ri(1,3),s=[a];for(let j=0;j<4;j++)s.push(s[j]*r+k);const h=s.pop();return N(`${s.join(", ")}, …`,h,[h-k,h+k,h+r,s[3]+(s[3]-s[2]),h-r],`Setiap suku dikali ${r} lalu ditambah ${k}. ${s[3]} × ${r} + ${k} = ${h}.`)},
()=>{const p=satu([15,20,25,30,40]),b=ri(3,12)*20,q=satu([10,20,30,35,45].filter(z=>z!==p)),sama=Math.random()<.25,x=p*b/100;const d=sama?null:ri(3,12)*20,y=sama?x:q*d/100;if(!sama&&Math.abs(x-y)<2)return NUM[5]();const op=["x > y","x < y","x = y","x = y + 1","hubungan x dan y tidak dapat ditentukan"],b0=x>y?0:x<y?1:2;
 return["numerik",sama?`x = ${p}% dari ${b}\ny = ${b}% dari ${p}\n\nHubungan yang tepat adalah …`:`x = ${p}% dari ${b}\ny = ${q}% dari ${d}\n\nHubungan yang tepat adalah …`,[op[b0],...op.filter((_,i)=>i!==b0)],sama?`a% dari b selalu sama dengan b% dari a. Keduanya bernilai ${dc(x)}.`:`x = ${dc(x)} dan y = ${dc(y)}, jadi ${op[b0]}.`]},
()=>{const o=satu([6,8,9,12]),h=satu([10,12,15,20]),t=o*h,c=[];for(let k=1;k<20;k++)if(t%(o+k)===0&&o+k<=t)c.push(k);if(!c.length)return NUM[6]();const k=satu(c),j=t/(o+k);return N(`Sebuah arsip dapat didigitalkan oleh ${o} pegawai dalam ${h} hari. Bila ditambah ${k} pegawai dengan kemampuan sama sejak awal, pekerjaan itu selesai dalam … hari.`,j,[j+1,j+2,j-1,h-k,Math.round(h*(o+k)/o)],`Total pekerjaan ${o} × ${h} = ${t} hari-orang. Dibagi ${o+k} orang, hasilnya ${j} hari.`)},
()=>{const a=ri(8,12)*5,b=ri(8,12)*5,j=satu([1.5,2,2.5,3]),s=(a+b)*j;return N(`Kota P dan Q berjarak ${dc(s)} km. Dua mobil berangkat bersamaan dari kedua kota dan saling mendekat dengan kecepatan ${a} km/jam dan ${b} km/jam. Mereka berpapasan setelah … jam.`,j,[j+.5,j-.5,j+1,j+1.5,j*2],`Waktu = jarak ÷ jumlah kecepatan = ${dc(s)} ÷ ${a+b} = ${dc(j)} jam.`)},
()=>{const n=satu([4,5,7]),r=ri(66,76),k=ri(1,3),b=(r+k)*(n+1)-r*n;return N(`Rata-rata nilai ${n} peserta adalah ${r}. Setelah satu peserta ikut dihitung, rata-ratanya menjadi ${r+k}. Nilai peserta itu adalah …`,b,[r+k,b-k,b+k,r+2*k,b+5],`Jumlah baru ${n+1} × ${r+k} = ${(n+1)*(r+k)}. Jumlah lama ${n} × ${r} = ${n*r}. Selisihnya ${b}.`)},
()=>{const h=ri(4,16)*50,d1=satu([20,30,40]),d2=satu([10,20]),b=h*(100-d1)/100*(100-d2)/100;return N(`Harga tas Rp${fmt(h*1000)}. Toko memberi diskon ${d1}%, lalu tambahan ${d2}% dari harga setelah diskon. Harga yang dibayar adalah …`,b*1000,[h*(100-d1-d2)*10,h*(100-d1)*10,b*1000+10000,b*1000-10000,h*(d1+d2)*10],`Setelah diskon pertama Rp${fmt(h*(100-d1)*10)}. Diskon kedua dihitung dari harga itu, menjadi Rp${fmt(b*1000)}. Diskon tidak boleh langsung dijumlahkan.`,v=>"Rp"+fmt(v))},
()=>{const[a,b]=satu([[2,3],[3,4],[2,5],[3,5],[4,5],[4,7],[3,7]]),k=ri(4,12),s=(b-a)*k;return N(`Perbandingan jumlah pegawai laki-laki dan perempuan di sebuah unit adalah ${a} : ${b}. Selisih keduanya ${s} orang. Jumlah seluruh pegawai adalah …`,(a+b)*k,[b*k,a*k,(a+b)*k+s,(a+b)*(k+1),s*(a+b)],`Selisih perbandingan ${b-a} bagian = ${s}, jadi 1 bagian = ${k}. Seluruhnya ${a+b} bagian = ${(a+b)*k} orang.`)}
];
NUM.push(...NUM_T());
const BTK={bendera:"M34 84V16L74 34L34 52",panah:"M50 14L76 46H60V86H40V46H24Z",siku:"M28 16H48V66H78V86H28Z",pai:"M50 50V14A36 36 0 0 1 86 50Z"};
const svg=(b,rot,isi,dot)=>`<svg viewBox="0 0 100 100" role="img" aria-label="${b}, putaran ${rot} derajat, ${isi?"gelap":"terang"}"><g transform="rotate(${rot} 50 50)"><path d="${BTK[b]}" fill="${isi?"#07407c":"#fff"}" stroke="#07407c" stroke-width="5" stroke-linejoin="round"/>${dot?`<circle cx="18" cy="22" r="7" fill="#d6145a"/>`:""}</g></svg>`;
const LAT={lingkaran:'<circle cx="50" cy="50" r="30"/>',persegi:'<rect x="22" y="22" width="56" height="56"/>',segitiga:'<path d="M50 18L82 76H18Z"/>'},IS=[["#fff","terang"],["#9fcbee","sedang"],["#07407c","gelap"]];
const lat=(b,i)=>`<svg viewBox="0 0 100 100" role="img" aria-label="${b} ${IS[i][1]}"><g fill="${IS[i][0]}" stroke="#07407c" stroke-width="5" stroke-linejoin="round">${LAT[b]}</g></svg>`;
const FIG=[
()=>{const b=satu(Object.keys(BTK)),d=satu([45,90,135,-45,-90]),a=ri(0,7)*45,g=k=>((a+k*d)%360+360)%360,h=g(4),lain=acak([45,90,135,180,225,270,315].map(x=>(h+x)%360)).slice(0,4);
 return["figural","Gambar manakah yang melanjutkan pola berikut?",[h,...lain].map(r=>svg(b,r,true,true)),`Setiap gambar berputar ${Math.abs(d)} derajat ${d>0?"searah":"berlawanan arah"} jarum jam.`,`<div class="fig">${[0,1,2,3].map(k=>svg(b,g(k),true,true)).join("")}<span class="tanya">?</span></div>`]},
()=>{const[b,c]=acak(Object.keys(BTK)),d=satu([90,180,270]),a=ri(0,3)*90,e=ri(0,3)*90,h=(e+d)%360,o=[[h,true],[h,false],[(h+90)%360,true],[(h+180)%360,true],[(h+270)%360,false]];
 return["figural","Gambar 1 berubah menjadi gambar 2. Dengan aturan yang sama, gambar 3 berubah menjadi …",o.map(([r,i])=>svg(c,r,i)),`Gambar diputar ${d} derajat searah jarum jam dan warnanya berubah dari terang menjadi gelap.`,`<div class="fig">${svg(b,a,false)}<u>menjadi</u>${svg(b,(a+d)%360,true)}<u>,</u>${svg(c,e,false)}<u>menjadi</u><span class="tanya">?</span></div>`]},
()=>{const B3=acak(Object.keys(LAT)),I3=acak([0,1,2]),s=(r,c)=>[B3[(r+c)%3],I3[(r+2*c)%3]],[hb,hi]=s(2,2),semua=[];for(const b of B3)for(const i of[0,1,2])if(b!==hb||i!==hi)semua.push([b,i]);const dekat=acak(semua.filter(([b,i])=>b===hb||i===hi)).slice(0,4);
 let m="";for(let r=0;r<3;r++)for(let c=0;c<3;c++)m+=r*c===4?'<span class="tanya">?</span>':lat(...s(r,c));
 return["figural","Gambar manakah yang melengkapi kotak bertanda tanya?",[[hb,hi],...dekat].map(x=>lat(...x)),"Pada setiap baris dan kolom, ketiga bentuk dan ketiga tingkat warna masing-masing muncul tepat satu kali.",`<div class="fig mx">${m}</div>`]}
];
/* petak yang berjalan mengelilingi kotak, dan bentuk yang sisinya bertambah */
FIG.push(()=>{const K=[[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2],[0,1]],a=ri(0,7),b=ri(0,7),p=satu([1,2,3]),q=satu([1,2]),g=(i,j)=>`<svg viewBox="0 0 100 100" role="img" aria-label="petak berjalan"><g stroke="#07407c" stroke-width="3">${[...Array(9)].map((_,n)=>{const x=n%3,y=n/3|0,m=K[((i%8)+8)%8],r=K[((j%8)+8)%8];return`<rect x="${10+x*27}" y="${10+y*27}" width="26" height="26" fill="${m[0]===x&&m[1]===y?"#07407c":"#fff"}"/>${r[0]===x&&r[1]===y?`<circle cx="${23+x*27}" cy="${23+y*27}" r="7" fill="#d6145a" stroke="none"/>`:""}`}).join("")}</g></svg>`,s=k=>g(a+k*p,b-k*q),A=a+4*p,B=b-4*q;return["figural","Gambar manakah yang melanjutkan pola berikut?",[s(4),g(A+1,B),g(A,B+1),g(A-1,B),g(A,B-1)],`Petak gelap maju ${p} langkah searah jarum jam. Titik merah maju ${q} langkah berlawanan arah.`,`<div class="fig">${[0,1,2,3].map(s).join("")}<span class="tanya">?</span></div>`]},
()=>{const u=ri(3,5),w=ri(0,2),g=(n,k,t)=>`<svg viewBox="0 0 100 100" role="img" aria-label="bentuk dan titik"><g stroke="#07407c" stroke-width="5" stroke-linejoin="round"><path d="M${[...Array(n)].map((_,i)=>{const r=(-90+i*360/n)*Math.PI/180;return`${(50+40*Math.cos(r)).toFixed(1)} ${(50+40*Math.sin(r)).toFixed(1)}`}).join("L")}Z" fill="${IS[((k%3)+3)%3][0]}"/></g>${[[50,50],[34,50],[66,50],[50,66]].slice(0,t).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#d6145a"/>`).join("")}</svg>`,t=k=>1+k%4,s=k=>g(u+k,w+k,t(k));return["figural","Gambar manakah yang melanjutkan pola berikut?",[s(3),g(u+3,w+4,t(3)),g(u+2,w+3,t(3)),g(u+3,w+3,t(3)-1),g(u+4,w+3,t(3))],"Setiap langkah, jumlah sisinya bertambah satu, warnanya bergeser, dan titiknya bertambah satu.",`<div class="fig">${[0,1,2].map(s).join("")}<span class="tanya">?</span></div>`]});
const bikinNum=n=>{const o=[];while(o.length<n)o.push(...acak(NUM));return acak(o).slice(0,n).map(f=>f())};
const bikinFig=n=>Array.from({length:n},(_,i)=>FIG[i%FIG.length]());
/* bentuk siap tampil: {t,tes,s,g,o:[{h,v}],x} */
/* soal numerik dan figural yang ditambahkan admin, dicampur dengan soal buatan mesin */
const TAMBAH={numerik:[],figural:[]},campur=(t,n,mesin)=>{const k=acak(TAMBAH[t]).slice(0,Math.ceil(n/3));return acak([...k,...mesin(n-k.length)])};
const siap=q=>{const tes=TOPIK[q[0]][0];return{t:q[0],tes,s:q[1],g:q[4]||"",x:q[3]||"",svg:q[0]==="figural"&&!q[5],o:acak(q[2].map((h,i)=>({h,v:tes==="TKP"?5-i:i?0:5})))}};
const HR="ABCDE";
const opsi=(q,j,buka)=>`<div class="op${q.svg?" gbr":""}">${q.o.map((o,i)=>{const max=o.v===5;let k="",m="";if(buka){if(max)k="ya";else if(j===i)k="tdk";m=q.tes==="TKP"?`<small>Nilai ${o.v}</small>`:j===i?"<small>Jawabanmu</small>":""}else if(j===i)k="on";return`<button data-o="${i}" class="${k}"${buka?" disabled":""}${j===i?' aria-pressed="true"':""}><b>${HR[i]}</b><span>${o.h}</span>${m}</button>`}).join("")}</div>`;
const isiSoal=q=>`<p class="q">${q.s.replace(/ …$/,"&nbsp;…")}</p>${q.g}`;

RUTE.tryout=()=>gambarTO();RUTE.persiapan=()=>{angkaSiap();rencana();const l=AKUN?.profil?.lahir,e=$("#u-lahir");if(l&&!e.value){e.value=l;$("#f-usia").dispatchEvent(new Event("input"))}};RUTE.latihan=()=>gambarLat();
/* ---------- latihan ---------- */
const IK={TWK:"twk",TIU:"tiu",TKP:"tkp"},NM={TWK:"Wawasan kebangsaan",TIU:"Inteligensia umum",TKP:"Karakteristik pribadi"};
const KET={TWK:"30 soal, ambang batas 65. Nilai 5 untuk jawaban benar.",TIU:"35 soal, ambang batas 80. Soal hitungan dan gambar selalu baru.",TKP:"45 soal, ambang batas 166. Setiap pilihan bernilai 1 sampai 5."};
const kolam=t=>t==="numerik"?campur("numerik",10,bikinNum):t==="figural"?campur("figural",10,bikinFig):acak(t==="TIU"?[...acak(VERBAL).slice(0,4),...campur("numerik",4,bikinNum),...bikinFig(2)]:[...TWK,...VERBAL,...TKP].filter(q=>q[0]===t||TOPIK[q[0]][0]===t)).slice(0,10);
let lt=null,salah=ambil("salah",[]),stat=ambil("stat",{}),harian=ambil("harian",{});
const kunciHari=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
function catat(q,v,tunda){(stat[q.t]??=[0,0])[0]+=v;stat[q.t][1]+=5;const h=kunciHari(new Date());harian[h]=(harian[h]||0)+1;const i=salah.findIndex(x=>x.s===q.s&&x.g===q.g);if(v>=(q.tes==="TKP"?4:5)){if(i>=0)salah.splice(i,1)}else if(i<0)salah.push(q);salah=salah.slice(-60);if(!tunda)simpanStat()}
const simpanStat=()=>{simpan("stat",stat);simpan("harian",harian);simpan("salah",salah)};
function mulaiLat(t){lt={t,q:kolam(t).map(siap),i:0,j:null,p:0};ke("latihan")}
function latKhusus(q,nama){lt={t:"",nama,q,i:0,j:null,p:0};ke("latihan")}
function gambarLat(){const E=$("#lat");
 if(!lt){const jml=k=>["numerik","figural"].includes(k)?"Selalu baru":[...TWK,...VERBAL,...TKP].filter(q=>q[0]===k).length+" soal",ps=k=>stat[k]?.[1]>=15?Math.round(stat[k][0]/stat[k][1]*100):null,mm=t=>{let a=0,b=0;for(const k in stat)if(TOPIK[k]?.[0]===t){a+=stat[k][0];b+=stat[k][1]}return b>=15?Math.round(a/b*100):null},sm=Object.values(stat).reduce((a,x)=>[a[0]+x[0],a[1]+x[1]],[0,0]),kt=Object.keys(TOPIK).filter(k=>ps(k)>=80).length;
  $("#st-latihan").innerHTML=angkaF([["latihan",fmt(Object.values(harian).reduce((a,b)=>a+b,0)),"soal dikerjakan"],["rasio",sm[1]>=15?Math.round(sm[0]/sm[1]*100)+"%":"–","nilai rata-rata"],["piala",`${kt}/${Object.keys(TOPIK).length}`,"topik sudah kuat"],["l-ulang",salah.length,"soal perlu diulang"]]);
  E.innerHTML=`<div class="lt3">${Object.keys(IK).map(t=>{const p=mm(t);return`<section class="lt-${IK[t]}"><header><img src="assets/${IK[t]}.webp" alt="" width="400" height="400"><div><h2>${NM[t]}</h2><p>${KET[t].split(".")[0]}.</p></div>${GR.cincin(p||0,p==null?"–":p+"%")}</header><div class="lt-b">${Object.entries(TOPIK).filter(([,v])=>v[0]===t).map(([k,v])=>`<button data-lat="${k}"><span><b>${v[1]}</b><small>${jml(k)}</small></span><i><u class="pt${warnaK(ps(k)==null?null:ps(k)/100)}" style="width:${ps(k)||0}%"></u></i><em>${ps(k)==null?"Mulai":ps(k)+"%"}</em></button>`).join("")}</div><button class="btn biru penuh" data-lat="${t}">Campuran ${t}</button></section>`}).join("")}</div><div class="lt2"><section class="lt-skb"><img src="assets/gedung.webp" alt="" width="300" height="300"><div><h2>Latihan SKB dasar</h2><p>Manajemen ASN, pelayanan publik, keuangan negara, dan administrasi. ${SKB.length} soal, sepuluh per sesi.</p><button class="btn biru" id="l-skb">Mulai latihan SKB</button></div></section><section class="lt-sl"><img src="assets/l-ulang.webp" alt="" width="300" height="300"><div><h2>Ulangi yang salah</h2><p>${salah.length?`${salah.length} soal pernah kamu jawab salah. Soal hilang dari daftar ini setelah kamu menjawabnya dengan benar.`:"Soal yang salah akan terkumpul di sini, supaya bisa kamu ulang sampai benar."}</p>${salah.length?'<button class="btn mag" id="l-salah">Ulangi soal yang salah</button>':""}</div></section></div>`;return}
 $("#st-latihan").innerHTML="";
 const n=lt.q.length,nama=lt.nama||TOPIK[lt.t]?.[1]||NM[lt.t];
 if(lt.i>=n){const pc=lt.p/(n*5);E.innerHTML=`<div class="sl0">${GR.cincin(pc*100,Math.round(pc*100)+"%",pc>=.7?"gv-ok":"gv-mg")}<div><h2>${lt.p} dari ${n*5} poin</h2><p>${pc>=.7?`Dasar ${nama} sudah kuat. Lanjutkan dengan tryout.`:`Baca ulang materi ${nama}, lalu coba satu sesi lagi.`}</p><div class="baris">${lt.t?`<button class="btn mag" data-lat="${lt.t}">Latihan lagi</button>`:""}${lt.t&&materiUtk(lt.t)?`<a class="btn biru" href="#materi-${materiUtk(lt.t).id}">Baca materinya</a>`:""}<button class="btn garis" data-lat="">Pilih topik lain</button></div></div></div>`;return}
 const q=lt.q[lt.i],buka=lt.j!=null;
 E.innerHTML=`<div class="soal"><div class="info"><span>${nama}, soal ${lt.i+1} dari ${n}</span><button class="link" data-lat="">Keluar</button></div><div class="maju"><i style="width:${(lt.i+buka)/n*100}%"></i></div>${isiSoal(q)}${opsi(q,lt.j,buka)}${buka?`<div class="bahas" role="status"><p><b>${q.tes==="TKP"?`Pilihanmu bernilai ${q.o[lt.j].v}. `:q.o[lt.j].v?"Benar. ":"Belum tepat. "}</b>${q.x||"Pilihan bernilai 5 bertindak langsung, menyelesaikan akar masalah, dan tetap menghormati semua pihak."}</p></div><button class="btn mag" id="l-lanjut">${lt.i+1<n?"Soal berikutnya":"Lihat hasil"}</button>`:""}</div>`}
$("#lat").addEventListener("click",e=>{const b=e.target.closest("[data-o]");if(b&&lt&&lt.j==null){lt.j=+b.dataset.o;{const q=lt.q[lt.i],v=q.o[lt.j].v;lt.p+=v;catat(q,v);if(v===5)letus(b)}gambarLat();$("#l-lanjut").focus({preventScroll:true});$("#l-lanjut").scrollIntoView({block:"nearest"})}else if(e.target.id==="l-skb")latKhusus(acak(SKB).slice(0,10).map(siap),"SKB dasar");else if(e.target.id==="l-salah")latKhusus(acak(salah).slice(0,10),"Ulang soal salah");else if(e.target.id==="l-lanjut"){lt.i++;lt.j=null;gambarLat();scrollTo(0,$("#lat").offsetTop-90)}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-lat]");if(!b)return;const t=b.dataset.lat;if(t)mulaiLat(t);else{lt=null;gambarLat();scrollTo(0,0)}});

/* ---------- tryout ----------
   Soal datang dari server tanpa kunci. Nilai dihitung server setelah peserta selesai, dan tryout tidak memakai pembahasan. */
/* daftar paket diatur admin dan dikirim server: kunci id, n nama, m menit */
const PAKET=new Map([1,2,3,4,5,6,7,8,9,10].map(n=>[String(n),{n:"Paket "+n,m:100}]));
let ujian=ambil("ujian",null),hasil=ambil("hasil",null),jam=null,kirim="";
if(ujian&&!ujian.kode){ujian=null;simpan("ujian",null)}if(hasil&&!hasil.s){hasil=null;simpan("hasil",null)}
async function mulaiTO(p){let d;try{d=await api("mulai",{paket:String(p)})}catch(x){return tanya(x.message,"Tutup",()=>{})}
 const n=d.q.length;ujian={p:d.paket,n:d.n,kode:d.kode,q:d.q.map(q=>({...q,g:q.g||"",o:q.o.map(h=>({h}))})),j:Array(n).fill(null),r:Array(n).fill(0),w:Array(n).fill(0),t0:Date.now(),i:0,akhir:Date.now()+d.m*6e4};hasil=null;kirim="";simpan("hasil",null);simpan("ujian",ujian);ke("tryout");gambarTO();scrollTo(0,0)}
const hitungWaktu=()=>{const n=Date.now();ujian.w[ujian.i]+=Math.min(600,(n-(ujian.t0||n))/1e3);ujian.t0=n};
/* waktu rata-rata per subtes dan jumlah soal kosong */
function rekam(u){const w={};u.q.forEach((q,i)=>{const z=w[q.tes]??=[0,0];z[0]+=u.w[i]||0;z[1]++});for(const k in w)w[k][0]=Math.round(w[k][0]);return{w,kosong:u.j.filter(x=>x==null).length}}
async function selesai(){if(kirim==="jalan")return;clearInterval(jam);if(!ujian.tutup){hitungWaktu();ujian.tutup=true;simpan("ujian",ujian)}kirim="jalan";gambarTO();scrollTo(0,0);const u=ujian;let s;
 try{s=await api("nilai",{kode:u.kode,jawaban:u.j})}catch(x){kirim=x.kode===409?"batal":"gagal";kirimPesan=x.message;return gambarTO()}
 const rk=rekam(u);for(const[t,[v,m]]of Object.entries(s.t)){(stat[t]??=[0,0])[0]+=v;stat[t][1]+=m}const h=kunciHari(new Date());harian[h]=(harian[h]||0)+u.j.length-rk.kosong;simpanStat();
 hasil={p:u.p,n:u.n,s,rk};simpan("hasil",hasil);tambahRiw(`${u.n||"Tryout"}, ${new Date().toLocaleDateString("id-ID",{day:"numeric",month:"short"})}`,s,{t:s.t,paket:u.p,...rk});ujian=null;kirim="";simpan("ujian",null);gambarTO();scrollTo(0,0)}
let kirimPesan="";
function detik(){if(!ujian)return clearInterval(jam);const s=Math.max(0,Math.ceil((ujian.akhir-Date.now())/1e3)),e=$("#jam");if(e){e.textContent=`${s/60|0}:${String(s%60).padStart(2,"0")}`;e.classList.toggle("habis",s<300)}if(!s)selesai()}
function gambarTO(){const E=$("#to");clearInterval(jam);
 if(ujian&&!kirim&&(ujian.tutup||ujian.akhir<=Date.now()))return void selesai();
 if(ujian&&kirim){E.innerHTML=`<div class="w blok nil"><img src="assets/m-time.webp" alt="" width="780" height="816">${kirim==="jalan"?`<h1>Menghitung nilaimu…</h1>`:`<h1>Nilai belum bisa dihitung</h1><p>${esc(kirimPesan)}</p><div class="baris">${kirim==="gagal"?'<button class="btn mag" id="t-ulangi">Kirim lagi</button>':""}<button class="btn garis" id="t-buang">Kembali ke daftar paket</button></div>${kirim==="gagal"?"<p>Jawabanmu masih tersimpan di perangkat ini.</p>":""}`}</div>`;return}
 if(ujian){const u=ujian,q=u.q[u.i],n=u.q.length;let grup="";["TWK","TIU","TKP"].forEach(t=>{grup+=`<h3>${NM[t]}</h3><div class="no">${u.q.map((x,i)=>x.tes===t?`<button data-ke="${i}" class="${u.r[i]?"ragu":u.j[i]!=null?"isi":""}${i===u.i?" kini":""}" aria-label="Soal ${i+1}${u.j[i]!=null?", terjawab":""}${u.r[i]?", ragu-ragu":""}">${i+1}</button>`:"").join("")}</div>`});
  E.innerHTML=`<div class="waktu"><div class="w"><span><b>${u.j.filter(x=>x!=null).length}</b> dari ${n} terjawab<i><u style="width:${u.j.filter(x=>x!=null).length/n*100}%"></u></i></span><b id="jam" role="timer"></b><button class="btn mag" id="t-selesai">Selesai</button></div></div><div class="w uji"><div class="soal"><div class="info"><span>${esc(u.n||"Tryout")}, ${q.tes}, soal ${u.i+1}</span></div>${isiSoal(q)}${opsi(q,u.j[u.i],false)}<div class="baris"><button class="btn garis" data-ke="${u.i-1}"${u.i?"":" disabled"}>Sebelumnya</button><button class="btn garis" id="t-ragu" aria-pressed="${!!u.r[u.i]}">${u.r[u.i]?"Batal ragu-ragu":"Tandai ragu-ragu"}</button><button class="btn biru" data-ke="${u.i+1}"${u.i<n-1?"":" disabled"}>Berikutnya</button></div></div><aside class="peta" aria-label="Nomor soal">${grup}</aside></div>`;
  detik();jam=setInterval(detik,500);return}
 E.innerHTML=hasil?hasilTO():lobiTO()}
new MutationObserver(()=>{if($("#to .hf"))segarkan($("#v-tryout"))}).observe($("#to"),{childList:true});
$("#to").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(b.id==="t-ulangi"){kirim="";return selesai()}if(b.id==="t-buang"){const f=()=>{ujian=null;kirim="";simpan("ujian",null);gambarTO()};return kirim==="batal"?f():tanya("Jawaban yang belum dinilai akan dihapus.","Hapus jawaban",f)}
 if(ujian){if(d.mulai)return;hitungWaktu();if(d.o!=null)ujian.j[ujian.i]=+d.o;else if(d.ke!=null)ujian.i=+d.ke;else if(b.id==="t-ragu")ujian.r[ujian.i]^=1;else if(b.id==="t-selesai"){const k=ujian.j.filter(x=>x==null).length;return tanya(k?`Masih ada ${k} soal kosong. Selesaikan sekarang?`:"Semua soal terjawab. Selesaikan sekarang?","Selesaikan",selesai)}simpan("ujian",ujian);gambarTO();if(d.ke!=null)scrollTo(0,0);return}
 if(b.id==="t-ras")pakai({twk:hasil.s.twk,tiu:hasil.s.tiu,tkp:hasil.s.tkp,jalur:skor.jalur});if(b.id==="t-kartu"){skor={twk:hasil.s.twk,tiu:hasil.s.tiu,tkp:hasil.s.tkp,jalur:skor.jalur};simpan("skor",skor);ke("kartuku")}if(b.id==="t-ulang"){hasil=null;simpan("hasil",null);gambarTO();scrollTo(0,0)}});

/* ---------- materi ----------
   Isi materi ada di pelajaran.js, baru diunduh saat halaman ini dibuka */
RUTE.materi=async id=>{if(id==="twk"||id==="tiu")id="klp-"+id;if(!window.bukaMateri){$("#v-materi").innerHTML='<div class="w blok"><p>Memuat…</p></div>';try{await unduhJS("pelajaran")}catch(x){$("#v-materi").innerHTML=`<div class="w blok"><p class="gagal">${x.message}</p></div>`;return}if(hal!=="materi")return}bukaMateri(id);scrollTo(0,0)};
/* ---------- persiapan ---------- */
const H=kini();
const BRK=["KTP elektronik","Kartu keluarga","Ijazah asli","Transkrip nilai asli","Pas foto terbaru sesuai ketentuan","Swafoto saat mendaftar","Surat lamaran bermeterai","Surat pernyataan bermeterai","Dokumen khusus jabatan, misalnya STR atau sertifikat bahasa","Kartu peserta ujian setelah lolos administrasi"];let ck=ambil("berkas",{});
$("#p-berkas").innerHTML=BRK.map((b,i)=>`<label class="cek"><input type="checkbox" id="b-${i}"${ck[i]?" checked":""}><span>${b}</span></label>`).join("");
$("#p-berkas").addEventListener("change",e=>{ck[e.target.id.slice(2)]=e.target.checked;simpan("berkas",ck);angkaSiap()});
{const r=ambil("rencana",null);if(r){$("#p-tgl").value=r.t;$("#p-jam").value=r.j}}
/* angka di kepala halaman persiapan dan cincin berkas */
const jmlBerkas=()=>BRK.filter((_,i)=>ck[i]).length;
function angkaSiap(){const n=jmlBerkas(),h=sisaSKD(),m=+$("#p-jam").value;$("#st-persiapan").innerHTML=angkaF([["l-kalender",h>0?h:"–","hari lagi menuju SKD"],["l-berkas",`${n}/${BRK.length}`,"berkas sudah siap"],["tryout",m/60+" jam","waktu belajar per hari"],["latihan",h>0?fmt(Math.round(h*m/60)):"–","jam belajar tersisa"]]);$("#p-ring").innerHTML=GR.cincin(n/BRK.length*100,n,n===BRK.length?"gv-ok":"")+`<p><b>${n===BRK.length?"Semua berkas siap":`${BRK.length-n} berkas lagi`}</b>Centang yang sudah kamu siapkan. Tersimpan di akunmu.</p>`}
function rencana(){const t=$("#p-tgl").value,E=$("#p-rencana");if(!t)return;const n=hari(H,tgl(t));if(n<7){E.innerHTML=`<p>${n<0?"Tanggal itu sudah lewat. Pilih tanggal ujianmu.":"Waktumu kurang dari seminggu. Kerjakan satu tryout setiap hari, ulangi soal yang salah, dan jaga waktu tidur."}</p>`;return}
 const m=+$("#p-jam").value,w=["twk","tiu","tkp"].map(x=>Math.max(.1,1-skor[x]/MAKS[x])),z=w.reduce((a,b)=>a+b),p=w.map(x=>Math.max(5,Math.round(x/z*m/5)*5)),lem=["TWK","TIU","TKP"][w.indexOf(Math.max(...w))];
 const c=[Math.floor(n*.45),Math.floor(n*.8),n-1],g=k=>{const d=new Date(H);d.setDate(d.getDate()+k);return d.toLocaleDateString("id-ID",{day:"numeric",month:"short"})};
 E.innerHTML=`<p><b>${n} hari sampai ujian.</b> Pembagian menit per hari${skor.contoh?" memakai skor contoh. Kerjakan tryout dulu agar sesuai.":` mengikuti skormu. ${lem} mendapat porsi terbesar.`}</p>${GR.bagian(p.map((x,i)=>[["TWK","TIU","TKP"][i],x,"g"+i,x+" menit"]),"gv-bs")}<ol class="tk3">${[["Fondasi","l-baca",0,c[0],"Selesaikan semua materi, mulai dari "+lem+". Latih 10 soal per topik setelah membaca."],["Penguatan","l-latih",c[0]+1,c[1],"Latihan campuran setiap hari. Satu paket tryout per minggu, lalu latih topik dengan persentase terendah."],["Simulasi","l-ujian",c[1]+1,c[2],"Dua paket tryout per minggu pada jam yang sama dengan sesi ujianmu. Kurangi materi baru."]].map(([a,b,x,y,d])=>`<li><img src="assets/${b}.webp" alt="" loading="lazy"><div><b>${a}</b><span>${g(x)} – ${g(y)}</span><p>${d}</p></div></li>`).join("")}</ol>`}
$("#f-ren").addEventListener("input",()=>{simpan("rencana",{t:$("#p-tgl").value,j:$("#p-jam").value});angkaSiap();rencana()});

