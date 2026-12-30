(()=>{
const $=s=>document.querySelector(s),el=(t,h)=>{const e=document.createElement(t);e.innerHTML=h;return e.firstElementChild};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const EDIT=new URLSearchParams(location.search).has('edit');
let P=window.MMK_PRICES;if(EDIT)P=get('mmk-prices')||P;
const num=n=>Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2}),AREA={land:'م² أرض',built:'م² بناء',green:'م² حدائق'};
const S={sel:new Set,qty:{}};
const all=()=>P.groups.flatMap(g=>g.items.filter(i=>!i.off));
const qty=i=>i.unit=='lump'?1:AREA[i.unit]?Math.max(0,+$('#'+i.unit).value||0):S.qty[i.id]??i.q??1;
/* الأسعار مكتوبة عند سعر متر 100، وتتوزع بالنسبة نفسها عند تغييره */
const F=i=>i.fix?1:(P.meter??100)/100,rd=v=>v<100?Math.round(v*100)/100:Math.round(v),pr=i=>rd(i.price*F(i)),mn=i=>rd((i.min||0)*F(i));
const cost=i=>Math.round(Math.max(pr(i)*qty(i),mn(i)));
const uname=i=>i.unit=='lump'?'مقطوع':AREA[i.unit]||i.unit;
const TERMS=()=>['هذا عرض مبدئي حسب المدخلات والبنود المختارة، ويُعتمد بعد مراجعة المستندات وزيارة الموقع.',
'يقدّم المالك مستندات الأرض من الصك والمقاسات والرفع المساحي المتاح ومتطلبات الاستخدام، ويعتمد كل مرحلة كتابيًا.',
'يُحدّث الجدول الزمني كتابيًا بحسب أثر تأخر المدخلات أو الاعتمادات.',
'جولات التعديل المتفق عليها 3 مرات لكل مرحلة.',
'التغييرات التي تتجاوز النطاق أو تستلزم إعادة العمل تُوثّق، ويوافق الطرفان كتابيًا على أثرها في الأتعاب والمدة قبل تنفيذها.',
'أي خدمة غير مذكورة في بنود العرض، وأعمال التنفيذ، تتطلب اتفاقًا مستقلًا.',
'الرسوم الحكومية ورسوم المختبرات والجهات غير مشمولة ما لم يُذكر خلاف ذلك.',
P.vat?`يشمل الإجمالي ضريبة القيمة المضافة ${P.vat}%.`:'الأسعار غير شاملة ضريبة القيمة المضافة.',`العرض سارٍ ${P.validityDays} يومًا من تاريخه.`];
const PRE={'المشروع كامل (البنود 1 إلى 7)':g=>!g.x,'تصميم مبنى':g=>['1','4','8'].includes(g.id)||g.id=='3'&&['3.6'],'مساحة فقط':g=>g.id=='2','ترميم مسجد أو مبنى':g=>g.id=='13'&&['13.1','13.2','13.4']||g.id=='11'&&['11.1','11.2'],'إشراف على التنفيذ':g=>g.id=='12'&&['12.1','12.5','12.6']};

const UN={lump:'مبلغ مقطوع',land:'لكل م² أرض',built:'لكل م² بناء',green:'لكل م² حدائق'};
const units=()=>[...new Set(['lump','land','built','green','شهر','زيارة','صورة','ساعة',...P.groups.flatMap(g=>g.items.map(i=>i.unit))])];
const save=()=>put('mmk-prices',P);let tm;
/* كل إضافة أو حذف يمكن التراجع عنه */
function change(msg,fn){const was=JSON.stringify(P),sel=[...S.sel];fn();save();render();document.querySelector('.toast')?.remove();clearTimeout(tm);
 const t=el('div',`<div class="toast" role="status"><span>${esc(msg)}</span><button type="button">تراجع</button></div>`);t.querySelector('button').onclick=()=>{P=JSON.parse(was);S.sel=new Set(sel);save();render();t.remove()};document.body.append(t);tm=setTimeout(()=>t.remove(),9000)}
