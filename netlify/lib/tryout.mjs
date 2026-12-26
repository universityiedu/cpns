/* ============================================================
   PAKET TRYOUT SKD. Kunci jawaban hanya ada di server: peserta menerima soal tanpa kunci, lalu server yang menghitung nilainya.
   Isi bawaan ada di folder tryout. Perubahan admin disimpan terpisah, jadi isi bawaan selalu bisa dikembalikan.
     isi/paket    urutan paket: [{id, n nama, m menit, mati}]
     paket/<id>   isi paket yang sudah diubah atau dibuat admin, berupa daftar butir:
                  {a:"1-57"}            soal bawaan nomor 57 dari paket 1, tidak diubah
                  {a:"1-57", s, o}      soal bawaan dengan teks yang diubah
                  {t, s, o, g}          soal baru. Pilihan pertama selalu jawaban terbaik
   ============================================================ */
import P1 from "./tryout/paket1.mjs";import P2 from "./tryout/paket2.mjs";import P3 from "./tryout/paket3.mjs";import P4 from "./tryout/paket4.mjs";import P5 from "./tryout/paket5.mjs";import P6 from "./tryout/paket6.mjs";import P7 from "./tryout/paket7.mjs";import P8 from "./tryout/paket8.mjs";import P9 from "./tryout/paket9.mjs";import P10 from "./tryout/paket10.mjs";import {KOLEKSI,Salah,TOPIK_SAH} from "./bersih.mjs";
const ASAL={1:P1,2:P2,3:P3,4:P4,5:P5,6:P6,7:P7,8:P8,9:P9,10:P10},TES={nasionalisme:"TWK",integritas:"TWK",belanegara:"TWK",pilar:"TWK",bahasa:"TWK",verbal:"TIU",numerik:"TIU",figural:"TIU"},tes=t=>TES[t]||"TKP";
export const STANDAR={TWK:30,TIU:35,TKP:45},PAKET_BAWAAN=Object.keys(ASAL).map(id=>({id,n:"Paket "+id,m:100,mati:false}));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const acakan=b=>{let a=b>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kocok=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cari=a=>{const m=/^([1-9]\d?)-(\d{1,3})$/.exec(a||"");return m&&ASAL[m[1]]?.[m[2]-1]||null};
/* satu butir menjadi soal lengkap: gbr berisi HTML bawaan atau alamat gambar admin, svg berarti pilihannya gambar bawaan */
const utuh=b=>{const q=b.a?cari(b.a):null;if(b.a&&!q)return null;const svg=q?.t==="figural"&&!b.o;return{t:q?q.t:b.t,s:b.s||q.s,o:b.o||q.o,g:q?q.g||"":b.g?`<img class="gb-s" src="${esc(b.g)}" alt="">`:"",svg}};
export const isiBawaan=id=>ASAL[id]?ASAL[id].map((_,i)=>({a:id+"-"+(i+1)})):[];
export const hitungIsi=B=>{const o={TWK:0,TIU:0,TKP:0};for(const b of B){const q=b.a?cari(b.a):b;if(q)o[tes(q.t)]++}return o};
export const lengkap=B=>{const h=hitungIsi(B);return Object.keys(STANDAR).every(k=>h[k]===STANDAR[k])};
/* soal untuk peserta, dan kunci ringkas yang disimpan di server sampai ujian dinilai */
export function siapkan(B,benih){const r=acakan(benih),L=B.map(utuh).filter(Boolean),K=[],q=["TWK","TIU","TKP"].flatMap(t=>kocok(L.filter(x=>tes(x.t)===t),r)).map(x=>{const ur=kocok([0,1,2,3,4],r);K.push([x.t,ur.join("")]);return{t:x.t,tes:tes(x.t),s:esc(x.s),...(x.g?{g:x.g}:{}),...(x.svg?{svg:1}:{}),o:ur.map(i=>x.svg?x.o[i]:esc(x.o[i]))}});return{q,kunci:K}}
/* TWK dan TIU: benar 5, salah 0. TKP: 5 sampai 1. Soal kosong bernilai 0. */
export function nilaiKunci(K,J){const s={twk:0,tiu:0,tkp:0,t:{}};K.forEach(([t,ur],i)=>{const j=J?.[i],k=Number.isInteger(j)&&j>=0&&j<5?+ur[j]:null,T=tes(t),v=k===null?0:T==="TKP"?5-k:k?0:5,z=s.t[t]??=[0,0];s[T.toLowerCase()]+=v;z[0]+=v;z[1]+=5});return s}
/* bentuk untuk penyunting admin */
export const untukAdmin=B=>B.map(b=>{const q=utuh(b);return q&&{...(b.a?{a:b.a}:{}),t:q.t,s:q.s,o:q.o,g:b.a?q.g:b.g||"",...(q.svg?{svg:1}:{}),...(b.s||b.o?{ubah:1}:{})}}).filter(Boolean);
/* pemeriksaan butir yang dikirim admin. Teks yang sama dengan bawaan tidak disimpan lagi */
export function bersihkan(B){if(!Array.isArray(B))throw new Salah("Isi paket belum benar.");if(B.length>160)throw new Salah("Satu paket maksimal 160 soal.");const ada=new Set;return B.map((b,i)=>{try{if(b?.a){const q=cari(b.a);if(!q)throw new Salah("soal bawaan tidak ditemukan");if(ada.has(b.a))throw new Salah("soal ini sudah ada di paket yang sama");ada.add(b.a);const o={a:b.a};if(q.t==="figural"){if(b.s&&b.s!==q.s)o.s=KOLEKSI.soal({t:q.t,s:b.s,o:["1","2","3","4","5"]}).s;return o}if(b.s||b.o){const v=KOLEKSI.soal({t:q.t,s:b.s||q.s,o:b.o||q.o});if(v.s!==q.s)o.s=v.s;if(v.o.some((x,k)=>x!==q.o[k]))o.o=v.o}return o}
  if(!TOPIK_SAH.includes(b?.t))throw new Salah("pilih topik soal");const v=KOLEKSI.soal(b);return{t:v.t,s:v.s,o:v.o,...(v.g?{g:v.g}:{})}}catch(x){if(x instanceof Salah)throw new Salah(`Soal nomor ${i+1}: ${x.message}`);throw x}})}
