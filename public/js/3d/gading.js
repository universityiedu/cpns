/* ============================================================
   GADING 3D. Satu renderer menggambar ke semua kotak [data-pg] yang terlihat.
   Jenis: tangga (skor menuju target), solo (satu pose)
   ============================================================ */
import * as T from './three.module.min.js';
import {RoomEnvironment} from './RoomEnvironment.js';
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js';

const R=new T.WebGLRenderer({alpha:true,antialias:true});
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.autoClear=true;
const env=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
const M=(c,r=.42,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
const C={blue:M('#1585d6'),deep:M('#0a4f94'),mag:M('#e0165a',.35),grey:M('#aab4c0',.6),greyD:M('#8b97a6',.6),pink:M('#f0a3b8',.6),white:M('#ffffff',.4),ivory:M('#fff6e6',.3),black:M('#15181f',.55),eye:M('#0c0f16',.08),silver:M('#d3d9e0',.25,{metalness:.35}),pale:M('#cfe8fb',.45),sky:M('#4aa9e8',.45),mulut:M('#8f1236',.5),kilau:M('#ffffff',.2,{emissive:'#ffffff',emissiveIntensity:.8})};
const bola=new T.SphereGeometry(1,32,24);
const mesh=(g,m,p=[0,0,0],r=[0,0,0],s=[1,1,1])=>{const x=new T.Mesh(g,m);x.position.set(...p);x.rotation.set(...r);x.scale.set(...s);x.castShadow=x.receiveShadow=true;return x};
const sph=(m,p,s,r)=>mesh(bola,m,p,r,s),cyl=(m,p,a,b,h,r,n=28)=>mesh(new T.CylinderGeometry(a,b,h,n),m,p,r),box=(m,p,w,h,d,rad,r)=>mesh(new RoundedBoxGeometry(w,h,d,3,rad),m,p,r),grp=(...a)=>{const g=new T.Group();g.add(...a);return g};
const extr=(m,sh,d,b=.08)=>{const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:24});g.translate(0,0,-d/2);return mesh(g,m)};
/* pipa yang mengecil, ujungnya membulat */
function pipa(pts,r0,r1,n=30,k=14){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),g=new T.TubeGeometry(c,n,1,k),P=g.attributes.position;
 for(let i=0;i<=n;i++){const u=i/n,q=c.getPointAt(u),z=u>.9?Math.sqrt(Math.max(0,1-((u-.9)/.1)**2)):1,r=(r0+(r1-r0)*u)*z;for(let j=0;j<=k;j++){const x=i*(k+1)+j;P.setXYZ(x,q.x+(P.getX(x)-q.x)*r,q.y+(P.getY(x)-q.y)*r,q.z+(P.getZ(x)-q.z)*r)}}
 g.computeVertexNormals();const N=g.attributes.normal;for(let i=0;i<=n;i++){const a=i*(k+1),b=a+k,v=new T.Vector3(N.getX(a)+N.getX(b),N.getY(a)+N.getY(b),N.getZ(a)+N.getZ(b)).normalize();N.setXYZ(a,v.x,v.y,v.z);N.setXYZ(b,v.x,v.y,v.z)}return g}
const tube=(m,pts,r0,r1=r0)=>grp(mesh(pipa(pts,r0,r1),m),sph(m,pts[0],[r0,r0,r0]));

