(async()=>{
if(new URLSearchParams(location.search).has('edit')){location.replace('admin.html');return}
const $=s=>document.querySelector(s),el=(t,h)=>{const e=document.createElement(t);e.innerHTML=h;return e.firstElementChild};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* الأسعار من prices.json. نقرأ آخر نسخة من GitHub مباشرة فيظهر تعديل الداشبورد فورًا، وإن تعذر فمن نسخة الموقع */
const load0=async()=>{const c=new AbortController,t=setTimeout(()=>c.abort(),2500);try{const r=await fetch('https://api.github.com/repos/sketch3rz-cmd/mmk-quote/contents/prices.json?ref=main',{headers:{Accept:'application/vnd.github.raw+json'},cache:'no-store',signal:c.signal});if(r.ok)return await r.json()}catch(e){}finally{clearTimeout(t)}return (await fetch('prices.json?t='+Date.now())).json()};
let P=await load0();P.vat=P.vatIn?0:+P.vat||0;P.validityDays=+P.validityDays||0;
const num=n=>Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2}),AREA={land:'م² أرض',built:'م² بناء',green:'م² حدائق'};
const S={sel:new Set,qty:{}};
const all=()=>P.items;
const qty=i=>i.unit=='lump'?1:AREA[i.unit]?Math.max(0,+$('#'+i.unit).value||0):S.qty[i.id]??i.q??1;
/* الأسعار مكتوبة عند P.base، وتتوزع بالنسبة نفسها عند تغيير سعر المتر */
const F=i=>i.fix?1:(P.meter||P.base)/P.base,rd=v=>v<100?Math.round(v*100)/100:Math.round(v),pr=i=>rd(i.price*F(i)),mn=i=>rd((i.min||0)*F(i));
const cost=i=>Math.round(Math.max(pr(i)*qty(i),mn(i)));
const uname=i=>i.unit=='lump'?'مقطوع':AREA[i.unit]||i.unit;
const TERMS=()=>['هذا عرض مبدئي حسب المدخلات والبنود المختارة، ويُعتمد بعد مراجعة المستندات وزيارة الموقع.',
'يقدّم المالك مستندات الأرض من الصك والمقاسات والرفع المساحي المتاح ومتطلبات الاستخدام، ويعتمد كل مرحلة كتابيًا.',
'يُحدّث الجدول الزمني كتابيًا بحسب أثر تأخر المدخلات أو الاعتمادات.',
'جولات التعديل المتفق عليها 3 مرات لكل مرحلة.',
'التغييرات التي تتجاوز النطاق أو تستلزم إعادة العمل تُوثّق، ويوافق الطرفان كتابيًا على أثرها في الأتعاب والمدة قبل تنفيذها.',
'أي خدمة غير مذكورة في بنود العرض، وأعمال التنفيذ، تتطلب اتفاقًا مستقلًا.',
'الرسوم الحكومية ورسوم المختبرات والجهات غير مشمولة ما لم يُذكر خلاف ذلك.',
P.vatIn?'الأسعار شاملة ضريبة القيمة المضافة.':P.vat?`يشمل الإجمالي ضريبة القيمة المضافة ${P.vat}%.`:'الأسعار غير شاملة ضريبة القيمة المضافة.',`العرض سارٍ ${P.validityDays} يومًا من تاريخه.`];
const PRE={'كل التصميمات':i=>!i.solo&&!i.extra,'كل البنود':()=>1};
const line=i=>`${num(pr(i))} ريال ${i.unit=='lump'?'(مقطوع)':'/ '+esc(uname(i))}`;
function render(){
 const G=$('#gs');G.innerHTML='';
 P.items.forEach((i,n)=>{const st=i.unit!='lump'&&!AREA[i.unit];
  const r=el('div',`<div class="it ${i.solo?'solo':''}" data-i="${i.id}"><input type="checkbox" class="ck" id="c${i.id}"><label for="c${i.id}"><b>${esc(i.name)}</b><small>${esc(i.d||'')}</small></label><div class="pc"><b></b><span class="pp">${line(i)}</span></div>${st?`<div class="stw"><span class="st"><button type="button" data-d="-1" aria-label="إنقاص العدد">−</button><output></output><button type="button" data-d="1" aria-label="زيادة العدد">+</button></span> ${esc(i.unit)}</div>`:''}</div>`);
  r.querySelector('.ck').onchange=e=>{e.target.checked?S.sel.add(i.id):S.sel.delete(i.id);upd()};
  r.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{S.qty[i.id]=Math.max(1,Math.min(999,qty(i)+ +b.dataset.d));upd()});
  G.append(r)});
 $('#terms').innerHTML=TERMS().map(t=>`<li>${t}</li>`).join('');upd();
}
const chosen=()=>all().filter(i=>S.sel.has(i.id));
const sums=()=>{const s=chosen().reduce((a,i)=>a+cost(i),0),v=Math.round(s*(P.vat||0)/100);return{s,v,t:s+v}};
function upd(){
 P.items.forEach(i=>{const r=document.querySelector(`[data-i="${i.id}"]`);if(!r)return;r.querySelector('.ck').checked=S.sel.has(i.id);const o=r.querySelector('output');if(o)o.textContent=qty(i);
  const low=AREA[i.unit]&&mn(i)>=pr(i)*qty(i);r.querySelector('.pc b').textContent=(low&&!qty(i)?'يبدأ من ':'')+num(cost(i))+' ريال'});
 const c=chosen(),t=sums();const vt=P.vatIn||P.vat?'شامل الضريبة':'غير شامل الضريبة',tt=num(t.t)+' ريال';$('#cnt').textContent=c.length?`${c.length} بند، ${vt}`:'لم تختر أي بند بعد';$('#tot').textContent=$('#ft').textContent=tt;$('#ht').textContent=c.length?tt:'';$('#fv').textContent='الإجمالي '+vt;$('#go').disabled=$('#nxt').disabled=!c.length;
 $('#rc').innerHTML=c.length?c.map(i=>`<div><span>${esc(i.name)}</span><span>${num(cost(i))} ريال</span></div>`).join(''):'<div class="e"><span>لم تختر أي بند بعد. ابدأ من تبويب الخدمات.</span></div>';
 const f={};['name','tel','city','proj','land','built','green'].forEach(k=>f[k]=$('#'+k).value);if(ready)put('mmk-quote3',{A:P.areas,f,sel:[...S.sel],qty:S.qty});
}
let ready=0;
const code=()=>{const c=chosen();return ['land','built','green'].map(k=>+$('#'+k).value||0).join('_')+'~'+c.map(i=>i.id+(i.unit!='lump'&&!AREA[i.unit]?'x'+qty(i):'')).join('_')};
function load(q){const[a,b='']=q.split('~');a.split('_').forEach((v,n)=>{const k=['land','built','green'][n];if(k)$('#'+k).value=+v||''});S.sel.clear();b.split('_').forEach(t=>{const[i,n]=t.split('x');S.sel.add(i);if(n)S.qty[i]=Math.max(1,parseInt(n)||1)})}

