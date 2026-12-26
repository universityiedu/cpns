/* Pintu masuk Netlify Function. Data disimpan di Netlify Blobs, tidak perlu database lain. */
import {getStore} from "@netlify/blobs";import {buatApi} from "../lib/api.mjs";
/* Nama ruang data jangan diubah setelah situs dipakai, karena akun dan pembayaran tersimpan di dalamnya. */
const toko=()=>getStore({name:"cekpns",consistency:"strong"});
const simpan={ambil:k=>toko().get(k,{type:"json"}),taruh:async(k,v,o={})=>{const r=await toko().setJSON(k,v,o.baru?{onlyIfNew:true}:{});return r?.modified!==false},hapus:k=>toko().delete(k),daftar:async a=>(await toko().list({prefix:a})).blobs.map(b=>b.key)};
const tangani=buatApi({simpan,env:k=>process.env[k]||""});
export default async(req,ctx)=>{const u=new URL(req.url);let b={};if(req.method!=="GET"){if(+(req.headers.get("content-length")||0)>2e6)return new Response('{"galat":"Kiriman terlalu besar."}',{status:413,headers:{"content-type":"application/json"}});try{b=await req.json()}catch{}}
 const r=await tangani({metode:req.method,jalur:u.pathname.replace(/^\/api\/|\/$/g,""),q:u.searchParams,b:b&&typeof b==="object"?b:{},sesi:/(?:^|;\s*)sa_sesi=([^;]+)/.exec(req.headers.get("cookie")||"")?.[1],asal:u.origin,ip:ctx?.ip||"x",tanda:req.headers.get("x-siap")==="1"});
 if(r.gambar)return new Response(Uint8Array.from(atob(r.gambar.d),c=>c.charCodeAt(0)),{headers:{"content-type":r.gambar.t,"cache-control":"public, max-age=31536000, immutable","x-content-type-options":"nosniff"}});
 const h=new Headers({"content-type":"application/json; charset=utf-8","cache-control":"no-store"});if(r.simpanan){h.set("cache-control","public, max-age=0, must-revalidate");h.set("netlify-cdn-cache-control",`public, max-age=${r.simpanan}, stale-while-revalidate=300`)}
 if(r.sesi)h.append("set-cookie",`sa_sesi=${r.sesi.nilai}; Path=/; Max-Age=${r.sesi.umur}; HttpOnly; SameSite=Lax${u.protocol==="https:"?"; Secure":""}`);
 return new Response(JSON.stringify(r.data),{status:r.status,headers:h})};
export const config={path:"/api/*"};