/* ---------- maskot bersendi ---------- */
function buatGading(){const g=new T.Group(),b=new T.Group(),o={akar:g,badan:b,kaki:[],lengan:[],siku:[],kuping:[],mata:[],alis:[]};g.add(b);
 for(const s of[-1,1]){const k=new T.Group();k.position.set(s*.42,-1.42,0);k.add(cyl(C.deep,[0,-.3,0],.36,.4,.72),sph(C.grey,[s*.01,-.66,.08],[.43,.24,.5]));for(const t of[-1,0,1])k.add(sph(C.ivory,[s*.01+t*.2,-.71,.5-Math.abs(t)*.07],[.08,.08,.05]));g.add(k);o.kaki.push(k)}
 b.add(sph(C.blue,[0,-1.05,0],[.88,.95,.76]),mesh(new T.TorusGeometry(.83,.05,10,48),C.deep,[0,-1.45,0],[Math.PI/2,0,0],[.96,.83,1]));
 for(const s of[-1,1])b.add(box(C.white,[s*.2,-.42,.66],.34,.2,.07,.03,[-.5,s*.2,s*-.55]),tube(C.mag,[[s*.38,-.4,.55],[s*.3,-.7,.73],[0,-1.02,.83]],.045));
 b.add(box(C.white,[0,-1.24,.83],.42,.5,.05,.02,[-.05,0,0]),box(C.mag,[0,-1.08,.863],.42,.12,.02,.008,[-.05,0,0]),sph(C.grey,[-.08,-1.24,.865],[.075,.075,.02]),box(C.deep,[.09,-1.25,.866],.12,.05,.015,.005));
 const h=o.kepala=new T.Group();h.position.y=.52;b.add(h);h.add(sph(C.grey,[0,0,0],[1.08,1,.95]));
 for(const s of[-1,1]){const e=grp(sph(C.grey,[s*.55,0,0],[.78,.86,.15]),sph(C.pink,[s*.57,-.02,.1],[.58,.65,.09]));e.position.set(s*.8,.05,-.12);h.add(e);o.kuping.push(e);
  const m=grp(sph(C.eye,[0,0,0],[.155,.2,.1]),sph(C.kilau,[.05,.09,.095],[.05,.06,.025]));m.position.set(s*.42,.1,.83);m.rotation.y=s*.2;h.add(m);o.mata.push(m);
  h.add(sph(C.pink,[s*.67,-.2,.72],[.15,.095,.05],[0,s*.65,0]));
  const a=tube(C.greyD,[[-.14,-.02,.0],[0,.035,.03],[.14,-.02,-.02]],.034);a.position.set(s*.43,.45,.9);a.rotation.set(-.42,s*.42,0);a.scale.x=s;h.add(a);o.alis.push(a);
  h.add(tube(C.ivory,[[s*.36,-.42,.78],[s*.42,-.6,.95],[s*.42,-.64,1.13]],.085,.04))}
 const A=pipa([[0,-.12,.78],[0,-.35,1.12],[0,-.68,1.25],[.08,-.92,1.32],[.3,-.93,1.44]],.29,.15,36,16),B=pipa([[0,-.12,.78],[.02,-.38,1.12],[.22,-.5,1.38],[.52,-.3,1.5],[.66,.05,1.42]],.27,.14,36,16);
 A.morphAttributes.position=[B.attributes.position];A.morphAttributes.normal=[B.attributes.normal];o.belalai=mesh(A,C.grey);h.add(o.belalai);
 o.mulut=sph(C.mulut,[0,-.58,.72],[.24,.13,.1],[.35,0,0]);h.add(o.mulut);
 const p=grp(cyl(C.black,[0,.25,0],.6,.68,.5,undefined,48),mesh(new T.TorusGeometry(.56,.045,10,48),C.black,[0,.5,0],[Math.PI/2,0,0]),cyl(C.black,[0,.5,0],.575,.575,.09,undefined,48),cyl(C.mag,[0,.05,0],.681,.692,.07,undefined,48));p.position.set(0,.78,-.08);p.rotation.x=-.12;h.add(p);o.peci=p;
 for(const s of[-1,1]){const l=new T.Group(),e=new T.Group();l.position.set(s*.7,-.66,.1);l.add(mesh(new T.CapsuleGeometry(.255,.42,6,18),C.blue,[0,-.24,0]));e.position.set(0,-.5,0);e.add(mesh(new T.CapsuleGeometry(.195,.36,6,18),C.grey,[0,-.2,0]),sph(C.grey,[0,-.46,0],[.24,.24,.24]));l.add(e);b.add(l);o.lengan.push(l);o.siku.push(e)}
 /* benda di tangan */
 o.jam=grp(cyl(C.mag,[0,0,0],.5,.5,.2,[Math.PI/2,0,0],40),cyl(C.white,[0,0,.1],.4,.4,.05,[Math.PI/2,0,0],40),cyl(C.silver,[0,.58,0],.09,.09,.2));o.jarum=grp(box(C.deep,[0,.14,.15],.06,.3,.03,.012));o.jam.add(o.jarum);o.jam.position.set(1.42,-.62,1.05);b.add(o.jam);
 o.buku=grp(box(C.mag,[-.42,0,0],.86,1.1,.08,.03,[0,.28,0]),box(C.mag,[.42,0,0],.86,1.1,.08,.03,[0,-.28,0]),box(C.white,[-.4,0,-.07],.76,1,.07,.02,[0,.28,0]),box(C.white,[.4,0,-.07],.76,1,.07,.02,[0,-.28,0]));o.buku.position.set(0,-1.12,1.28);o.buku.rotation.x=-.35;b.add(o.buku);
 return o}
