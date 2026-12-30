(()=>{
const $=s=>document.querySelector(s),D=MMK_SITE,W=D.w,L=D.d,num=n=>Math.round(n).toLocaleString('en-US');
const get=()=>{try{return JSON.parse(localStorage.getItem('mmk-concept2'))}catch(e){return null}},old=get();
let stage=old?.stage??3,off=new Set(old?.off||[]),merge=!!old?.merge,sel=null,names=false,top2=false;
const on=f=>f.s<=stage&&!off.has(f.id);
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,V=$('#v');
let R;try{R=new THREE.WebGLRenderer({antialias:true})}catch(e){V.insertAdjacentHTML('beforeend','<p style="padding:80px 20px">جهازك لا يدعم عرض المجسم. افتح الصفحة من متصفح آخر.</p>')}
const G={},labs=[];let sc,cam,oc,gate,draw=()=>{};
if(R){
R.setPixelRatio(Math.min(2,devicePixelRatio));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputEncoding=THREE.sRGBEncoding;V.prepend(R.domElement);
sc=new THREE.Scene;const lin=c=>new THREE.Color(c).convertSRGBToLinear();sc.fog=new THREE.Fog('#E8D2BC',170,600);
sc.add(new THREE.HemisphereLight('#EFE4E6','#9C8069',.62));const sun=new THREE.DirectionalLight('#FFC084',.92);sun.position.set(-120,58,52);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-85,right:85,top:85,bottom:-85,near:10,far:330});sun.shadow.bias=-.0006;sc.add(sun);
cam=new THREE.PerspectiveCamera(36,1,1,1500);oc=new THREE.OrbitControls(cam,R.domElement);oc.enableDamping=!RM;oc.maxPolarAngle=1.45;oc.minDistance=45;oc.maxDistance=290;oc.enablePan=true;
const root=new THREE.Group;root.position.set(-W/2,0,-L/2);sc.add(root);
const M=(c,o)=>new THREE.MeshLambertMaterial({color:new THREE.Color(c).convertSRGBToLinear(),...o});
const m={sand:M('#D9C6AE'),out:M('#D2BC9F'),nb:M('#D6C1A6'),road:M('#9A8E84'),pave:M('#EFE4D5'),clay:M('#D8C8B4'),clay2:M('#DCCDBA'),lime:M('#F8F1E8'),dark:M('#3A332E'),glass:M('#6B5038',{emissive:lin('#FFB765'),emissiveIntensity:.62}),wood:M('#A06F43'),wat:M('#5C97A6',{emissive:lin('#3F7F90'),emissiveIntensity:.3}),grass:M('#8F9A6B'),lf:M('#55694A'),trunk:M('#7A5F49'),line:M('#EDE3D6'),lf2:M('#74804F'),pink:M('#D98E86'),lamp:new THREE.MeshBasicMaterial({color:'#FFE2AE'}),car:M('#EFE8DE')};
const box=(p,x,z,w,d,h,mt,y=0)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);b.position.set(x+w/2,y+h/2,z+d/2);b.castShadow=h>.3;b.receiveShadow=true;p.add(b);return b};
const disc=(p,x,z,r,mt,y,sx=1)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.12,48),mt);c.position.set(x,y,z);c.scale.x=sx;c.receiveShadow=true;p.add(c);return c};
/* الأرض والشوارع والجوار */
{const g=new THREE.Mesh(new THREE.CircleGeometry(700,64),m.out);g.rotation.x=-Math.PI/2;g.position.y=-.62;g.receiveShadow=true;sc.add(g)}
/* سماء الغروب وسلاسل تلال بعيدة */
{const g=new THREE.SphereGeometry(900,32,24),c=[],A=lin('#F6D2A8'),B=lin('#E3BFA8'),C=lin('#A9A4AE'),q=new THREE.Color,p=g.attributes.position;for(let i=0;i<p.count;i++){const y=Math.max(0,p.getY(i)/900);y<.16?q.copy(A).lerp(B,y/.16):q.copy(B).lerp(C,Math.min(1,(y-.16)/.5));c.push(q.r,q.g,q.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));sc.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false})));
 const ridge=(r,hh,col,s)=>{const v=[],n=220,H=a=>hh*(.42+.28*Math.sin(a*5+s)+.17*Math.sin(a*13+s*2.3)+.09*Math.sin(a*31+s)+.05*Math.sin(a*67));for(let i=0;i<n;i++){const a=i/n*6.28318,b=(i+1)%n/n*6.28318,P=(t,y)=>[Math.cos(t)*r,y,Math.sin(t)*r];v.push(...P(a,-3),...P(b,-3),...P(a,H(a)),...P(b,-3),...P(b,H(b)),...P(a,H(a)))}const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));sc.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:lin(col),side:THREE.DoubleSide,fog:false})))};
 ridge(690,125,'#C9AD9D',1.2);ridge(600,82,'#B99B88',3.1);ridge(520,46,'#C7A98C',5.4)}