/* PDF: غلاف، البنود والأسعار، تصور الأرض، ثم الشروط. نبني صفحات A4 ونصورها فيظهر الخط العربي سليمًا على كل جهاز */
async function pdf(){
 const now=new Date,p2=n=>String(n).padStart(2,'0'),dt=d=>`${d.getFullYear()}/${p2(d.getMonth()+1)}/${p2(d.getDate())}`,no=`MMK-${now.getFullYear()}${p2(now.getMonth()+1)}${p2(now.getDate())}-${p2(now.getHours())}${p2(now.getMinutes())}`;
 const end=new Date(now);end.setDate(end.getDate()+(+P.validityDays||0));
 const L=s=>`<bdi dir="ltr">${s}</bdi>`,val=k=>esc($('#'+k).value.trim()),box=$('#pdf'),t=sums(),vt=P.vatIn||t.v?'شامل ضريبة القيمة المضافة':'غير شامل ضريبة القيمة المضافة';
 box.innerHTML='';let pg,body;
 const raw=h=>{pg=el('div',h);box.append(pg);body=pg.querySelector('.bd');return pg};
 const page=()=>raw(`<div class="pg"><div class="ph"><div class="wm" dir="ltr">MMK</div><div class="n">عرض سعر ${L(no)}</div></div><div class="bd"></div><div class="ft"><span>${val('proj')||'عرض سعر للخدمات الاستشارية'}</span><span class="pn"></span></div></div>`);
 const fits=()=>body.getBoundingClientRect().bottom<=pg.querySelector('.ft').getBoundingClientRect().top-14;
 /* كل كتلة تبقى متماسكة. وإن لم تتسع تنتقل لصفحة جديدة، ويتكرر فوقها رأس الجدول */
 const add=(h,again)=>{const n=el('div','<div>'+h+'</div>');body.append(n);if(!fits()&&body.children.length>1){n.remove();page();if(again)body.append(el('div','<div>'+again+'</div>'));body.append(n)}return n};
 let C=get('mmk-concept2');if(!(C&&C.img&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(C.img)))C=null;if(C){const im=new Image;im.src=C.img;try{await im.decode()}catch(e){C=null}}
 const info=[['العميل',val('name')],['المشروع',val('proj')],['المدينة',val('city')],['الجوال',val('tel')&&L(val('tel'))]].filter(x=>x[1]);
 /* 1. الغلاف */
 raw(`<div class="pg cv ${C?'':'noi'}">${C?`<div class="im" style="background-image:url(${C.img})"></div>`:''}<div class="wm" dir="ltr">MMK</div><div class="ct"><h1>عرض سعر</h1><div class="s">${val('proj')||'خدمات استشارية معمارية وهندسية'}</div><div class="cg">${[['مقدم إلى',val('name')],['رقم العرض',L(no)],['التاريخ',L(dt(now))],['سارٍ حتى',L(dt(end))]].map(x=>`<div><span>${x[0]}</span>${x[1]}</div>`).join('')}</div></div></div>`);
 /* 2. العرض: كل البنود والإجمالي في صفحة واحدة */
 page();add('<h1>البنود والأسعار</h1>');
 add(`<div class="cl">${info.concat([['مساحة الأرض',$('#land').value],['مساحة البناء',$('#built').value],['مساحة الحدائق',$('#green').value]].filter(x=>+x[1]).map(x=>[x[0],num(x[1])+' م²'])).map(x=>`<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>`);
 const low=i=>AREA[i.unit]&&i.min&&mn(i)>pr(i)*qty(i),hd='<div class="r h"><div>م</div><div>البند</div><div>الكمية</div><div>سعر الوحدة</div><div>القيمة (ريال)</div></div>';add(hd);
 chosen().forEach((i,n)=>add(`<div class="r"><div>${n+1}</div><div><b>${esc(i.name)}</b>${i.d?`<small>${esc(i.d)}</small>`:''}</div><div>${i.unit=='lump'?'مقطوع':num(qty(i))+' '+esc(uname(i))}</div><div>${num(pr(i))}</div><div>${num(cost(i))}${low(i)?' *':''}</div></div>`,hd));
 add((chosen().some(low)?'<div class="go">* طُبّق الحد الأدنى لقيمة البند.</div>':'')+(t.v?`<div class="tl"><span>المجموع قبل الضريبة</span><span>${num(t.s)} ريال</span></div><div class="tl"><span>ضريبة القيمة المضافة ${P.vat}%</span><span>${num(t.v)} ريال</span></div>`:'')+`<div class="tt"><div>الإجمالي<small>${vt}</small></div><b>${num(t.t)} ريال</b></div>`);
 /* 4. تصور الأرض */
 if(C){page();add('<h1>التصور المبدئي للأرض</h1>');add(`<div style="height:${Math.round(690*.6)}px"><img src="${C.img}" alt=""></div>`);add('<h2>المرافق المختارة</h2><div class="fl">'+C.names.map(n=>`<div>${esc(n)}</div>`).join('')+'</div>');add('<div class="nb">هذا تصور مبدئي لتوضيح الفكرة فقط، وليس التصميم النهائي. بعد زيارة الموقع والرفع المساحي نقدم مقترحات بتفاصيل أكثر وفكرة أقوى.</div>')}
 /* 5. الشروط والاعتماد */
 page();add('<h1>الشروط والاعتماد</h1>');TERMS().forEach((x,n)=>add(`<div class="tr"><b>${n+1}</b><span>${x}</span></div>`));
 add('<div class="sg">'+['اعتماد العميل','اعتماد المهندس'].map((x,n)=>`<div><h2>${x}</h2>${['الاسم','التوقيع','التاريخ'].map((y,k)=>`<p><span>${y}</span><i>${k?'':n?'محمد محجوب محمد خير':val('name')}</i></p>`).join('')}</div>`).join('')+'</div>');
 add(`<div class="kt"><div><span>للتواصل</span>${L('+'+esc(P.phone))}</div><div><span>البريد</span>${L(esc(P.email))}</div></div>`);
 const vr=add('<div class="vr">افتح هذا العرض على الصفحة للتحقق من السعر</div>');
 const pgs=[...box.children];pgs.forEach((p,n)=>{const q=p.querySelector('.pn');if(q)q.textContent=`صفحة ${n+1} من ${pgs.length}`});
 await document.fonts.ready;
 const doc=new jspdf.jsPDF({unit:'px',format:[794,1123],hotfixes:['px_scaling'],compress:true});doc.setProperties({title:no,author:'MMK'});
 for(let n=0;n<pgs.length;n++){if(n)doc.addPage();const c=await html2canvas(pgs[n],{scale:2.4,backgroundColor:'#fff',logging:false});doc.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,794,1123);
  if(pgs[n].contains(vr)&&/^http/.test(location.protocol)){const a=vr.getBoundingClientRect(),b=pgs[n].getBoundingClientRect();doc.link(a.left-b.left,a.top-b.top,a.width,a.height,{url:location.origin+location.pathname+'#q='+code()})}c.width=0}
 box.innerHTML='';return{blob:doc.output('blob'),no,t:t.t};
}
let out;
$('#go').onclick=async()=>{
 document.querySelectorAll('.bad').forEach(e=>e.classList.remove('bad'));document.querySelectorAll('.err').forEach(e=>e.remove());
 const need=['name','tel'];chosen().forEach(i=>AREA[i.unit]&&!need.includes(i.unit)&&need.push(i.unit));const miss=need.filter(k=>k=='name'||k=='tel'?!$('#'+k).value.trim():!(+$('#'+k).value>0));
 if(miss.length){miss.forEach(k=>$('#'+k).classList.add('bad'));$('#f').after(el('div','<p class="err" role="alert">أكمل الحقول المحددة بالأحمر حتى يُحسب العرض بدقة.</p>'));$('#'+miss[0]).focus();$('#f').scrollIntoView({block:'center'});return}
 const b=$('#go');b.disabled=true;b.textContent='جارٍ التجهيز…';
 try{out=await pdf();const file=new File([out.blob],out.no+'.pdf',{type:'application/pdf'});
  const a=$('#dl');if(a.href)URL.revokeObjectURL(a.href);a.href=URL.createObjectURL(out.blob);a.download=file.name;
  $('#dp').textContent=`الإجمالي ${num(out.t)} ريال. أرسل الملف لنا لنراجعه معك.`;
  $('#send').hidden=!(navigator.canShare&&navigator.canShare({files:[file]}));$('#send').onclick=()=>navigator.share({files:[file],title:out.no}).catch(()=>{});
  $('#wa').href=`https://wa.me/${encodeURIComponent(P.phone)}?text=${encodeURIComponent('السلام عليكم، استخرجت عرض السعر رقم '+out.no+' وسأرفق ملف PDF هنا.')}`;
  $('#dlg').showModal()}catch(e){console.error(e);$('#f').after(el('div','<p class="err" role="alert">تعذر تجهيز الملف. أعد المحاولة، أو افتح الصفحة من متصفح آخر.</p>'));$('#f').scrollIntoView({block:'center'})}
 b.disabled=false;b.textContent='استخراج PDF'};