const G=buatGading();
/* sendi: lengan kiri/kanan [angkat, ayun, siku ke depan, siku ke samping], kepala [toleh, angguk, miring], belalai 0..1, alis, kuping, lompat, gepeng */
const NOL=()=>({la:.5,ls:0,le:.5,lz:0,ra:.5,rs:0,re:.5,rz:0,hy:0,hx:0,hz:0,b:0,al:0,ku:0,ky:0,ty:0,sq:0,kl:0,kr:0,mu:1,by:0,bz:0});
function pose(n,t,o={}){const j=NOL(),s=Math.sin;j.ku=s(t*1.7)*.06;j.b=.06+.06*s(t*1.1);j.sq=s(t*2.2)*.012;j.hz=s(t*.8)*.03;
 if(n==='lambai'){j.ra=2.45;j.rz=s(t*9)*.45;j.re=.1;j.b=.75+.15*s(t*3);j.hz=.08+s(t*2)*.04;j.ku=s(t*5)*.12}
 else if(n==='sorak'){const u=Math.abs(s(t*5.2));j.ty=u*.55;j.la=j.ra=2.55+s(t*10)*.18;j.le=j.re=.1;j.b=1;j.ku=s(t*10.4)*.3;j.sq=u<.18?-.1:.05;j.al=.09;j.mu=1.5;j.kl=u*.3;j.kr=-u*.3}
 else if(n==='jalan'){const f=o.fase||0;j.kl=s(f)*.62;j.kr=-s(f)*.62;j.ls=-s(f)*.7;j.rs=s(f)*.7;j.la=j.ra=.34;j.le=j.re=.7;j.ty=Math.abs(Math.cos(f))*.1;j.bz=s(f)*.05;j.hz=-s(f)*.05;j.ku=s(f*2)*.12;j.b=.3+.2*s(f)}
 else if(n==='lompat'){const u=o.u||0,k=s(u*Math.PI);j.la=j.ra=.6+1.7*k;j.le=j.re=.3;j.kl=.6*k;j.kr=-.35*k;j.ku=.35*k;j.b=.5*k;j.sq=u<.12||u>.88?-.12:.1*k}
 else if(n==='sedih'){j.hx=.24+s(t*1.2)*.03;j.hy=s(t*1.1)*.16;j.al=-.1;j.la=j.ra=.32;j.le=j.re=.15;j.ku=-.12;j.b=0;j.mu=.55;j.sq=-.02+s(t*1.6)*.01}
 else if(n==='baca'){j.la=j.ra=.12;j.ls=j.rs=-.75;j.le=j.re=1.05;j.lz=.5;j.rz=.5;j.hx=.16+s(t*.9)*.03;j.hy=s(t*.7)*.16;j.b=.02}
 else if(n==='waktu'){j.ra=.95;j.rs=-.55;j.re=1.15;j.hy=.3+s(t*.8)*.08;j.b=.5+.2*s(t*2);j.hz=s(t*2.4)*.05;j.ku=s(t*4.8)*.08}
 else if(n==='tunjuk'){j.ra=2.0;j.re=.1;j.rz=s(t*3)*.08;j.hy=.45;j.hx=-.14;j.b=.55+.12*s(t*2.2)}
 return j}
function terapkan(J){const g=G;g.kaki[0].rotation.x=J.kl;g.kaki[1].rotation.x=J.kr;g.badan.position.y=J.by;g.badan.rotation.z=J.bz;g.badan.scale.set(1-J.sq*.5,1+J.sq,1-J.sq*.5);
 g.lengan[0].rotation.set(J.ls,0,-J.la);g.lengan[1].rotation.set(J.rs,0,J.ra);g.siku[0].rotation.set(-J.le,0,J.lz);g.siku[1].rotation.set(-J.re,0,-J.rz);
 g.kepala.rotation.set(J.hx,J.hy,J.hz);g.belalai.morphTargetInfluences[0]=J.b;g.belalai.rotation.z=J.hz*.6;
 g.kuping[0].rotation.set(0,.35+J.ku*1.6,-.05-J.ku);g.kuping[1].rotation.set(0,-.35-J.ku*1.6,.05+J.ku);g.mulut.scale.y=.13*J.mu;g.alis[0].position.y=g.alis[1].position.y=.45+J.al;const z=J.al<0?.12-J.al*3.2:.12;g.alis[0].rotation.z=z;g.alis[1].rotation.z=-z}