box(root,0,0,W,L,.6,m.sand,-.6);
box(root,-420,-D.nw,W+840,D.nw-1.5,.1,m.road,-.5);box(root,-420,L+1.5,W+840,D.sw-1.5,.1,m.road,-.5);
for(let x=-240;x<W+240;x+=9){box(root,x,-D.nw/2-.7,4,.25,.04,m.line,-.4);box(root,x,L+D.sw/2+.6,4,.25,.04,m.line,-.4)}
box(root,-46,0,44,L,.35,m.nb,-.6);box(root,W+2,0,44,L,.35,m.nb,-.6);
const inst=(p,g,mt,list)=>{const i=new THREE.InstancedMesh(g,mt,list.length),o=new THREE.Object3D;list.forEach((l,n)=>{o.position.set(l[0],l[1],l[2]);o.rotation.y=l[3]||0;const s=l[4]||1;o.scale.set(s,s,s);o.updateMatrix();i.setMatrixAt(n,o.matrix)});i.castShadow=true;i.receiveShadow=true;i.frustumCulled=false;p.add(i)};
const fin=new THREE.BoxGeometry(.12,1,.3);
/* كتلة حديثة: جدران بيضاء صماء، زجاج غائر، بلاطة سقف رفيعة بارزة وشرائح خشبية */
const vol=(p,x,z,w,d,h,y=0,fl=0)=>{const T=.4,H=h-T,k=fl?.55:.36,a=fl?x+w*(1-k):x,g=fl?x:x+w*k;
 box(p,x+.5,z+.5,w-1,d-1,H,m.glass,y);box(p,a,z,w*k,d,H,m.lime,y);box(p,fl?x:x+w-.35,z,.35,d,H,m.lime,y);
 const l=[],n=Math.floor(w*(1-k)*.45/.55);for(let q=0;q<n;q++)[z+.2,z+d-.2].forEach(r=>l.push([g+.8+q*.55,y+H/2,r]));
 if(n){const im=new THREE.InstancedMesh(fin,m.wood,l.length),o=new THREE.Object3D;l.forEach((v,q)=>{o.position.set(...v);o.scale.set(1,H,1);o.updateMatrix();im.setMatrixAt(q,o.matrix)});im.castShadow=true;im.frustumCulled=false;p.add(im)}
 box(p,x-.7,z-.7,w+1.4,d+1.4,T,m.lime,y+H)};