$('#cls').onclick=()=>$('#dlg').close();

Object.keys(PRE).forEach(k=>{const b=el('div',`<button type="button">${k}</button>`);b.onclick=()=>{S.sel.clear();P.items.forEach(i=>PRE[k](i)&&S.sel.add(i.id));upd()};$('#pre').append(b)});
{const b=el('div','<button type="button">مسح الاختيار</button>');b.onclick=()=>{S.sel.clear();upd()};$('#pre').append(b)}
const area0=()=>Object.entries(P.areas||{land:10000,built:2268,green:3520}).forEach(([k,v])=>$('#'+k).value=v);area0();
const old=get('mmk-quote3');if(old){Object.entries(old.f||{}).forEach(([k,v])=>{const e=$('#'+k);if(e&&!(k in P.areas&&JSON.stringify(old.A)!=JSON.stringify(P.areas)))e.value=v});S.sel=new Set(old.sel);S.qty=old.qty||{}}
const h=decodeURIComponent(location.hash);if(h.startsWith('#q=')){load(h.slice(3));$('#msg').hidden=false;$('#msg').textContent=P.items.some(i=>S.sel.has(i.id))?'هذه بنود عرض محفوظ محسوبة بالأسعار المنشورة حاليًا. قارن الإجمالي بملف PDF.':'صدر هذا العرض بقائمة بنود سابقة. تواصل معنا للتحقق منه.'}
addEventListener('mmk-concept',e=>{$('#msg').hidden=false;$('#msg').textContent=`تصور الأرض وفيه ${e.detail.names.length} من المرافق سيظهر داخل ملف PDF. اختيار المرافق لا يغيّر الأسعار، فهي محسوبة على المساحات أدناه.`;go('services')});
/* التبويبات */
const TB=['land','services','quote'];
function go(t,keep){document.body.dataset.tab=t;TB.forEach(k=>{const on=k==t;$('#t-'+k).hidden=!on;const b=$('#b-'+k);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});scrollTo(0,0);if(!keep)history.replaceState(null,'','#'+t);dispatchEvent(new CustomEvent('mmk-tab',{detail:t}))}
TB.forEach((k,n)=>{const b=$('#b-'+k);b.onclick=()=>go(k);b.onkeydown=e=>{const d=e.key=='ArrowLeft'?1:e.key=='ArrowRight'?-1:0;if(d){const t=TB[(n+d+3)%3];go(t);$('#b-'+t).focus()}}});
$('#nxt').onclick=()=>go('quote');
addEventListener('hashchange',()=>{const t=location.hash.slice(1);if(TB.includes(t))go(t,1);else if(t.startsWith('q='))location.reload()});
if(h.startsWith('#q='))go('quote',1);else go(TB.includes(h.slice(1))?h.slice(1):'land',1);
$('#f').addEventListener('input',upd);render();ready=1;upd();
})();