/* ---------- alat adegan ---------- */
function adegan(){const S=new T.Scene();S.environment=env;S.environmentIntensity=.55;const k=new T.DirectionalLight('#fff',2.3);k.castShadow=true;k.shadow.mapSize.set(1024,1024);k.shadow.radius=5;k.shadow.bias=-.0008;k.shadow.normalBias=.03;S.add(k,k.target);const r=new T.DirectionalLight('#9fd3ff',1.5);r.position.set(-5,3,-3);S.add(r);S.userData.k=k;return S}
function sinar(S,x,y,z,r){const k=S.userData.k;k.position.set(x+3.5,y+7,z+6);k.target.position.set(x,y,z);const c=k.shadow.camera;if(c.right!==r){c.left=-r;c.right=r;c.top=r;c.bottom=-r;c.far=30;c.updateProjectionMatrix()}}
const huruf=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return{t,tulis(s,warna,dasar,uk){const x=c.getContext('2d');x.clearRect(0,0,w,h);if(dasar){x.fillStyle=dasar;x.fillRect(0,0,w,h)}x.fillStyle=warna;x.font=`800 ${uk}px "Plus Jakarta Sans",system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2,h/2+uk*.05);t.needsUpdate=true}}};
const halus=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
/* kertas warna-warni */
function pesta(S){const n=110,I=new T.InstancedMesh(new T.PlaneGeometry(.13,.2),new T.MeshBasicMaterial({side:T.DoubleSide}),n),P=[],W=['#e0165a','#4aa9e8','#ffffff','#1585d6','#f7a8c4'].map(c=>new T.Color(c)),m=new T.Object3D();I.frustumCulled=false;I.visible=false;for(let i=0;i<n;i++){P.push({});I.setColorAt(i,W[i%5])}S.add(I);let w=9;
 return{mulai(x,y,z){w=0;I.visible=true;for(const p of P){const a=Math.random()*6.28,v=1.4+Math.random()*2.6;Object.assign(p,{x,y,z,vx:Math.cos(a)*v,vy:4+Math.random()*4.2,vz:Math.sin(a)*v*.7,r:Math.random()*6,s:4+Math.random()*7})}},maju(dt){if(w>4){I.visible=false;return}w+=dt;P.forEach((p,i)=>{p.vy-=7.5*dt;p.vx*=1-.9*dt;p.vz*=1-.9*dt;p.vy=Math.max(p.vy,-2.2);p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;m.position.set(p.x+Math.sin(w*3+i)*.08,p.y,p.z);m.rotation.set(p.r+w*p.s,p.r+w*p.s*.6,p.r);m.scale.setScalar(w>3?Math.max(0,4-w):1);m.updateMatrix();I.setMatrixAt(i,m.matrix)});I.instanceMatrix.needsUpdate=true}}}
/* model kecil */
const gedung=()=>{const g=grp(box(C.silver,[0,-1.15,0],2.7,.22,1.5,.06),box(C.white,[0,-.95,0],2.4,.2,1.3,.05),box(C.blue,[0,-.1,-.15],2.1,1.5,.9,.05),box(C.white,[0,.75,0],2.4,.2,1.25,.05));for(const x of[-.85,-.3,.3,.85])g.add(cyl(C.white,[x,-.08,.42],.13,.15,1.5));const t=new T.Shape();t.moveTo(-1.2,0);t.lineTo(1.2,0);t.lineTo(0,.65);const r=extr(C.deep,t,1,.06);r.position.set(0,.9,0);g.add(r,cyl(C.silver,[0,1.85,0],.035,.035,.75),box(C.mag,[.26,2.1,0],.5,.15,.04,.015),box(C.white,[.26,1.95,0],.5,.15,.04,.015));return g};
const awan=()=>grp(sph(C.white,[0,0,0],[.8,.5,.4]),sph(C.white,[.7,-.08,0],[.55,.36,.32]),sph(C.white,[-.7,-.1,0],[.5,.33,.3]));
const kam=new T.PerspectiveCamera(28,1,.1,140),TG=Math.tan(14*Math.PI/180);

/* ---------- adegan 1: tangga skor (halaman detail formasi) ---------- */
const LB=1.25,TG_=.5,NT=9,SK=.5,KAKI=2.32*SK;let tangga;
function buatTangga(){const S=adegan(),L=[];for(let i=0;i<NT;i++){const h=i*TG_+.7,w=i===8?3.3:LB-.03,m=box(C.white.clone(),[i*LB+(i===8?1.03:0),i*TG_-h/2,0],w,h,2.2,.07);S.add(m);const t=huruf(256,96),p=new T.Mesh(new T.PlaneGeometry(.92,.345),new T.MeshBasicMaterial({map:t.t,transparent:true}));p.position.set(i*LB,i*TG_-.3,1.112);S.add(p);L.push({m,t,p})}
 const b=gedung();b.scale.setScalar(.8);b.position.set(8*LB+1.42,8*TG_+1.0,-.1);S.add(b);
 const tn=cyl(C.silver,[7*LB-.1,7*TG_+1.45,-.75],.045,.045,2.9),bh=huruf(384,240),bg=new T.PlaneGeometry(1.5,.94,16,6),bd=new T.Mesh(bg,new T.MeshStandardMaterial({map:bh.t,side:T.DoubleSide,roughness:.6}));bd.position.set(7*LB-.1+.76,7*TG_+2.42,-.75);bd.castShadow=true;S.add(tn,sph(C.white,[7*LB-.1,7*TG_+2.95,-.75],[.09,.09,.09]),bd);
 const aw=[[1,5.2,-3],[5,6.6,-4],[10,8.2,-4]].map(([x,y,z])=>{const a=awan();a.position.set(x,y,z);a.traverse(o=>o.castShadow=false);S.add(a);return a});
 return tangga={S,L,bg,bh,aw,pesta:pesta(S),kunci:''}}
const WB=new T.Color('#e0165a'),WS=new T.Color('#4aa9e8'),WP=new T.Color('#ffffff');
class Tangga{constructor(o){this.i=0;this.u=0;this.J=NOL();this.c=null;this.sampai=-9;this.ry=0;this.ubah(o)}
 ubah(o){Object.assign(this,o);const g=this.target,l=this.langkah=this.tetap||Math.max(5,Math.ceil(Math.max(0,g-this.skor)/6/5)*5);this.dasar=g-7*l;this.ke=Math.min(7,Math.max(0,Math.floor((this.skor-this.dasar)/l+1e-6)));if(this.gLama!==g||this.lLama!==l){this.gLama=g;this.lLama=l;if(this.lompatAwal!==undefined){this.i=this.lompatAwal;this.lompatAwal=undefined}}}
 maju(t,dt,w,h,diam){const A=tangga||buatTangga(),k=this.target+'|'+this.langkah+(this.polos?'p':'');if(A.kunci!==k){A.kunci=k;A.L.forEach((s,i)=>{s.p.visible=i<8;s.t.tulis(this.polos?'':String(this.dasar+i*this.langkah),i===7?'#ffffff':'#07407c','',62)});A.bh.tulis(this.polos?'':String(this.target),'#ffffff','#e0165a',110)}
  if(diam)this.i=this.ke,this.u=0;let P='diam',arah=0;
  if(this.i!==this.ke){arah=Math.sign(this.ke-this.i);this.u+=dt/.36;if(this.u>=1){this.u=0;this.i+=arah;if(this.i===7&&this.ke===7){this.sampai=t;A.pesta.mulai(7*LB,7*TG_+2.4,.3)}}}
  const n=this.i!==this.ke?this.i+arah:this.i,u=this.u,x=(this.i+(n-this.i)*u)*LB-.08,y0=(this.i+(n-this.i)*(arah>0?Math.min(1,u*1.35):Math.max(0,u*1.35-.35)))*TG_,y=y0+(arah?Math.sin(u*Math.PI)*.62:0);
  if(!this.tetap)GD.akhir=this.i;const jauh=7-this.ke;if(arah)P='lompat';else if(this.i===7)P=t-this.sampai<3.2&&!diam?'sorak':'lambai';else if(jauh>=5)P='sedih';else P=(t%7)<3.6?'tunjuk':'diam';
  const j=pose(P,t,{u});if(P==='diam'||P==='sedih'||P==='lambai'){j.hy+=tikus.x*.35;j.hx-=tikus.y*.18}
  gabung(this.J,j,P==='lompat'||P==='sorak'?18:9,dt,diam);this.ry=halus(this.ry,arah?arah*.95:P==='tunjuk'?.35:-.12,9,dt);
  terapkan(this.J);kedip(t);G.jam.visible=G.buku.visible=false;G.akar.scale.setScalar(SK);G.akar.position.set(x,y+KAKI+this.J.ty*SK,.15);G.akar.rotation.set(0,this.ry,0);A.S.add(G.akar);
  A.L.forEach((s,i)=>{const w=i===7?WB:i<=this.i?WS:WP;s.m.material.color.lerp(w,diam?1:Math.min(1,dt*7))});
  const Q=A.bg.attributes.position;for(let i=0;i<Q.count;i++){const a=(Q.getX(i)+.75)/1.5;Q.setZ(i,Math.sin(a*5-t*5)*.13*a)}Q.needsUpdate=true;A.bg.computeVertexNormals();A.aw.forEach((a,i)=>a.position.x+=Math.sin(t*.3+i*2)*.0015);A.pesta.maju(dt);
  const as=w/h,fx=7*LB+.6,fy=7*TG_+2.9,ax=Math.min(x,fx)-1.25,bx=Math.max(x,fx)+(as>1.2?2.9:1.9),ay=Math.min(y,7*TG_)-.75,by=Math.max(y+2.4,fy)+.25,lebar=(bx-ax)/(this.geser?.62:1),d=Math.max((by-ay)/(2*TG),lebar/(2*TG*as))*1.04,cc={x:(ax+bx)/2,y:(ay+by)/2,d:Math.max(d,11)};
  if(!this.c||diam)this.c=cc;else for(const q in cc)this.c[q]=halus(this.c[q],cc[q],2.4,dt);const c=this.c;
  kam.aspect=as;kam.position.set(c.x-c.d*.2,c.y+c.d*.2,c.d*.96);kam.lookAt(c.x,c.y,0);if(this.geser)kam.setViewOffset(w,h,-w*.17,0,w,h);else kam.clearViewOffset();kam.updateProjectionMatrix();sinar(A.S,c.x,c.y,0,8);return A.S}}

/* ---------- adegan 2: satu pose ---------- */
let solo;
class Solo{constructor(o){this.J=NOL();this.lahir=null;Object.assign(this,o)}ubah(o){Object.assign(this,o);this.lahir=null}
 maju(t,dt,w,h,diam){if(!solo){const S=adegan(),l=new T.Mesh(new T.CircleGeometry(3,40),new T.ShadowMaterial({opacity:.22}));l.rotation.x=-Math.PI/2;l.position.y=-2.33;l.receiveShadow=true;S.add(l);solo={S,pesta:pesta(S)}}
  if(this.lahir===null){this.lahir=t;if(this.pose==='sorak'&&!diam)solo.pesta.mulai(0,1.4,.6)}const u=t-this.lahir;let P=this.pose||'lambai';if(P==='sorak'&&u>5)P='lambai';if(P==='lambai'&&this.pose==='lambai'&&(t%8)>4)P='diam';
  const j=pose(P,t);if(P!=='baca'){j.hy+=tikus.x*.4;j.hx-=tikus.y*.2}gabung(this.J,j,P==='sorak'?16:8,dt,diam);terapkan(this.J);kedip(t);G.jam.visible=P==='waktu';G.jarum.rotation.z=-t*2.4;G.jam.rotation.set(-.05,-.15,-.1+Math.sin(t*3)*.05);G.buku.visible=P==='baca';
  G.akar.scale.setScalar(1);G.akar.position.set(0,this.J.ty+(diam?0:Math.max(0,1-u*2.2)**2*3),0);G.akar.rotation.set(0,-.16+Math.sin(t*.6)*.06,0);solo.S.add(G.akar);solo.pesta.maju(dt);
  const as=w/h,d=Math.max(5.6/(2*TG),4.9/(2*TG*as));kam.clearViewOffset();kam.aspect=as;kam.position.set(0,.05+d*.07,d);kam.lookAt(0,.05,0);kam.updateProjectionMatrix();sinar(solo.S,0,-.5,0,4);return solo.S}}

function gabung(J,j,k,dt,diam){for(const q in j)J[q]=diam?j[q]:halus(J[q],j[q],k,dt)}
function kedip(t){const u=t%3.7,s=u<.14?Math.abs(u-.07)/.07:1;for(const m of G.mata)m.scale.y=Math.max(.08,s)}
const tikus={x:0,y:0};addEventListener('pointermove',e=>{tikus.x=e.clientX/innerWidth*2-1;tikus.y=1-e.clientY/innerHeight*2},{passive:true});

/* ---------- panggung ---------- */
const KELAS={tangga:Tangga,solo:Solo},slot=new Map;let dpr=Math.min(devicePixelRatio||1,innerWidth<800?1.75:2),RW=0,RH=0,berat=0;
const io=new IntersectionObserver(E=>{for(const e of E){const s=slot.get(e.target);if(s){s.lihat=e.isIntersecting;s.kotor=true}}},{rootMargin:'60px'});
const ro=new ResizeObserver(E=>{for(const e of E){const s=slot.get(e.target);if(s)ukur(s)}});
function ukur(s){const w=s.el.clientWidth,h=s.el.clientHeight;if(!w||!h)return;s.w=w;s.h=h;s.cv.width=Math.round(w*dpr);s.cv.height=Math.round(h*dpr);s.kotor=true;const a=Math.max(RW,s.cv.width),b=Math.max(RH,s.cv.height);if(a!==RW||b!==RH){RW=a;RH=b;R.setPixelRatio(1);R.setSize(RW,RH,false)}}
function pasang(el,jenis,opsi){let s=slot.get(el);if(s){s.a.ubah(opsi);s.kotor=true;return s.a}const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');el.append(cv);s={el,cv,x:cv.getContext('2d'),a:new KELAS[jenis](opsi),lihat:true,w:0,h:0,kotor:true};slot.set(el,s);io.observe(el);ro.observe(el);ukur(s);return s.a}
function gambar(s,t,dt,diam){if(!s.w)return;const S=s.a.maju(t,dt,s.w,s.h,diam),w=s.cv.width,h=s.cv.height;R.setViewport(0,0,w,h);R.render(S,kam);s.x.clearRect(0,0,w,h);s.x.drawImage(R.domElement,0,RH-h,w,h,0,0,w,h);if(!s.siap){s.siap=true;s.el.classList.add('siap')}}
let lama=0,waktu=0,manual=false;
function maju(dt){waktu+=dt;const diam=!window.GERAK;for(const[el,s]of slot){if(!el.isConnected){io.unobserve(el);ro.unobserve(el);slot.delete(el);continue}if(!s.lihat||!el.offsetParent&&getComputedStyle(el).position!=='fixed')continue;if(diam&&!s.kotor)continue;s.kotor=false;gambar(s,waktu,dt,diam)}}
function putar(n){requestAnimationFrame(putar);if(manual||document.hidden){lama=n;return}const d=(n-lama)/1e3;lama=n;if(d<=0)return;maju(Math.min(.05,d));
 /* perangkat lambat: turunkan ketajaman, lalu matikan bayangan */
 if(d<.5&&window.GERAK){berat=berat*.95+d*.05;if(berat>.034&&waktu>3){berat=.02;if(dpr>1){dpr=Math.max(1,dpr-.5);RW=RH=0;for(const s of slot.values())ukur(s)}else if(R.shadowMap.enabled){R.shadowMap.enabled=false;for(const A of[tangga,solo])A?.S.traverse(o=>{if(o.material)o.material.needsUpdate=true})}}}}
R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();manual=true;for(const s of slot.values())s.el.classList.remove('siap')});
document.fonts?.ready.then(()=>{if(tangga)tangga.kunci=''});
requestAnimationFrame(putar);
window.GD={pasang,uji(dt,n=1){manual=true;for(let i=0;i<n;i++)maju(dt)},segar(){for(const s of slot.values())s.kotor=true}};
for(const f of window.GDantre||[])f();window.GDantre=null;