/* كل المباني دوران: أرضي كامل، وعلوي 70% مع تراس. gfa في site.js محسوبة على هذا الأساس */
const two=(p,w,d,q,r)=>{vol(p,0,0,w,d,q);vol(p,r?0:w*.3,0,w*.7,d,q,q,1-r);box(p,r?w*.74:.4,.6,w*.22,d-1.2,.08,m.wood,q)};
const bld=(p,[x,z,w,d,h],f,n)=>{const q=h/2;box(p,x-1,z-1,w+2,d+2,.16,m.pave);
 if(f.zone=='s'){box(p,x,z,w,d,h-.3,m.clay);[q,h-.3].forEach(y=>box(p,x-.3,z-.3,w+.6,d+.6,.3,m.lime,y));box(p,x+w/2-1.4,z-.06,2.8,d+.12,2.5,m.wood);box(p,x+1,z-.05,w-2,d+.1,.8,m.glass,q+1.4);return}
 const g=new THREE.Group;p.add(g);
 if(f.id=='recep'){g.position.set(x,0,z);const T=.4;/* مدخل شمالي، وزجاج بطول المبنى على الحديقة جنوبًا */
  box(g,.5,.5,w-1,d-1,q-T,m.glass);box(g,0,0,.5,d,q-T,m.lime);box(g,w-.5,0,.5,d,q-T,m.lime);box(g,0,0,15,.6,q-T,m.lime);box(g,w-15,0,15,.6,q-T,m.lime);box(g,-.8,-.8,w+1.6,d+2.6,T,m.lime,q-T);
  box(g,6.4,.9,27.2,d-1.8,q-T,m.glass,q);box(g,6,.6,.5,d-1.2,q-T,m.lime,q);box(g,33.5,.6,.5,d-1.2,q-T,m.lime,q);box(g,5.2,-.4,29.6,d+1.4,T,m.lime,h-T);
  box(g,.6,1,4.6,d-1,.1,m.wood,q);box(g,34.8,1,4.6,d-1,.1,m.wood,q);
  box(g,16,-3.4,8,3.6,.3,m.lime,3.3);box(g,16,-3.4,.3,3.6,3.3,m.wood);box(g,23.7,-3.4,.3,3.6,3.3,m.wood);
  const l=[];for(let a=7;a<33;a+=.7)l.push([a,q+1.6,.75]);const im=new THREE.InstancedMesh(fin,m.wood,l.length),o=new THREE.Object3D;l.forEach((v,j)=>{o.position.set(...v);o.scale.set(1,3.2,1);o.updateMatrix();im.setMatrixAt(j,o.matrix)});im.frustumCulled=false;g.add(im);for(let a=5;a<w-1;a+=5)box(g,a,d+1.2,.25,.25,q-T,m.lime);return}
 if(f.id=='villa'){g.position.set(x,0,z);two(g,w,d,q,n%2)}else{g.position.set(x,0,z+d);g.rotation.y=Math.PI/2;two(g,d,w,q,n%2)}};