function render(){
 const open=new Set([...document.querySelectorAll('details[open]')].map(d=>d.dataset.g)),first=!$('#gs').children.length;
 $('#gs').innerHTML='';let x=0;
 P.groups.forEach((g,n)=>{
  const its=g.items.filter(i=>EDIT||!i.off);if(!its.length&&!EDIT)return;
  if(g.x&&!x++)$('#gs').append(el('div','<h3 class="sub">خدمات استشارية إضافية</h3>'));
  const d=el('div',`<details data-g="${g.id}" ${open.has(g.id)||first&&n==0?'open':''}><summary><i>${g.id}</i><b>${esc(g.name)}</b><span></span></summary><p class="out">المخرجات: ${esc(g.out)}</p><button class="all" type="button"></button></details>`);
  its.forEach(i=>{const st=i.unit!='lump'&&!AREA[i.unit];
   const r=el('div',`<div class="it" data-i="${i.id}"><input type="checkbox" class="ck" id="c${i.id}"><label for="c${i.id}">${esc(i.name)}</label><div class="m"><span class="pp">${num(pr(i))} ريال ${i.unit=='lump'?'(مقطوع)':'/ '+esc(uname(i))}</span>${st?`<span class="st"><button type="button" data-d="-1" aria-label="إنقاص العدد">−</button><output></output><button type="button" data-d="1" aria-label="زيادة العدد">+</button></span>`:''}<b></b></div>${EDIT?`<div class="ed"><label>اسم البند<input data-k="name" value="${esc(i.name)}"></label><label>السعر (ريال)<input type="number" inputmode="decimal" step="any" min="0" data-k="price" value="${pr(i)}"></label><label>طريقة الحساب<select data-k="unit">${units().map(u=>`<option value="${esc(u)}" ${u==i.unit?'selected':''}>${esc(UN[u]||'لكل '+u)}</option>`).join('')}</select></label><label ${i.unit=='lump'?'hidden':''}>الحد الأدنى<input type="number" inputmode="numeric" min="0" data-k="min" value="${mn(i)}"></label><label class="mrg"><input type="checkbox" class="ck" data-k="fix" ${i.fix?'checked':''}>ثابت لا يتبع سعر المتر</label><button type="button" class="del">حذف البند</button></div>`:''}</div>`);
   r.querySelector('.ck').onchange=e=>{e.target.checked?S.sel.add(i.id):S.sel.delete(i.id);upd()};
   r.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{S.qty[i.id]=Math.max(1,Math.min(999,qty(i)+ +b.dataset.d));upd()});
   r.querySelectorAll('[data-k]').forEach(f=>f.onchange=()=>{const k=f.dataset.k;if(k=='name')i.name=f.value.trim()||'بند بدون اسم';else if(k=='unit'){i.unit=f.value;if(i.unit=='lump')delete i.min}else if(k=='fix'){const v=pr(i),m=mn(i);f.checked?i.fix=1:delete i.fix;i.price=v/F(i);if(m)i.min=m/F(i)}else i[k]=Math.max(0,+f.value||0)/F(i);save();if(k=='unit')render();else{r.querySelector('label[for]').textContent=i.name;r.querySelector('.pp').textContent=num(pr(i))+' ريال '+(i.unit=='lump'?'(مقطوع)':'/ '+uname(i));upd()}});
   if(EDIT)r.querySelector('.del').onclick=()=>change('حُذف البند: '+i.name,()=>{g.items.splice(g.items.indexOf(i),1);S.sel.delete(i.id)});
   d.append(r)});
  if(EDIT){const b=el('div',`<div class="ge"><button class="btn" type="button">+ إضافة بند</button><label>اسم القسم<input value="${esc(g.name)}"></label><button class="del" type="button">حذف القسم كاملًا</button></div>`);
   b.children[0].onclick=()=>{let id;change('أُضيف بند جديد',()=>{g.n=Math.max(g.n||0,...g.items.map(i=>+i.id.split('.')[1]))+1;id=g.id+'.'+g.n;g.items.push({id,name:'بند جديد',unit:'lump',price:0})});const f=document.querySelector(`[data-i="${id}"] [data-k=name]`);f.focus();f.select();f.scrollIntoView({block:'center'})};
   b.querySelector('input').onchange=e=>{g.name=e.target.value.trim()||'قسم بدون اسم';save();d.querySelector('summary b').textContent=g.name;upd()};
   b.children[2].onclick=()=>change('حُذف القسم: '+g.name,()=>{P.groups.splice(P.groups.indexOf(g),1);g.items.forEach(i=>S.sel.delete(i.id))});d.append(b)}
  d.querySelector('.all').onclick=()=>{const ids=g.items.filter(i=>!i.off).map(i=>i.id),on=ids.every(i=>S.sel.has(i));ids.forEach(i=>on?S.sel.delete(i):S.sel.add(i));upd()};
  $('#gs').append(d)});
 if(EDIT){const b=el('div','<button class="btn o" type="button" style="margin-top:20px">+ إضافة قسم جديد</button>');b.onclick=()=>{let id;change('أُضيف قسم جديد',()=>{P.n=Math.max(P.n||0,...P.groups.map(g=>+g.id))+1;id=String(P.n);P.groups.push({id,x:1,name:'قسم جديد',out:'تُحدد مع العميل',items:[]})});const d=document.querySelector(`details[data-g="${id}"]`);d.open=true;d.querySelector('.ge input').focus();d.scrollIntoView({block:'center'})};$('#gs').append(b)}
 $('#terms').innerHTML=TERMS().map(t=>`<li>${t}</li>`).join('');upd();
}
const chosen=()=>all().filter(i=>S.sel.has(i.id));
const sums=()=>{const s=chosen().reduce((a,i)=>a+cost(i),0),v=Math.round(s*(P.vat||0)/100);return{s,v,t:s+v}};
function upd(){
 P.groups.forEach(g=>{const d=document.querySelector(`details[data-g="${g.id}"]`);if(!d)return;const its=g.items.filter(i=>!i.off),on=its.filter(i=>S.sel.has(i.id)),sp=d.querySelector('summary span');
  sp.className=on.length?'on':'';sp.textContent=on.length?num(on.reduce((a,i)=>a+cost(i),0))+' ريال':its.length+' بنود';
  d.querySelector('.all').textContent=its.length&&on.length==its.length?'إلغاء اختيار الكل':'اختيار كل بنود القسم';
  g.items.forEach(i=>{const r=d.querySelector(`[data-i="${i.id}"]`);if(!r)return;r.querySelector('.ck').checked=S.sel.has(i.id);const o=r.querySelector('output');if(o)o.textContent=qty(i);
   const low=AREA[i.unit]&&mn(i)>=pr(i)*qty(i);r.querySelector('.m b').textContent=(low?(qty(i)?'الحد الأدنى ':'يبدأ من '):'')+num(low&&!i.min?pr(i):cost(i))+' ريال'})});
 const c=chosen(),t=sums();const vt=P.vat?'شامل الضريبة':'غير شامل الضريبة',tt=num(t.t)+' ريال';$('#cnt').textContent=c.length?`${c.length} بند، ${vt}`:'لم تختر أي بند بعد';$('#tot').textContent=$('#ft').textContent=tt;$('#ht').textContent=c.length?tt:'';$('#fv').textContent='الإجمالي '+vt;$('#go').disabled=$('#nxt').disabled=!c.length;
 $('#rc').innerHTML=c.length?P.groups.map(g=>{const o=g.items.filter(i=>!i.off&&S.sel.has(i.id));return o.length?`<div><span>${esc(g.name)}</span><span>${num(o.reduce((a,i)=>a+cost(i),0))} ريال</span></div>`:''}).join(''):'<div class="e"><span>لم تختر أي بند بعد. ابدأ من تبويب الخدمات.</span></div>';
 const f={};['name','tel','city','proj','land','built','green'].forEach(k=>f[k]=$('#'+k).value);if(ready)put('mmk-quote2',{f,sel:[...S.sel],qty:S.qty});
}
let ready=0;
const code=()=>{const c=chosen();return ['land','built','green'].map(k=>+$('#'+k).value||0).join('_')+'~'+c.map(i=>i.id+(i.unit!='lump'&&!AREA[i.unit]?'x'+qty(i):'')).join('_')};
function load(q){const[a,b='']=q.split('~');a.split('_').forEach((v,n)=>{const k=['land','built','green'][n];if(k)$('#'+k).value=+v||''});S.sel.clear();b.split('_').forEach(t=>{const[i,n]=t.split('x');S.sel.add(i);if(n)S.qty[i]=Math.max(1,parseInt(n)||1)})}

