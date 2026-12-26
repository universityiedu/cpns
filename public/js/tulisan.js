/* ============================================================
   TULISAN YANG DIGANTI ADMIN. Setiap baris: [halaman atau *, tulisan asli, tulisan baru].
   Angka di tulisan asli diganti #, dan {1} di tulisan baru berarti angka pertama dari tulisan asli,
   jadi hitung mundur dan skor tetap berjalan. Yang diganti hanya teks, tidak pernah HTML.
   ============================================================ */
const TL={peta:new Map,asal:new WeakMap,ob:null,L:[]},ANGKA=/\d+(?:[.,]\d+)*/g,TL_LUAR="#v-kelola,#v-live,#sunt,script,style,textarea,select,[contenteditable],[data-tetap],svg";
const bakuT=t=>t.replace(/\s+/g," ").trim().replace(ANGKA,"#"),halT=n=>n.parentElement?.closest(".view")?.id.slice(2)||"*";
function satuT(n){const l=TL.asal.get(n);if(l&&n.data===l.h)return;const b=bakuT(n.data);if(!/\p{L}/u.test(b)||!n.parentElement||n.parentElement.closest(TL_LUAR))return;const v=TL.peta.get(halT(n)+"|"+b)??TL.peta.get("*|"+b);if(v==null){TL.asal.delete(n);return}const A=n.data.match(ANGKA)||[],h=/^\s*/.exec(n.data)[0]+v.replace(/\{(\d+)\}/g,(_,i)=>A[i-1]??"")+/\s*$/.exec(n.data)[0];TL.asal.set(n,{a:n.data,h});n.data=h}
/* tulisan contoh di dalam kotak isian memakai daftar yang sama */
const PH="input[placeholder],textarea[placeholder]",PH_LUAR="#v-kelola,#v-live,#sunt",asalP=new WeakMap;
function satuP(e){const l=asalP.get(e);if(l&&e.placeholder===l.h)return;const b=bakuT(e.placeholder);if(!/\p{L}/u.test(b)||e.closest(PH_LUAR))return;const h0=e.closest(".view")?.id.slice(2)||"*",v=TL.peta.get(h0+"|"+b)??TL.peta.get("*|"+b);if(v==null){asalP.delete(e);return}const A=e.placeholder.match(ANGKA)||[],h=v.replace(/\{(\d+)\}/g,(_,i)=>A[i-1]??"");asalP.set(e,{a:e.placeholder,h});e.placeholder=h}
const semuaP=R=>{if(R.nodeType!==1)return;if(R.matches(PH))satuP(R);R.querySelectorAll(PH).forEach(satuP)};
const jelajahT=(R,f)=>{if(R.nodeType===3)return f(R);if(R.nodeType!==1&&R.nodeType!==9)return;const w=document.createTreeWalker(R,4),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(f)};
function pasangTulisan(L){L||=[];if(!L.length&&!TL.L.length)return;TL.ob?.disconnect();TL.ob=null;TL.L=L;jelajahT(document.body,n=>{const l=TL.asal.get(n);if(l){if(n.data===l.h)n.data=l.a;TL.asal.delete(n)}});document.querySelectorAll(PH).forEach(e=>{const l=asalP.get(e);if(l){if(e.placeholder===l.h)e.placeholder=l.a;asalP.delete(e)}});TL.peta=new Map(L.map(([h,a,b])=>[h+"|"+a,b]));if(!L.length)return;jelajahT(document.body,satuT);semuaP(document.body);
 TL.ob=new MutationObserver(M=>{for(const m of M)if(m.type==="characterData")satuT(m.target);else m.addedNodes.forEach(n=>{jelajahT(n,satuT);semuaP(n)})});TL.ob.observe(document.body,{childList:true,characterData:true,subtree:true})}
