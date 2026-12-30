(()=>{
const $=s=>document.querySelector(s),D=MMK_SITE,W=D.w,L=D.d,num=n=>Math.round(n).toLocaleString('en-US');
const get=()=>{try{return JSON.parse(localStorage.getItem('mmk-concept'))}catch(e){return null}},old=get();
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
const m={sand:M('#D9C6AE'),out:M('#D2BC9F'),nb:M('#D6C1A6'),road:M('#9A8E84'),pave:M('#EFE4D5'),clay:M('#D8C8B4'),clay2:M('#DCCDBA'),lime:M('#F8F1E8'),dark:M('#3A332E'),glass:M('#6B5038',{emissive:lin('#FFB765'),emissiveIntensity:.62}),wood:M('#A06F43'),wat:M('#6F8F95',{emissive:lin('#C98F6A'),emissiveIntensity:.22}),grass:M('#8F9A6B'),lf:M('#55694A'),trunk:M('#7A5F49'),line:M('#EDE3D6'),car:M('#EFE8DE')};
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
const bld=(p,[x,z,w,d,h],f)=>{box(p,x-1.2,z-1.2,w+2.4,d+2.4,.16,m.pave);
 if(f.zone=='s'){box(p,x,z,w,d,h-.3,m.clay);box(p,x-.3,z-.3,w+.6,d+.6,.3,m.lime,h-.3);box(p,x+w/2-1.4,z-.06,2.8,d+.12,2.5,m.wood);return}
 if(h>12){box(p,x,z,w*.45,d,h,m.lime);box(p,x+w*.45,z+.6,w*.55-.4,d-1.2,h-.4,m.glass);for(let y=3;y<h;y+=3)box(p,x+w*.45,z+.2,w*.55,d-.4,.22,m.lime,y);box(p,x-.6,z-.6,w+1.2,d+1.2,.35,m.lime,h);return}
 if(f.id=='villa'){const q=h/2;vol(p,x,z,w,d,q);vol(p,x+w*.36,z-1.6,w*.6,d*.8,q,q,1);box(p,x+2,z+2,w*.26,d-4,.08,m.wood,q);return}
 vol(p,x,z,w,d,h);if(w>12)box(p,x+w*.12,z+d*.3,w*.2,d*.4,.6,m.clay,h)};
const fr=new THREE.BufferGeometry;{const v=[],a=9;for(let i=0;i<a;i++){const q=i/a*Math.PI*2,c=Math.cos(q),s=Math.sin(q),n=[-s*.38,c*.38];const P=[[0,0,0],[c*1.5+n[0],.45,s*1.5+n[1]],[c*1.5-n[0],.45,s*1.5-n[1]],[c*2.7,-.7,s*2.7]];[[0,1,2],[1,3,2],[2,1,0],[2,3,1]].forEach(f=>f.forEach(k=>v.push(...P[k])))}fr.setAttribute('position',new THREE.Float32BufferAttribute(v,3));fr.computeVertexNormals()}
const trk=new THREE.CylinderGeometry(.17,.27,5,6);trk.translate(0,2.5,0);const crown=fr.clone();crown.translate(0,5,0);
const palms=(p,l)=>{const q=l.map((a,i)=>[a[0],0,a[1],i*1.7,.85+((i*37)%10)/28]);inst(p,trk,m.trunk,q);inst(p,crown,m.lf,q)};
const tent=(p,x,z)=>{box(p,x-2.4,z-2.4,4.8,4.8,.14,m.pave);[[-2,-2],[2,-2],[-2,2],[2,2]].forEach(a=>box(p,x+a[0]-.08,z+a[1]-.08,.16,.16,2.6,m.lime));for(let q=0;q<9;q++)box(p,x-2.5,z-2.45+q*.6,5,.22,.16,m.wood,2.6);box(p,x-1.9,z-1.9,3.8,.8,.45,m.lime);box(p,x-1.9,z-1.1,.8,2.8,.45,m.lime)};
D.fac.forEach(f=>{const g=new THREE.Group;g.userData.f=f;g.scale.y=.001;g.visible=false;root.add(g);G[f.id]=g;(f.b||[]).forEach(b=>bld(g,b,f))});
const X=41.5;
{const g=G.spine;box(g,X-2.5,1,5,42,.08,m.pave);box(g,X-2.5,61,5,51,.08,m.pave);box(g,X-10.5,42.5,21,19,.07,m.pave);[[44,12,6],[44,31,8],[44,41,35]].forEach(a=>box(g,...a,2.2,.07,m.pave));box(g,53,41,2.2,44,.07,m.pave);box(g,9,46,24,2,.07,m.pave);box(g,29,46,2.2,38,.07,m.pave);box(g,29,82,26,2,.07,m.pave);box(g,X-5,-.2,.5,3.4,4,m.lime);box(g,X+4.5,-.2,.5,3.4,4,m.lime);box(g,X-5,-.2,10,3.4,.4,m.lime,4)}
{const g=G.park;box(g,5,4,31,17,.06,m.road);for(let i=0;i<=12;i++){const x=5.4+i*2.5;box(g,x,4.2,.14,5,.04,m.line,.05);box(g,x,15.8,.14,5,.04,m.line,.05)}[0,1,3,4,7,8,10].forEach(i=>{box(g,6+i*2.5,4.8,1.7,3.9,.8,m.car,.15);box(g,6.15+i*2.5,5.7,1.4,2.1,.6,m.dark,.95)});[2,5,6,9].forEach(i=>{box(g,6+i*2.5,16.4,1.7,3.9,.8,m.clay2,.15);box(g,6.15+i*2.5,17.3,1.4,2.1,.6,m.dark,.95)})}
{const g=G.water;box(g,X-7.5,46,15,12,.22,m.lime);box(g,X-7,46.5,14,11,.1,m.wat,.17)}
{const g=G.palms,l=[];box(g,31.5,24,7.4,18,.05,m.grass);box(g,5,74.5,23,10.5,.05,m.grass);box(g,32,64,6.4,17,.05,m.grass);box(g,45,64,7,17,.05,m.grass);box(g,45.5,43,6,3,.05,m.grass);
 for(let x=7;x<28;x+=4)for(let z=76.5;z<85;z+=3.6)l.push([x,z]);for(let z=25;z<41;z+=5)l.push([34,z],[37,z+2]);for(let z=66;z<81;z+=5)l.push([35,z],[48.5,z]);for(let z=45;z<61;z+=4.6)l.push([X-9.3,z],[X+9.3,z]);for(let z=24;z<84;z+=8)l.push([81.5,z]);palms(g,l.filter(a=>Math.abs(a[0]-X)>3.4))}
{const g=G.opool;box(g,30,90,15.5,24,.05,m.grass);box(g,32,97,8,12,.14,m.lime);box(g,32.6,97.6,6.8,10.8,.1,m.wat,.1);palms(g,[[31,91.5],[35,91.5],[39,91.5],[44.5,93],[44.5,100],[44.5,107],[31,112],[36,112],[75,93],[78,99],[78,106],[75,112]]);tent(g,58,90.7)}
{const g=G.sit;[[36,72],[47.5,70],[36,31],[25,46.5].map((v,i)=>i?v+2:v+8),[48,78]].forEach(a=>tent(g,a[0],a[1]))}
/* الجدار الخارجي والجدار الفاصل */
const wl=(x,z,w,d,h=2.2)=>box(root,x,z,w,d,h,m.clay2);const outer=new THREE.Group;
const Wd={g:new THREE.Group};root.add(Wd.g);const w2=(x,z,w,d,h=2.2,p=Wd.g)=>box(p,x,z,w,d,h,m.clay2);
w2(0,0,X-5,.4);w2(X+5,0,W-X-5,.4);w2(0,0,.4,L);w2(W-.4,0,.4,L);w2(0,L-.4,6,.4);w2(12,L-.4,45,.4);w2(63,L-.4,W-63,.4);
const sep=new THREE.Group;root.add(sep);w2(.4,D.wall,X-3.4,.4,2.8,sep);w2(X+3,D.wall,W-X-3.4,.4,2.8,sep);gate=w2(X-3,D.wall+.05,6,.3,2.4,sep);gate.material=m.dark;G._sep=sep;G._wall=Wd.g;
/* الأسماء */
const lab=(t,x,y,z,c,f)=>{const e=document.createElement('div');e.className='lb '+c;e.textContent=t;V.append(e);labs.push({e,p:new THREE.Vector3(x-W/2,y,z-L/2),f})};
lab('الشمال: '+D.streets.n,W/2,1,-D.nw/2,'d');lab('الجنوب: '+D.streets.s,W/2,1,L+D.sw/2,'d');lab('120 م',W+1,1,L/2,'d');lab('83.33 م',W-10,1,L+1,'d');
const at={park:[20,3,12],spine:[X,3,30],water:[X,3,52],palms:[17,7,80],opool:[36,3,103],sit:[36,5,72]};
D.fac.forEach(f=>{const b=f.b&&[f.b.reduce((a,q)=>a+q[0]+q[2]/2,0)/f.b.length,Math.max(...f.b.map(q=>q[4]))+3,f.b.reduce((a,q)=>a+q[1]+q[3]/2,0)/f.b.length];lab(f.n,...(b||at[f.id]),'',f)});
/* الحركة */
const goal={p:new THREE.Vector3,t:new THREE.Vector3,on:false};
const fit=()=>{const w=V.clientWidth,h=V.clientHeight;if(!w||!h)return;R.setSize(w,h);cam.aspect=w/h;const s=w>820;cam.setViewOffset(w,h,s?-w*.045:0,s?-h*.05:-34,w,h);cam.updateProjectionMatrix()};
const view=(top,now)=>{top2=top;const a=cam.aspect,k=top?Math.max(1.12,.98/a)*235:Math.max(1.08,1.12/a)*158;goal.t.set(a>1.2?6:0,0,top?0:2);goal.p.copy(top?new THREE.Vector3(goal.t.x,k,k*.004):new THREE.Vector3(-.58,.36,.73).multiplyScalar(k));goal.on=true;if(now||RM){cam.position.copy(goal.p);oc.target.copy(goal.t);goal.on=false}$('#c3').setAttribute('aria-pressed',!top);$('#c2').setAttribute('aria-pressed',top)};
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
draw=()=>{const w=V.clientWidth,h=V.clientHeight,ps=cam.position.clone(),pt=oc.target.clone(),pr=R.getPixelRatio();D.fac.forEach(f=>{G[f.id].visible=on(f);G[f.id].scale.y=1});R.setPixelRatio(1);R.setSize(1400,840,false);cam.clearViewOffset();cam.aspect=1400/840;cam.updateProjectionMatrix();cam.position.set(-98,72,122);cam.lookAt(0,0,4);R.render(sc,cam);const u=R.domElement.toDataURL('image/jpeg',.85);cam.position.copy(ps);oc.target.copy(pt);R.setPixelRatio(pr);fit();return u};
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
$('#use').onclick=()=>{const c={stage,off:[...off],merge,names:act().map(f=>f.n),land:Math.round(W*L),built:sum('gfa'),green:sum('gr'),img:draw()||null};try{localStorage.setItem('mmk-concept',JSON.stringify(c))}catch(e){}dispatchEvent(new CustomEvent('mmk-concept',{detail:c}))};
ui();
})();