/* PDF: غلاف، ملخص، تفاصيل، تصور الأرض، ثم الشروط. نبني صفحات A4 ونصورها فيظهر الخط العربي سليمًا على كل جهاز */
async function pdf(){
 const now=new Date,p2=n=>String(n).padStart(2,'0'),dt=d=>`${d.getFullYear()}/${p2(d.getMonth()+1)}/${p2(d.getDate())}`,no=`MMK-${now.getFullYear()}${p2(now.getMonth()+1)}${p2(now.getDate())}-${p2(now.getHours())}${p2(now.getMinutes())}`;
 const end=new Date(now);end.setDate(end.getDate()+(+P.validityDays||0));
 const L=s=>`<bdi dir="ltr">${s}</bdi>`,val=k=>esc($('#'+k).value.trim()),box=$('#pdf'),t=sums(),vt=t.v?'شامل ضريبة القيمة المضافة':'غير شامل ضريبة القيمة المضافة';
 box.innerHTML='';let pg,body;
 const raw=h=>{pg=el('div',h);box.append(pg);body=pg.querySelector('.bd');return pg};
 const page=()=>raw(`<div class="pg"><div class="ph"><div class="wm" dir="ltr">MMK</div><div class="n">عرض سعر ${L(no)}</div></div><div class="bd"></div><div class="ft"><span>${val('proj')||'عرض سعر للخدمات الاستشارية'}</span><span class="pn"></span></div></div>`);
 const fits=()=>body.getBoundingClientRect().bottom<=pg.querySelector('.ft').getBoundingClientRect().top-14;
 /* كل كتلة تبقى متماسكة. وإن لم تتسع تنتقل لصفحة جديدة، ويتكرر فوقها رأس الجدول */
 const add=(h,again)=>{const n=el('div','<div>'+h+'</div>');body.append(n);if(!fits()&&body.children.length>1){n.remove();page();if(again)body.append(el('div','<div>'+again+'</div>'));body.append(n)}return n};
 const secs=P.groups.map(g=>({g,on:g.items.filter(i=>!i.off&&S.sel.has(i.id))})).filter(x=>x.on.length).map((x,n)=>({...x,n:n+1,sum:x.on.reduce((s,i)=>s+cost(i),0)}));
 let C=get('mmk-concept2');if(!(C&&C.img&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(C.img)))C=null;if(C){const im=new Image;im.src=C.img;try{await im.decode()}catch(e){C=null}}
 const info=[['العميل',val('name')],['المشروع',val('proj')],['المدينة',val('city')],['الجوال',val('tel')&&L(val('tel'))]].filter(x=>x[1]);
 /* 1. الغلاف */
 raw(`<div class="pg cv ${C?'':'noi'}">${C?`<div class="im" style="background-image:url(${C.img})"></div>`:''}<div class="wm" dir="ltr">MMK</div><div class="ct"><h1>عرض سعر</h1><div class="s">${val('proj')||'خدمات استشارية معمارية وهندسية'}</div><div class="cg">${[['مقدم إلى',val('name')],['رقم العرض',L(no)],['التاريخ',L(dt(now))],['سارٍ حتى',L(dt(end))]].map(x=>`<div><span>${x[0]}</span>${x[1]}</div>`).join('')}</div></div></div>`);
 /* 2. الملخص */
 page();add('<h1>ملخص العرض</h1>');
 add(`<div class="cl">${info.concat([['مساحة الأرض',$('#land').value],['مساحة البناء',$('#built').value],['مساحة الحدائق',$('#green').value]].filter(x=>+x[1]).map(x=>[x[0],num(x[1])+' م²'])).map(x=>`<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>`);
 const sh='<div class="r3 h'+(secs.length>11?' cm':'')+'"><div>م</div><div>القسم</div><div>البنود</div><div>القيمة (ريال)</div></div>';add(sh);
 secs.forEach(x=>add(`<div class="r3${secs.length>11?' cm':''}"><div>${x.n}</div><div>${esc(x.g.name)}</div><div>${x.on.length}</div><div>${num(x.sum)}</div></div>`,sh));
 add((t.v?`<div class="tl"><span>المجموع قبل الضريبة</span><span>${num(t.s)} ريال</span></div><div class="tl"><span>ضريبة القيمة المضافة ${P.vat}%</span><span>${num(t.v)} ريال</span></div>`:'')+`<div class="tt"><div>الإجمالي<small>${vt}</small></div><b>${num(t.t)} ريال</b></div>`);
 /* 3. التفاصيل */
 page();add('<h1>تفاصيل البنود</h1>');
 const low=i=>AREA[i.unit]&&i.min&&mn(i)>pr(i)*qty(i),hd='<div class="r h"><div>م</div><div>البند</div><div>الكمية</div><div>سعر الوحدة</div><div>الإجمالي</div></div>';
 secs.forEach(x=>{const row=(i,k)=>`<div class="r"><div>${x.n}.${k+1}</div><div>${esc(i.name)}</div><div>${i.unit=='lump'?'مقطوع':num(qty(i))+' '+esc(uname(i))}</div><div>${num(pr(i))}</div><div>${num(cost(i))}${low(i)?' *':''}</div></div>`;
  const foot=`<div class="r sb"><div></div><div>إجمالي القسم</div><div></div><div></div><div>${num(x.sum)}</div></div>`,top=`<div class="gt"><b>${x.n}</b><span>${esc(x.g.name)}</span></div>`,rows=x.on.map(row),again=`<div class="gt"><b>${x.n}</b><span>${esc(x.g.name)} (تابع)</span></div>${hd}`;
  if(rows.length<13){add(top+`<div class="go">المخرجات: ${esc(x.g.out)}</div>`+hd+rows.join('')+foot);return}
  add(top+`<div class="go">المخرجات: ${esc(x.g.out)}</div>`+hd+rows.slice(0,2).join(''));rows.slice(2,-1).forEach(h=>add(h,again));add(rows[rows.length-1]+foot,again)});
 if(chosen().some(low))add('<div class="go" style="margin-top:12px">* طُبّق الحد الأدنى لقيمة البند.</div>');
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

Object.keys(PRE).forEach(k=>{const b=el('div',`<button type="button">${k}</button>`);b.onclick=()=>{S.sel.clear();P.groups.forEach(g=>{const r=PRE[k](g);if(r)g.items.forEach(i=>{if(!i.off&&(r===true||r.includes(i.id)))S.sel.add(i.id)})});upd()};$('#pre').append(b)});
{const b=el('div','<button type="button">مسح الاختيار</button>');b.onclick=()=>{S.sel.clear();upd()};$('#pre').append(b)}
if(EDIT){P.areas=P.areas||{land:10000,built:2268,green:3520};const w=el('div',`<dialog id="mt" aria-labelledby="mth"><h2 id="mth">سعر المتر</h2><p>غيّر الرقم، وكل الأسعار تتوزع عليه مباشرة. عند 100 ترجع الأسعار الأساسية.</p>
<div class="mv"><button type="button" data-s="-5" aria-label="إنقاص 5 ريال">−</button><label><input id="mi" type="number" inputmode="decimal" min="1" step="any" aria-label="سعر المتر بالريال"><span>ريال / م²</span></label><button type="button" data-s="5" aria-label="زيادة 5 ريال">+</button></div>
<div class="rc" id="mp"></div><details><summary><b>المساحات المعتمدة للتسعير</b><span>تعديل</span></summary><div class="fields">${[['land','الأرض'],['built','البناء'],['green','الحدائق']].map(k=>`<label>${k[1]} (م²)<input type="number" inputmode="decimal" min="0" data-a="${k[0]}" value="${P.areas[k[0]]}"></label>`).join('')}</div></details><div class="acts"><button class="btn" type="button" id="mx">تم</button><button class="all" type="button" id="m0">رجوع إلى 100</button></div></dialog>`);
 document.body.append(w);const mi=w.querySelector('#mi');
 const show=()=>{const q={};['land','built','green'].forEach(k=>{q[k]=$('#'+k).value;$('#'+k).value=P.areas[k]});const rows=P.groups.filter(g=>!g.x).map(g=>[g.name,g.items.filter(i=>!i.off).reduce((s,i)=>s+cost(i),0)]);['land','built','green'].forEach(k=>$('#'+k).value=q[k]);
  w.querySelector('#mp').innerHTML=rows.map(x=>`<div><span>${esc(x[0])}</span><span>${num(x[1])}</span></div>`).join('')+`<div class="tl0"><span>البنود الأساسية كاملة</span><span>${num(rows.reduce((s,x)=>s+x[1],0))} ريال</span></div>`};
 const setM=v=>{P.meter=Math.max(1,Math.round((+v||100)*100)/100);save();render();show();$('#mo').textContent=`سعر المتر: ${num(P.meter)} ريال`};
 mi.oninput=()=>+mi.value>0&&setM(mi.value);mi.onchange=()=>mi.value=P.meter;w.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{setM(P.meter+ +b.dataset.s);mi.value=P.meter});
 w.querySelectorAll('[data-a]').forEach(f=>f.onchange=()=>{P.areas[f.dataset.a]=Math.max(0,+f.value||0);area0();save();upd();show()});
 w.querySelector('#m0').onclick=()=>{setM(100);mi.value=100};w.querySelector('#mx').onclick=()=>w.close();
 P.meter=P.meter??100;setTimeout(()=>{$('#mo').textContent=`سعر المتر: ${num(P.meter)} ريال`;$('#mo').onclick=()=>{mi.value=P.meter;show();w.showModal()};$('#mo').click()});
 const s=$('#set');s.hidden=false;s.innerHTML=`<h2>وضع التعديل</h2><p>افتح أي قسم لتغيير السعر أو إضافة بند أو حذفه. التعديل محفوظ على جهازك فقط. ليراه العملاء: انسخ الملف، افتح prices.js على GitHub، الصق المحتوى كاملًا ثم احفظ.</p><button class="btn" type="button" id="mo">سعر المتر</button><div class="fields"><label>مدة سريان العرض (يوم)<input type="number" data-s="validityDays" value="${P.validityDays}"></label><label>الضريبة %<input type="number" data-s="vat" value="${P.vat}"></label></div><button class="btn o" id="cp">نسخ ملف الأسعار</button><a class="btn o" target="_blank" rel="noopener" href="${esc(P.repo)}/edit/main/prices.js">فتح prices.js على GitHub</a><button class="all" id="rs">الرجوع للأسعار المنشورة</button>`;
 s.querySelectorAll('[data-s]').forEach(f=>f.onchange=()=>{P[f.dataset.s]=Math.max(0,+f.value||0);put('mmk-prices',P);render()});
 $('#cp').onclick=async()=>{P.updated=new Date().toISOString().slice(0,10);const t='/* وحدات البنود: lump مقطوع | land م² أرض | built م² بناء | green م² حدائق | أو اسم وحدة */\nwindow.MMK_PRICES = '+JSON.stringify(P,null,1)+';\n';try{await navigator.clipboard.writeText(t);$('#cp').textContent='تم النسخ'}catch(e){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t]));a.download='prices.js';a.click();$('#cp').textContent='تم تنزيل prices.js'}};
 $('#rs').onclick=()=>{try{localStorage.removeItem('mmk-prices')}catch(e){}location.reload()}}
const area0=()=>Object.entries(P.areas||{land:10000,built:2268,green:3520}).forEach(([k,v])=>$('#'+k).value=v);area0();
const old=get('mmk-quote2');if(old){Object.entries(old.f||{}).forEach(([k,v])=>{const e=$('#'+k);if(e)e.value=v});S.sel=new Set(old.sel);S.qty=old.qty||{}}
const h=decodeURIComponent(location.hash);if(h.startsWith('#q=')){load(h.slice(3));$('#msg').hidden=false;$('#msg').textContent='هذه بنود عرض محفوظ محسوبة بالأسعار المنشورة حاليًا. قارن الإجمالي بملف PDF.'}
addEventListener('mmk-concept',e=>{$('#msg').hidden=false;$('#msg').textContent=`تصور الأرض وفيه ${e.detail.names.length} من المرافق سيظهر داخل ملف PDF. اختيار المرافق لا يغيّر الأسعار، فهي محسوبة على المساحات أدناه.`;go('services')});
/* التبويبات */
const TB=['land','services','quote'];
function go(t,keep){document.body.dataset.tab=t;TB.forEach(k=>{const on=k==t;$('#t-'+k).hidden=!on;const b=$('#b-'+k);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});scrollTo(0,0);if(!keep)history.replaceState(null,'','#'+t);dispatchEvent(new CustomEvent('mmk-tab',{detail:t}))}
TB.forEach((k,n)=>{const b=$('#b-'+k);b.onclick=()=>go(k);b.onkeydown=e=>{const d=e.key=='ArrowLeft'?1:e.key=='ArrowRight'?-1:0;if(d){const t=TB[(n+d+3)%3];go(t);$('#b-'+t).focus()}}});
$('#nxt').onclick=()=>go('quote');
addEventListener('hashchange',()=>{const t=location.hash.slice(1);if(TB.includes(t))go(t,1);else if(t.startsWith('q='))location.reload()});
if(h.startsWith('#q='))go('quote',1);else go(TB.includes(h.slice(1))?h.slice(1):EDIT?'services':'land',1);
$('#f').addEventListener('input',upd);render();ready=1;upd();
})();
