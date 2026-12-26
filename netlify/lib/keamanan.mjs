/* Kata sandi, sesi, dan tanda tangan. Memakai Web Crypto supaya kode yang sama jalan di Netlify dan di mode contoh. */
const E=new TextEncoder,C=globalThis.crypto;
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const dari=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
const heks=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
export const sha=async(s,j="SHA-256")=>heks(await C.subtle.digest(j,E.encode(s)));
export const sama=(a,b)=>{a=String(a);b=String(b);let d=a.length^b.length;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i%Math.max(1,b.length));return d===0};
export const acakTeks=n=>b64(C.getRandomValues(new Uint8Array(n))).slice(0,n);
/* sandi sementara tanpa huruf yang mudah tertukar */
export const sandiSementara=()=>[...C.getRandomValues(new Uint8Array(10))].map(x=>"abcdefghjkmnpqrstuvwxyz23456789"[x%31]).join("");
async function turunkan(sandi,garam,iter){const k=await C.subtle.importKey("raw",E.encode(sandi.normalize("NFKC")),"PBKDF2",false,["deriveBits"]);return b64(await C.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:dari(garam),iterations:iter},k,256))}
export async function kunciSandi(sandi,iter){const g=b64(C.getRandomValues(new Uint8Array(16)));return{g,i:iter,h:await turunkan(sandi,g,iter)}}
export const cocokSandi=async(sandi,s)=>!!s&&sama(await turunkan(sandi,s.g,s.i),s.h);
const mac=async(t,rahasia)=>b64(await C.subtle.sign("HMAC",await C.subtle.importKey("raw",E.encode(rahasia),{name:"HMAC",hash:"SHA-256"},false,["sign"]),E.encode(t)));
export async function buatSesi(id,versi,sampai,rahasia){const b=`${id}.${versi}.${sampai}`;return b+"."+await mac("sesi|"+b,rahasia)}
export async function bacaSesi(t,rahasia,kini){const p=String(t||"").split(".");if(p.length!==4||!sama(p[3],await mac("sesi|"+p.slice(0,3).join("."),rahasia))||+p[2]<kini)return null;return{id:p[0],versi:+p[1]}}