const fr=new THREE.BufferGeometry;{const v=[],a=9;for(let i=0;i<a;i++){const q=i/a*Math.PI*2,c=Math.cos(q),s=Math.sin(q),n=[-s*.38,c*.38];const P=[[0,0,0],[c*1.5+n[0],.45,s*1.5+n[1]],[c*1.5-n[0],.45,s*1.5-n[1]],[c*2.7,-.7,s*2.7]];[[0,1,2],[1,3,2],[2,1,0],[2,3,1]].forEach(f=>f.forEach(k=>v.push(...P[k])))}fr.setAttribute('position',new THREE.Float32BufferAttribute(v,3));fr.computeVertexNormals()}
const trk=new THREE.CylinderGeometry(.17,.27,5,6);trk.translate(0,2.5,0);const crown=fr.clone();crown.translate(0,5,0);
const palms=(p,l)=>{const q=l.map((a,i)=>[a[0],0,a[1],i*1.7,.85+((i*37)%10)/28]);inst(p,trk,m.trunk,q);inst(p,crown,m.lf,q)};
const tent=(p,x,z)=>{box(p,x-2.4,z-2.4,4.8,4.8,.14,m.pave);[[-2,-2],[2,-2],[-2,2],[2,2]].forEach(a=>box(p,x+a[0]-.08,z+a[1]-.08,.16,.16,2.6,m.lime));for(let q=0;q<9;q++)box(p,x-2.5,z-2.45+q*.6,5,.22,.16,m.wood,2.6);box(p,x-1.9,z-1.9,3.8,.8,.45,m.lime);box(p,x-1.9,z-1.1,.8,2.8,.45,m.lime)};
D.fac.forEach(f=>{const g=new THREE.Group;g.userData.f=f;g.scale.y=.001;g.visible=false;root.add(g);G[f.id]=g;(f.b||[]).forEach((b,n)=>bld(g,b,f,n))});
const X=41.5;
const flat=(p,pts,mt,y)=>{const s=new THREE.Shape(pts.map(a=>new THREE.Vector2(a[0],-a[1]))),g=new THREE.Mesh(new THREE.ShapeGeometry(s),mt);g.rotation.x=-Math.PI/2;g.position.y=y;g.receiveShadow=true;p.add(g)};
const rr=(x0,z0,x1,z1,q)=>{const o=[];[[x1-q,z0+q,-90],[x1-q,z1-q,0],[x0+q,z1-q,90],[x0+q,z0+q,180]].forEach(c=>{for(let i=0;i<=8;i++){const t=(c[2]+i*11.25)*Math.PI/180;o.push([c[0]+q*Math.cos(t),c[1]+q*Math.sin(t)])}});return o};
const blob=(cx,cz,a,b,s,k=1)=>{const o=[];for(let i=0;i<72;i++){const t=i/72*6.28318,q=k*(1+.13*Math.sin(2*t+s)+.1*Math.sin(3*t+s*2)+.04*Math.sin(5*t));o.push([cx+a*q*Math.cos(t),cz+b*q*Math.sin(t)])}return o};
const ribbon=(p,pts,w,mt,y,loop)=>{const v=[],n=pts.length,E=pts.map((c,i)=>{const a=pts[loop?(i-1+n)%n:Math.max(0,i-1)],b=pts[loop?(i+1)%n:Math.min(n-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l*w/2,nz=dx/l*w/2;return[[c[0]+nx,0,c[1]+nz],[c[0]-nx,0,c[1]-nz]]});for(let i=0;i<(loop?n:n-1);i++){const A=E[i],B=E[(i+1)%n];v.push(...A[0],...B[0],...A[1],...B[0],...B[1],...A[1])}
 const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(v.map((_,i)=>i%3==1?1:0),3));mt=mt.clone();mt.side=THREE.DoubleSide;const h=new THREE.Mesh(g,mt);h.position.y=y;h.receiveShadow=true;p.add(h)};
const curve=l=>new THREE.CatmullRomCurve3(l.map(a=>new THREE.Vector3(a[0],0,a[1]))).getPoints(40).map(a=>[a.x,a.z]);
const car=(g,x,z,mt,side)=>{const w=side?3.9:1.7,d=side?1.7:3.9;box(g,x-w/2,z-d/2,w,d,.8,mt,.2);side?box(g,x-1.1,z-.7,2.1,1.4,.55,m.dark,1):box(g,x-.7,z-1.1,1.4,2.1,.55,m.dark,1)};
{const g=G.road;ribbon(g,rr(5.45,5.45,W-5.45,L-5.45,6),4.5,m.road,.07,1);for(let z=16;z<106;z+=6){box(g,5.37,z,.16,2.4,.03,m.line,.08);box(g,W-5.53,z,.16,2.4,.03,m.line,.08)}for(let x=14;x<72;x+=6){box(g,x,5.37,2.4,.16,.03,m.line,.08);box(g,x,L-5.53,2.4,.16,.03,m.line,.08)}box(g,X-4,-.6,8,4.2,.08,m.road);box(g,57,L-4,6,4.4,.08,m.road);
 car(g,5.4,58,m.car);car(g,W-5.4,40,m.clay2);car(g,W-5.4,96,m.car);car(g,26,L-5.4,m.car,1)}
{const g=G.walk;ribbon(g,rr(1.75,1.75,W-1.75,L-1.75,9.5),2.2,m.pave,.05,1)}
{const g=G.park;[[9.5,34.5],[48.5,73.5]].forEach(q=>{box(g,q[0],7.7,25,5.4,.06,m.road);for(let i=0;i<=10;i++)box(g,q[0]+i*2.5-.07,7.9,.14,5,.04,m.line,.05)});[0,1,3,6,8,9].forEach(i=>car(g,10.75+i*2.5,10.4,i%3?m.car:m.clay2));[1,2,4,5,8].forEach(i=>car(g,49.75+i*2.5,10.4,i%2?m.car:m.clay2));box(g,34.5,7.7,14,8.8,.07,m.pave)}
/* الحديقة المركزية: بحيرتان ومسارات متعرجة وأشجار */
const PX=[22.2,33.8,61.1,79],LK=[[39.5,49,9.6,7.2,.6],[44,70.5,7.2,5,2.4]],PT=[curve([[41.5,33.5],[33,37],[27,42],[26.5,52],[31,60],[41.5,61],[52,60.5],[56,68],[53,76],[45,79]]),curve([[22,60],[31,60.5]]),curve([[61.5,44],[55,48],[53.5,55],[52,60.5]]),curve([[31,60],[30,70],[35,78],[38,79.5]])],KI=[54.5,39.5],ST=[[27,36.8],[57.5,52.5],[27,74],[57,75]];
{const g=G.spine;ribbon(g,rr(20.2,31.8,63.1,81,6),4,m.pave,.09,1);box(g,X-2,81.5,4,4,.08,m.pave);box(g,X-7,27.5,14,3.5,.08,m.pave);const pl=[],gl=[];rr(22.6,34.2,60.7,78.6,4).filter((_,i)=>i%4==0).concat([[32,34.2],[51,34.2],[22.6,46],[22.6,57],[22.6,68],[60.7,46],[60.7,57],[60.7,68],[33,78.6],[50,78.6]]).forEach(a=>{box(g,a[0]-.05,a[1]-.05,.1,.1,2.6,m.dark);const s=new THREE.Mesh(new THREE.SphereGeometry(.24,10,8),m.lamp);s.position.set(a[0],2.75,a[1]);g.add(s)})}
{const g=G.water;LK.forEach(a=>{flat(g,blob(...a,1.09),m.pave,.13);flat(g,blob(...a),m.wat,.17)});box(g,27.5,48.1,23.5,1.9,.18,m.wood,.55);[48.1,49.92].forEach(z=>box(g,27.5,z,23.5,.08,.08,m.lime,1.5));for(let x=27.5;x<51.2;x+=2.35)[48.1,49.92].forEach(z=>box(g,x,z,.08,.08,.9,m.lime,.65))}
{const g=G.palms,l=[],t=[[],[]];flat(g,rr(...PX,4),m.grass,.06);PT.forEach(q=>ribbon(g,q,1.8,m.pave,.1));
 const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(77),pp=PT.flat();
 for(let i=0,c=0;i<1600&&c<120;i++){const x=24+rnd()*35.5,z=35.5+rnd()*42;if(LK.some(a=>((x-a[0])/(a[2]*1.38))**2+((z-a[1])/(a[3]*1.42))**2<1)||pp.some(a=>Math.hypot(a[0]-x,a[1]-z)<2.1)||Math.hypot(x-KI[0],z-KI[1])<5.4||ST.some(a=>Math.hypot(a[0]-x,a[1]-z)<4)||(Math.abs(z-49)<2.4&&x<53&&x>26)||t.flat().some(a=>Math.hypot(a[0]-x,a[2]-z)<2))continue;t[c++%3?0:1].push([x,0,z,rnd()*6,.62+rnd()*.5])}
 const ic=new THREE.BufferGeometry,vv=[];[[0,3.7,0,1.75],[1,3.1,.5,1.2],[-.9,3.2,-.5,1.25]].forEach(b=>{const q=new THREE.IcosahedronGeometry(b[3],1).toNonIndexed().attributes.position;for(let i=0;i<q.count;i++)vv.push(q.getX(i)+b[0],q.getY(i)*.85+b[1],q.getZ(i)+b[2])});ic.setAttribute('position',new THREE.Float32BufferAttribute(vv,3));ic.computeVertexNormals();const tr=new THREE.CylinderGeometry(.13,.2,2.6,6);tr.translate(0,1.3,0);
 t.forEach((q,i)=>{inst(g,tr,m.trunk,q);inst(g,ic,i?m.lf2:m.lf,q)});
 for(let z=32;z<82;z+=9)l.push([17.8,z+3],[65.4,z+7.4]);l.push([12,18],[15.5,23],[71,18],[67.5,23],[12,25.5],[71,25.5]);palms(g,l)}
{const g=G.ice,[x,z]=KI;disc(g,x,z,4.4,m.pave,.12);disc(g,x,z,1.7,m.lime,.7).scale.y=9;const b=disc(g,x,z,1.72,m.glass,1.95);b.scale.y=9;disc(g,x,z,2.7,m.lime,2.75).scale.y=2;disc(g,x,z,2.1,m.wood,1.35).scale.y=1.2;
 const c=new THREE.Mesh(new THREE.ConeGeometry(.62,1.9,16),m.wood);c.rotation.x=Math.PI;c.position.set(x,3.85,z);g.add(c);[[0,5,0,.72,m.lime],[.05,5.7,0,.55,m.pink]].forEach(a=>{const s=new THREE.Mesh(new THREE.SphereGeometry(a[3],16,12),a[4]);s.position.set(x+a[0],a[1],z+a[2]);s.castShadow=true;g.add(s)});
 [[-3,-1.6],[-2.6,2.2],[2.6,2.4]].forEach(a=>{disc(g,x+a[0],z+a[1],.45,m.wood,.75);box(g,x+a[0]-.05,z+a[1]-.05,.1,.1,2.1,m.dark);const u=new THREE.Mesh(new THREE.ConeGeometry(1.15,.5,10),m.lime);u.position.set(x+a[0],2.25,z+a[1]);u.castShadow=true;g.add(u)})}
{const g=G.opool;box(g,25.5,87,15,23,.05,m.grass);box(g,28.5,91,8.5,14,.14,m.lime);box(g,29.2,91.7,7.1,12.6,.1,m.wat,.1);palms(g,[[26.6,89],[26.6,96],[26.6,103],[27,108.5],[34,108.5],[39.5,108.5],[39.3,89],[71.8,90],[71.8,109]]);tent(g,56,90.3)}
{const g=G.sit;ST.forEach(a=>tent(g,a[0],a[1]))}
/* الجدار الخارجي والجدار الفاصل */
const wl=(x,z,w,d,h=2.2)=>box(root,x,z,w,d,h,m.clay2);const outer=new THREE.Group;
const Wd={g:new THREE.Group};root.add(Wd.g);const w2=(x,z,w,d,h=2.2,p=Wd.g)=>box(p,x,z,w,d,h,m.clay2);
w2(0,0,X-5,.4);w2(X+5,0,W-X-5,.4);w2(0,0,.4,L);w2(W-.4,0,.4,L);w2(0,L-.4,6,.4);w2(12,L-.4,45,.4);w2(63,L-.4,W-63,.4);
const sep=new THREE.Group;root.add(sep);{const z=D.wall;w2(23.5,z,X-26.5,.3,2.6,sep);w2(X+3,z,75-X-3,.3,2.6,sep);w2(23.5,z,.3,25.8,2.6,sep);w2(74.7,z,.3,25.8,2.6,sep);w2(23.5,111,33.5,.3,2.6,sep);w2(63,111,12,.3,2.6,sep)}gate=w2(X-3,D.wall+.02,6,.26,2.4,sep);gate.material=m.dark;G._sep=sep;G._wall=Wd.g;
/* الأسماء */
const lab=(t,x,y,z,c,f)=>{const e=document.createElement('div');e.className='lb '+c;e.textContent=t;V.append(e);labs.push({e,p:new THREE.Vector3(x-W/2,y,z-L/2),f})};
lab('الشمال: '+D.streets.n,W/2,1,-D.nw/2,'d');lab('الجنوب: '+D.streets.s,W/2,1,L+D.sw/2,'d');lab('120 م',W+1,1,L/2,'d');lab('83.33 م',W-10,1,L+1,'d');
const at={park:[22,3,10],road:[77.9,3,86],walk:[81.6,3,104],spine:[63,3,58],water:[44,3,70],palms:[33,7,64],ice:[54.5,8,39.5],opool:[33,3,100],sit:[27,5,74]};
D.fac.forEach(f=>{const b=f.b&&[f.b.reduce((a,q)=>a+q[0]+q[2]/2,0)/f.b.length,Math.max(...f.b.map(q=>q[4]))+3,f.b.reduce((a,q)=>a+q[1]+q[3]/2,0)/f.b.length];lab(f.n,...(b||at[f.id]),'',f)});
/* الحركة */
const goal={p:new THREE.Vector3,t:new THREE.Vector3,on:false};
const fit=()=>{const w=V.clientWidth,h=V.clientHeight;if(!w||!h)return;R.setSize(w,h);cam.aspect=w/h;const s=w>820;cam.setViewOffset(w,h,s?-w*.045:0,s?-h*.05:-34,w,h);cam.updateProjectionMatrix()};
const view=(top,now)=>{top2=top;const a=cam.aspect,k=top?Math.max(1.12,.98/a)*(a>1.2?285:235):Math.max(1.08,1.12/a)*158;goal.t.set(a>1.2?6:0,0,top?(a>1.2?14:0):4);goal.p.copy(top?new THREE.Vector3(goal.t.x,k,goal.t.z+k*.004):new THREE.Vector3(-.5,.46,.75).multiplyScalar(k));goal.on=true;if(now||RM){cam.position.copy(goal.p);oc.target.copy(goal.t);goal.on=false}$('#c3').setAttribute('aria-pressed',!top);$('#c2').setAttribute('aria-pressed',top)};
let seen=0;new ResizeObserver(()=>{if(!V.clientWidth)return;fit();if(!seen++)view(top2,true)}).observe(V);oc.addEventListener('start',()=>goal.on=false);
const v3=new THREE.Vector3;
const step=()=>{requestAnimationFrame(step);if(!V.clientWidth)return;if(goal.on){if(top2){const h=cam.position.clone().sub(goal.p);cam.position.x=goal.p.x+h.x*.8;cam.position.y=goal.p.y+h.y*.9;const z=goal.p.z+h.z*.88;cam.position.z=z}else cam.position.lerp(goal.p,.09);oc.target.lerp(goal.t,.09);if(cam.position.distanceTo(goal.p)<(top2?.12:.5)){cam.position.copy(goal.p);oc.target.copy(goal.t);goal.on=false}}oc.update();
 D.fac.forEach((f,i)=>{const g=G[f.id],t=on(f)?1:.001;g.visible=on(f)||g.scale.y>.02;g.scale.y+=(t-g.scale.y)*(RM?1:.13);if(Math.abs(t-g.scale.y)<.003)g.scale.y=t});
 [G._sep,G._wall].forEach(g=>g.visible=stage>0);gate.position.x+=((merge?X+6:X)-gate.position.x)*(RM?1:.1);
 R.render(sc,cam);const w=V.clientWidth,h=V.clientHeight;
 labs.forEach(l=>{const a=l.f&&sel==l.f.id,s=l.f?on(l.f)&&(names||a):true;v3.copy(l.p).project(cam);const o=s&&v3.z<1&&Math.abs(v3.x)<1&&Math.abs(v3.y)<1;l.e.style.display=o?'':'none';if(o){l.e.className='lb '+(l.f?(a?'a':''):'d');l.e.style.transform=`translate(-50%,-50%) translate(${l.f?(v3.x+1)*w/2:Math.max(66,Math.min(w-66,(v3.x+1)*w/2))}px,${(1-v3.y)*h/2}px)`}})};
fit();view(false,true);step();
$('#c3').onclick=()=>view(false);$('#c2').onclick=()=>view(true);
/* لمس المرفق في المجسم */
const rc=new THREE.Raycaster;let dn;R.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);R.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>7)return;const b=R.domElement.getBoundingClientRect();rc.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);const h=rc.intersectObjects(D.fac.filter(on).map(f=>G[f.id]),true)[0];let o=h&&h.object;while(o&&!o.userData.f)o=o.parent;sel=o?o.userData.f.id:null;ui()});
draw=()=>{const w=V.clientWidth,h=V.clientHeight,ps=cam.position.clone(),pt=oc.target.clone(),pr=R.getPixelRatio();D.fac.forEach(f=>{G[f.id].visible=on(f);G[f.id].scale.y=1});R.setPixelRatio(1);R.setSize(1400,840,false);cam.clearViewOffset();cam.aspect=1400/840;cam.updateProjectionMatrix();cam.position.set(-82,102,112);cam.lookAt(0,0,4);R.render(sc,cam);const u=R.domElement.toDataURL('image/jpeg',.85);cam.position.copy(ps);oc.target.copy(pt);R.setPixelRatio(pr);fit();return u};
}
const act=()=>D.fac.filter(on),sum=k=>act().reduce((a,f)=>a+(f[k]||0),0);
function ui(){
 $('#stg').innerHTML=D.stages.map((s,i)=>`<button class="${i<=stage?'p':''}" aria-pressed="${i==stage}">${s}</button>`).join('');[...$('#stg').children].forEach((b,i)=>b.onclick=()=>{stage=i;sel=null;ui()});
 const f=D.fac.find(f=>f.id==sel&&on(f));$('#nt').innerHTML=f?`<b>${f.n}.</b> ${f.t}`:D.notes[stage];
 $('#n1').textContent=num(sum('gfa'))+' م²';$('#n2').textContent=(act().reduce((a,f)=>a+(f.b||[]).reduce((c,b)=>c+b[2]*b[3],0),0)/(W*L)*100).toFixed(1)+'%';$('#n3').textContent=num(sum('gr'))+' م²';
 $('#fc').innerHTML=D.fac.map(f=>`<button aria-pressed="${on(f)}">${f.n}</button>`).join('');[...$('#fc').children].forEach((b,i)=>b.onclick=()=>{const f=D.fac[i];if(on(f)){off.add(f.id);sel=null}else{off.delete(f.id);if(f.s>stage){D.fac.forEach(o=>{if(o.s>stage&&o.s<=f.s&&o!=f)off.add(o.id)});stage=f.s}sel=f.id}ui()});
 $('#lab').setAttribute('aria-pressed',names);$('#mrg').checked=merge;$('#use').disabled=!act().length;
}
$('#lab').onclick=()=>{names=!names;ui()};$('#mrg').onchange=e=>{merge=e.target.checked};
$('#use').onclick=()=>{const c={stage,off:[...off],merge,names:act().map(f=>f.n),land:Math.round(W*L),built:sum('gfa'),green:sum('gr'),img:draw()||null};try{localStorage.setItem('mmk-concept2',JSON.stringify(c))}catch(e){}dispatchEvent(new CustomEvent('mmk-concept',{detail:c}))};
ui();
})();
