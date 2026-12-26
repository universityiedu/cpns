/* ============================================================
   MODEL TARGET SKOR 2026
   1. Skor SKD peserta 2024 mendekati sebaran normal, tengah 323 dan simpangan 48.
      Angka ini dicocokkan pada 11 instansi dan 2 jabatan yang diketahui skor
      terakhir lolosnya sekaligus jumlah pesertanya per formasi.
   2. Dari skor terakhir yang lolos pada 2024, dihitung porsi peserta yang lolos.
   3. Porsi itu dibagi kenaikan persaingan (pelamar per formasi 2026 dibanding 2024).
   4. BATAS  = skor untuk masuk peringkat 3 kali formasi, yaitu syarat ikut SKB.
      TARGET = yang lebih tinggi dari dua angka: skor peringkat sebanyak formasi,
               atau skor dengan peluang 85% melewati batas. Dibulatkan ke atas, kelipatan 5.
   Kenaikan persaingan tidak pernah dihitung di bawah 1. Bila kenaikan di satu instansi lebih kecil
   daripada rata-rata nasional di luar Kemenhut, angkanya dicampur 30% dengan kenaikan nasional,
   karena jumlah pelamar masih bergerak dan sebarannya antarjabatan belum diumumkan.
   ============================================================ */
import {LALU,JABATAN,AKHIR} from "./data2024.mjs";
import "../../public/js/data.js";import "../../public/js/posisi.js";
const {INSTANSI,POSISI_MENTAH}=globalThis;
const TENGAH=323,SIMPANG=48,LOLOS_AMBANG=.39,LANTAI=311,PADAT_MAKS=5,Z85=1.0364,CAMPUR=.3;
/* pelamar akhir diperkirakan bertambah 8% sampai pendaftaran ditutup. Pada 2024, 76,6% pelamar lolos administrasi. */
export const ANGGAPAN={tambah:1.08,lolosAdm:.766};
const fN=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2)*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-d:d};
const inv=p=>{let a=-6,b=6;for(let i=0;i<50;i++){const m=(a+b)/2;fN(m)<p?a=m:b=m}return(a+b)/2};
const skorDi=p=>TENGAH+SIMPANG*inv(1-p),porsiDi=s=>1-fN((s-TENGAH)/SIMPANG);
/* nasional 2024. Tengah dan sebar: 17.375 formasi yang punya data. Tertinggi: laporan kinerja BKN 2024 */
const NASIONAL24={med:368,min:286,max:484,sebar:[4562,9765,3002,46],puncak:509};
/* jabatan dengan data peserta tetapi tanpa skor terakhir */
const dariPeserta=([q,n,,skd])=>{const p=3*q/n;return p>=LOLOS_AMBANG?LANTAI:Math.max(LANTAI,q<=2?(skorDi(p)+skd)/2:Math.min(skorDi(p),skd+30))};
const acuan=(i,k)=>{const r=JABATAN[i];if(r?.A?.[k])return{v:r.A[k],sd:22};if(r?.B?.[k])return{v:dariPeserta(r.B[k]),sd:26};const z=AKHIR[i]?.[k];return z?{v:z,sd:26}:null};
const SELISIH={};for(const i in JABATAN)for(const k of new Set([...Object.keys(JABATAN[i].A||{}),...Object.keys(JABATAN[i].B||{})]))(SELISIH[k]??=[]).push([i,acuan(i,k).v-LALU[i].skd.med]);
const NAS24=12.3,MASSAL=/^(Polisi Kehutanan|Manggala Agni)/;
/* hasil: {kunci:[batas,target,simpangan,dasar,naik,r26,asal,perkiraan skor lolos terakhir 2024]} */
export function hitungPeta(ubah={},anggapan={}){
 const A={...ANGGAPAN,...anggapan},f=A.tambah*A.lolosAdm,O={};let P=0,F=0,P1=0,F1=0;
 const X=INSTANSI.map(x=>({...x,...LALU[x.id],pelamar:ubah[x.id]?.pelamar??x.pelamar,f:ubah[x.id]?.f??x.f}));for(const x of X)if(x.f&&x.pelamar){P+=x.pelamar;F+=x.f;if(x.id!=="kemenhut"){P1+=x.pelamar;F1+=x.f}}const nas=P/F*f,luar=P1/F1*f,naikLuar=luar/NAS24;
 /* Kemenkumham dipecah tiga, jadi kenaikan tiap pecahannya paling kecil sama dengan gabungannya */
 const HAM=X.filter(x=>["kemenimipas","kemenkum","kemenham"].includes(x.id)),gab=HAM.reduce((a,x)=>a+(x.pelamar||0),0)/HAM.reduce((a,x)=>a+(x.f||0),0)*f/48.6;
 const jadi=(b24,sd,padat,dasar,r,asal)=>{const u=Math.min(PADAT_MAKS,Math.max(1,padat)),p=porsiDi(Math.max(LANTAI,b24))/u,b=p>=LOLOS_AMBANG&&b24<=TENGAH+12?Math.max(LANTAI,b24):skorDi(p),t=Math.max(b+Z85*sd,skorDi(p/3));return[Math.round(b),Math.ceil(t/5)*5,sd,dasar,Math.round(u*10)/10,r?Math.round(r*10)/10:null,asal||"",Math.round(b24)]};
 for(const x of X){const r=x.f&&x.pelamar?x.pelamar/x.f:null,re=r?r*f:nas,sendiri=Math.max(re/(x.r24||NAS24),HAM.includes(x)?gab:0),padat=x.id==="kemenhut"?sendiri:Math.max(sendiri,sendiri**(1-CAMPUR)*naikLuar**CAMPUR),med=x.skd?.med??368;
  O["ins:"+x.id]=jadi(med,34,padat,x.skd?"instansi":"nasional",r);
  for(const b of (POSISI_MENTAH[x.id]||"").split(";").filter(Boolean)){const k=b.split("|")[0],q=x.id==="kemenhut"&&!MASSAL.test(k)?Math.max(padat,luar/x.r24):padat,a=acuan(x.id,k);
   if(a)O[x.id+":"+k]=jadi(a.v,a.sd,q,"jabatan",r);
   else{const o=(SELISIH[k]||[]).filter(z=>z[0]!==x.id);if(o.length)O[x.id+":"+k]=jadi(med+o.reduce((s,z)=>s+z[1],0)/(o.length+1),30,q,"serupa",r,o.map(z=>INSTANSI.find(y=>y.id===z[0]).s).join(", "));else O[x.id+":"+k]=jadi(med,34,q,x.skd?"instansi":"nasional",r)}}}
 /* angka 2024 apa adanya: i per instansi, j per jabatan (a skor lolos terakhir, b [kuota, peserta, lolos ambang, SKD dan SKB terendah yang lulus akhir]) */
 const I24={},J24={};let pA=0,lA=0;for(const x of INSTANSI){let pI=0,lI=0;for(const b of Object.values(JABATAN[x.id]?.B||{})){pI+=b[1];lI+=b[2]}pA+=pI;lA+=lI;const l=LALU[x.id];if(l)I24[x.id]={...(l.skd||{}),r24:l.r24,ref:(l.ref||[]).slice(0,4).map(r=>r.slice(0,2)),...(pI?{amb:[pI,lI]}:{})};const r=JABATAN[x.id]||{};for(const k in r.A||{})(J24[x.id+":"+k]??={}).a=r.A[k];for(const k in r.B||{})(J24[x.id+":"+k]??={}).b=r.B[k];for(const k in AKHIR[x.id]||{})(J24[x.id+":"+k]??={}).c=AKHIR[x.id][k]}
 return{peta:O,lalu:{i:I24,j:J24,n:{...NASIONAL24,amb:[pA,lA]}},nasional:{pelamar:P,formasi:F,r26:Math.round(P/F*10)/10,luar:Math.round(P1/F1*10)/10,naik:Math.round(naikLuar*10)/10,tengah:TENGAH,simpang:SIMPANG,ikut:Math.round(f*1000)/1000}}}
