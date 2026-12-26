/* ============================================================
   PEMBUKA: Gading melompat di tangga skor.
   Gambarnya sudah jadi (assets/tangga-*.webp dan gading-lompat.webp), jadi animasi mulai begitu gambar terunduh
   dan tidak menunggu mesin 3D. Lembar Gading: 8 kolom, 4 baris; 0-9 lompat, 10-19 sorak, 20-29 lambai, 30 tunjuk, 31 waktu.
   ============================================================ */
(()=>{
/* ukuran dalam pecahan lebar dan tinggi panggung: b bendera, k titik kaki [x, y, tinggi satu satuan], p sisi tiap anak tangga */
const DT={
 pc:{r:0.64286,mulai:0,b:[0.604,0.0799,0.1156,0.116],k:[[0.1228,0.8407,0.0793],[0.2265,0.7587,0.0793],[0.3284,0.6781,0.0793],[0.4286,0.5989,0.0793],[0.5271,0.521,0.0793],[0.624,0.4443,0.0792]],p:[[[0.0807,1.2188],[0.0692,0.9679],[0.0889,0.8576],[0.0861,0.7917],[0.1831,0.7816],[0.177,0.8801],[0.188,1.2008]],[[0.1906,1.2004],[0.1797,0.8798],[0.1855,0.7813],[0.1833,0.7154],[0.2782,0.7065],[0.2856,0.7935],[0.2944,1.183]],[[0.2969,1.1826],[0.2882,0.7932],[0.2805,0.7063],[0.279,0.6404],[0.3718,0.6326],[0.3923,0.7084],[0.3974,1.1658]],[[0.3998,1.1654],[0.3948,0.7082],[0.3741,0.6324],[0.3732,0.5665],[0.464,0.5598],[0.497,0.6249],[0.4972,1.1491]],[[0.4995,1.1487],[0.4995,0.6247],[0.4662,0.5596],[0.4659,0.4937],[0.5547,0.4881],[0.6,0.5428],[0.5939,1.1328]],[[0.5962,1.1325],[0.6024,0.5426],[0.5569,0.488],[0.5572,0.4221],[0.6441,0.4175],[0.7011,0.4621],[0.6878,1.1171]]]},
 hp:{r:0.84615,mulai:2,b:[0.5755,0.0705,0.1739,0.1325],k:[[-0.1545,0.9416,0.1186],[0.0032,0.8468,0.1186],[0.1579,0.7538,0.1185],[0.3096,0.6626,0.1185],[0.4584,0.5732,0.1185],[0.6044,0.4854,0.1185]],p:[[[-0.2242,1.3808],[-0.2473,1.0959],[-0.1922,0.9525],[-0.1976,0.8785],[-0.0504,0.8656],[-0.0816,0.9932],[-0.059,1.3572]],[[-0.055,1.3566],[-0.0775,0.9928],[-0.0468,0.8653],[-0.0511,0.7912],[0.0924,0.7799],[0.0848,0.8922],[0.1042,1.3339]],[[0.108,1.3334],[0.0888,0.8918],[0.0959,0.7796],[0.0927,0.7055],[0.2327,0.6957],[0.2478,0.7932],[0.2615,1.3115]],[[0.2652,1.3109],[0.2517,0.7929],[0.2361,0.6954],[0.2341,0.6213],[0.3705,0.6129],[0.4075,0.6963],[0.4132,1.2898]],[[0.4168,1.2893],[0.4113,0.696],[0.3738,0.6127],[0.3729,0.5387],[0.506,0.5316],[0.564,0.6013],[0.5596,1.2689]],[[0.5631,1.2684],[0.5677,0.601],[0.5092,0.5314],[0.5093,0.4574],[0.6391,0.4517],[0.7174,0.5081],[0.701,1.2487]]]}};
const muat=(s,p)=>{const i=new Image();i.fetchPriority=p||"auto";i.src="assets/"+s+".webp";return i},GL=muat(innerWidth>900?"gading-lompat":"gading-lompat-hp","high"),siap=i=>i.complete&&i.naturalWidth>0;
/* gambar satu bingkai Gading; x,y titik kaki, u satu satuan dalam piksel */
const bingkai=(c,n,x,y,u,balik)=>{if(!siap(GL))return;const GW=GL.naturalWidth/8,GH=GL.naturalHeight/4,w=2.7*u,h=w*GH/GW;c.save();c.translate(x,y);if(balik)c.scale(-1,1);c.drawImage(GL,n%8*GW,(n/8|0)*GH,GW,GH,-w/2,-h*.941,w,h);c.restore()};
const bayang=(c,x,y,u,k)=>{const r=u*.7*k,g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(4,39,79,${.34*k})`);g.addColorStop(1,"rgba(4,39,79,0)");c.save();c.translate(x,y);c.scale(1,.32);c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore()};
const gerak=()=>{if(window.GERAK!=null)return window.GERAK;try{const v=JSON.parse(localStorage.getItem("cekpns:gerak"));if(v!=null)return v}catch{}return!matchMedia("(prefers-reduced-motion:reduce)").matches};
/* kertas warna-warni */
const pesta=()=>{let P=[];const W=["#d6145a","#2596e0","#fff","#07407c","#f7a8c4"];return{mulai(x,y,u,n=70){P=[...Array(n)].map((_,i)=>{const a=Math.random()*6.28,v=u*(1+Math.random()*2.6);return{x,y,vx:Math.cos(a)*v,vy:-u*(3+Math.random()*3.6),r:Math.random()*6,s:3+Math.random()*7,w:W[i%5],t:0}})},gambar(c,dt,u){for(const p of P){p.t+=dt;p.vy+=u*7.5*dt;p.vx*=1-dt;if(p.vy>u*1.9)p.vy=u*1.9;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.s*dt;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.scale(1,Math.cos(p.r*1.7));c.globalAlpha=Math.max(0,Math.min(1,3-p.t));c.fillStyle=p.w;c.fillRect(-u*.06,-u*.09,u*.12,u*.18);c.restore()}P=P.filter(p=>p.t<3)}}};
window.GS={bingkai,bayang,gerak,pesta,siap:()=>siap(GL),gambar:GL};

const mulai=()=>{const E=document.querySelector("#pg-1");if(!E)return;const cv=document.createElement("canvas");cv.setAttribute("aria-hidden","true");E.append(cv);const c=cv.getContext("2d"),kertas=pesta(),BD=muat("bendera"),NY={};let W=0,H=0,D=DT.pc,ny,i=0,ke=0,u=0,fase="tunggu",t=.12,wk=0,nyala=[1,0,0,0,0,1],tampak=true,lama=0;
 const S=document.querySelector("#n1-s"),skor=()=>{if(S)S.textContent=380+i*10};
 const ukur=()=>{W=E.clientWidth;H=E.clientHeight;if(!W)return;const d=Math.min(devicePixelRatio||1,2),n=innerWidth>900?"pc":"hp";cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);if(D!==DT[n]||!ny){D=DT[n];ny=NY[n]??=muat(`tangga-${n}-nyala`,"high");i=ke=D.mulai;u=0;nyala=[0,1,2,3,4,5].map(q=>q<=i||q===5?1:0);skor()}gambar(0)};
 const jalur=q=>{c.beginPath();D.p[q].forEach(([x,y],n)=>c[n?"lineTo":"moveTo"]((x-(n<4?q?.007:.03:0))*W,y*H));c.closePath()};
 function gambar(dt){c.clearRect(0,0,W,H);
  if(siap(ny))for(let q=0;q<5;q++)if(nyala[q]>.01){c.save();jalur(q);c.clip();c.globalAlpha=nyala[q];c.drawImage(ny,0,0,W,H);c.restore()}
  if(siap(BD))c.drawImage(BD,(wk*7|0)%8*194+1.5,0,191,125,D.b[0]*W,D.b[1]*H,D.b[2]*W,D.b[3]*H);
  const a=D.k[i],b=D.k[ke],s=ke>i?Math.min(1,u*1.3):Math.max(0,u*1.3-.3),un=(a[2]+(b[2]-a[2])*u)*W/.978,x=(a[0]+(b[0]-a[0])*u)*W,y0=(a[1]+(b[1]-a[1])*s)*H;let n=30,hop=0;
  if(ke!==i){n=Math.min(9,u*10|0);hop=Math.sin(u*Math.PI)*.62}else if(fase==="sorak"){n=10+(wk*16.5|0)%10;hop=Math.abs(Math.sin(wk*5.2))*.26}else if(fase==="lambai")n=20+(wk*14.3|0)%10;
  bayang(c,x,y0,un,1-hop*.8);bingkai(c,n,x,y0-hop*un,un,ke<i);kertas.gambar(c,dt,un)}
 function maju(dt){wk+=dt;for(let q=0;q<5;q++){const g=q<=i?1:0;nyala[q]+=(g-nyala[q])*Math.min(1,dt*9)}
  if(ke!==i){u+=dt/(ke>i?.34:.2);if(u>=1){const naik=ke>i;i=ke;u=0;skor();if(naik&&i===5){fase="sorak";t=2.4;kertas.mulai(D.k[5][0]*W,D.k[5][1]*H-2.3*D.k[5][2]*W,D.k[5][2]*W)}else{fase=naik?"naik":"turun";t=naik?.07:0;if(!naik&&i===D.mulai){fase="naik";t=.35}}}return}
  t-=dt;if(t>0)return;if(fase==="sorak"){fase="lambai";t=1.4}else if(fase==="lambai"){fase="turun";ke=i-1}else if(fase==="turun")ke=i-1;else{fase="naik";ke=i+1}}
 let diam=0;const putar=n=>{const dt=Math.min(.05,(n-lama)/1e3);lama=n;if(tampak&&!document.hidden&&W&&siap(GL)){if(gerak()){maju(dt);gambar(dt);diam=0}else if(diam++<20)gambar(0)}requestAnimationFrame(putar)};
 new ResizeObserver(ukur).observe(E);new IntersectionObserver(e=>{tampak=e.at(-1).isIntersecting}).observe(E);ukur();requestAnimationFrame(n=>{lama=n;putar(n)})};
document.querySelector("#pg-1")?mulai():document.addEventListener("DOMContentLoaded",mulai);
})();
