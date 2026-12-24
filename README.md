<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>Bureau Services Pro V3</title>
<link rel="manifest" href="manifest.json"><meta name="theme-color" content="#0f766e">
<meta name="claude:search" content="تطبيق لتسيير مكتب خدمات إلكترونية وإدارية: نقطة بيع للخدمات الإلكترونية والإدارية (طباعة، تصوير، سكانر، ملفات إدارية)، دفتر الديون، المصاريف، الزبائن، والمداخيل والأرباح. واجهة عربية بسيطة للهاتف، والأسعار قابلة للتعديل.">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700&display=swap" rel="stylesheet">
<style>
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);--bg:#f4f6fa;--card:#fff;--tx:#1b2430;--mu:#6b7686;--pr:#0f766e;--prt:#fff;--bd:#e1e6ee;--rd:#c2410c;--gn:#15803d}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0f1520;--card:#18212f;--tx:#e8edf5;--mu:#93a0b3;--pr:#2dd4bf;--prt:#06201c;--bd:#2a3547;--rd:#fb923c;--gn:#4ade80}}
:root[data-theme="dark"]{--bg:#0f1520;--card:#18212f;--tx:#e8edf5;--mu:#93a0b3;--pr:#2dd4bf;--prt:#06201c;--bd:#2a3547;--rd:#fb923c;--gn:#4ade80}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--tx);font-family:Tajawal,system-ui,Arial,sans-serif;padding-bottom:76px}
h1{font-size:20px;margin:0;padding:14px 16px 4px}
main{padding:8px 12px;max-width:640px;margin:auto}
.card{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px;margin-bottom:10px}
.row{display:flex;gap:8px;align-items:center}.row>*{flex:1}
.g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.k{font-size:13px;color:var(--mu)}.v{font-size:22px;font-weight:700}
.sv{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:12px 6px;text-align:center;font:inherit;color:var(--tx);cursor:pointer}
.sv b{display:block;color:var(--pr)}
button{font:inherit}
.b{background:var(--pr);color:var(--prt);border:0;border-radius:10px;padding:10px 14px;font-weight:700;cursor:pointer}
.b.s{background:transparent;color:var(--rd);border:1px solid var(--bd)}
input,select,textarea{font:inherit;color:var(--tx);background:var(--bg);border:1px solid var(--bd);border-radius:10px;padding:10px;width:100%;min-width:0}
.it{flex-wrap:wrap;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--bd)}
.it:last-child{border:0}
nav{position:fixed;bottom:0;left:0;right:0;background:var(--card);border-top:1px solid var(--bd);display:flex;overflow-x:auto;padding-bottom:env(safe-area-inset-bottom,0px)}
nav button{flex:1;min-width:64px;background:none;border:0;padding:10px 2px;color:var(--mu);font-size:12px;cursor:pointer}
nav button.on{color:var(--pr);font-weight:700}
nav i{display:block;font-style:normal;font-size:20px}
.gn{color:var(--gn)}.rd{color:var(--rd)}
#t{position:fixed;top:60px;left:50%;transform:translateX(-50%);background:var(--tx);color:var(--bg);padding:8px 16px;border-radius:20px;display:none;z-index:9}
.bar{height:8px;background:var(--pr);border-radius:4px;min-width:2px}
img{max-width:100%}
@media print{
  h1,nav,#t{display:none}
  body.printing-active #v .card:not(.print-target){display:none}
  body.printing-active .print-target .row{display:none}
  body,body.printing-active .print-target{background:#fff;color:#000;border:0}
}
</style>
</head>
<body>
<h1>🖨️ مكتب الخدمات Pro V3</h1>
<main id="v"></main>
<div id="t"></div>
<nav id="nv"></nav>
<script>
const $=s=>document.querySelector(s);
let S=null,toastTimer=null;
try{S=JSON.parse(localStorage.getItem('bs1'))}catch(e){try{localStorage.setItem('bs1_damaged_'+Date.now(),localStorage.getItem('bs1'))}catch(_){}}
S=S||{svc:[
{id:1,n:'طباعة صفحة',p:10},{id:2,n:'طباعة ملوّنة',p:30},{id:3,n:'تصوير نسخة',p:5},{id:4,n:'سكانر',p:20},
{id:5,n:'طباعة صورة',p:50},{id:6,n:'تحميل ملف / وثيقة',p:100},{id:7,n:'سيرة ذاتية CV',p:300},{id:8,n:'تعبئة استمارة',p:200},
{id:9,n:'تجليد',p:150},{id:10,n:'بلاستيك (Plastification)',p:50},{id:11,n:'صور شمسية',p:400},{id:12,n:'تسجيل / موعد عبر الإنترنت',p:300}],
sales:[],exp:[],debts:[],clients:[],inv:[],apt:[]};
function init(){
  S.svc=Array.isArray(S.svc)?S.svc:[];
  S.sales=Array.isArray(S.sales)?S.sales:[];
  S.exp=Array.isArray(S.exp)?S.exp:[];
  S.debts=Array.isArray(S.debts)?S.debts:[];
  S.clients=Array.isArray(S.clients)?S.clients:[];
  S.inv=Array.isArray(S.inv)?S.inv:[];
  S.apt=Array.isArray(S.apt)?S.apt:[];
  S.stock=Array.isArray(S.stock)&&S.stock.length?S.stock:[{id:1,n:'ورق A4 (رزمة)',q:5,m:2},{id:2,n:'حبر أسود',q:2,m:1},{id:3,n:'حبر ملوّن',q:1,m:1},{id:4,n:'أغلفة بلاستيك',q:50,m:10}];
  S.shop=S.shop||'مكتب الخدمات';
  if(!('last' in S))S.last=null;
  S.stu=Array.isArray(S.stu)?S.stu:[];
  S.closes=Array.isArray(S.closes)?S.closes:[];
  S.log=Array.isArray(S.log)?S.log:[];
  const NEW=[['تسجيل / تجديد منحة البطالة ANEM',100],['شراء قسيمة السيارة Vignette (الخدمة)',150],['شراء قسائم الضرائب والطوابع (الخدمة)',100],['بطاقة المقاول الذاتي',500],['تسجيل في NESDA / ANADE',300],['دراسة جدوى Business Plan',3000],['تسجيل إلكتروني (مسابقة، فضاء الأولياء)',150],['طلب بطاقة تعريف / رخصة / تتبع جواز',200],['طلب بطاقة الشفاء',200],['شهادة انتساب / عدم انتساب CNAS-CASNOS',100],['صحيفة السوابق / شهادة الجنسية',200],['وثائق الحالة المدنية (ميلاد، وفاة، زواج)',100],['تصريح بالضياع',150],['فيزا إلكترونية E-Visa',1500],['حجز تذكرة طيران',1000],['بطاقة ذهبية (بريد الجزائر)',300],['فتح حساب CCP / ECCP',300],['إنشاء حساب Gmail',100],['طلب NIF (التعريف الجبائي)',300],['تسجيل سكن AADL / LPA / LPP',300],['مخطط Plan 2D / 3D',3000],['مراسلة / شكوى / فاتورة',200],['دفتر شروط / كشف كمي وتقديري',2500],['بحث مدرسي أو جامعي',800],['إعداد مذكرة تخرج',5000],['تنسيق مذكرة',1500],['طباعة مذكرة + تجليد',800],['تسجيل ONEFD (مراسلة)',500],['تسجيل مركز المقاولاتية CDE',300],['عرض تقديمي PowerPoint / PMI',1000],['عرض BMC Deck',1500],['تصميم إعلان',800],['تصميم بطاقة أعمال',500],['تصميم دعوة أفراح / مناسبات',500],['تصميم منشور Flyer',600],['تصميم ملصق / ستيكر',500],['تصميم مخصص حسب الطلب',1000],['طباعة على ورق خاص (صور / كرتون)',50],['تنسيق وإعداد ملفات',300],['CV احترافي بعدة لغات',500],['صور جوية Google Earth',200],['تسجيل الحج / CONSTAT',300],['استخراج دروس / فروض / اختبارات',100],['استدعاء مسابقة توظيف',100],['تسجيل البكالوريا / الشهادة',300]];
  if(!S.v2){NEW.forEach((x,i)=>{if(!S.svc.some(s=>s.n==x[0]))S.svc.push({id:1000+i,n:x[0],p:x[1]})});S.v2=1}
  if(!S.v3){[['طباعة دروس (للصفحة)',5],['نسخة امتحان / موضوع سابق',20],['ملخص درس جاهز',100],['حل تمارين / امتحان (إعداد)',300],['مراجعة وتصحيح مذكرة',1000],['تلخيص بحث',500]].forEach((x,i)=>{if(!S.svc.some(s=>s.n==x[0]))S.svc.push({id:2000+i,n:x[0],p:x[1]})});S.v3=1}
  if(!S.v4){[['كتابة وطباعة استمارة / تصريح / طلب',100]].forEach((x,i)=>{if(!S.svc.some(s=>s.n==x[0]))S.svc.push({id:3000+i,n:x[0],p:x[1]})});S.v4=1}
}
const save=()=>{try{localStorage.setItem('bs1',JSON.stringify(S));return true}catch(e){toast('تعذر حفظ البيانات؛ تحقق من مساحة المتصفح');return false}};
init();delete S.pcs;delete S.rate;save();

let tab='home',cart={},role='admin',unl=false,aq='',ac='',af='',at='',sel=null,scan=null,pages=[],fi=0,fout='',pend=null;
const CATS=['الكل','طباعة','إدارية','طلبة','تصميم','مقاولاتية'];
let pcat='الكل';

const pad2=n=>String(n).padStart(2,'0');
const day=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())};
const fm=n=>Math.round(n).toLocaleString('en-US')+' دج';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sum=a=>a.reduce((x,y)=>x+y,0);

function toast(m){
  const t=$('#t');
  t.textContent=m;
  t.style.display='block';
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{t.style.display='none'},1800);
}
function printEl(selector){
  document.querySelectorAll('.print-target').forEach(el=>el.classList.remove('print-target'));
  const el=$(selector);
  if(el)el.classList.add('print-target');
  document.body.classList.add('printing-active');
  window.print();
  setTimeout(()=>{document.body.classList.remove('printing-active');if(el)el.classList.remove('print-target')},400);
}

const TABS=[['home','📊','الرئيسية'],['pos','🧾','بيع'],['files','📁','الملفات'],['inv','📄','الفواتير'],['arch','🗄️','الأرشيف'],['set','⚙️','الإعدادات']];
function go(t){tab=t;render()}
function render(){
  if(S.pin&&!unl){$('#nv').innerHTML='';$('#v').innerHTML=lockUI();return}
  if(role=='worker'&&tab=='set')tab='home';
  $('#nv').innerHTML=TABS.filter(x=>role!='worker'||x[0]!='set').map(x=>`<button class="${x[0]==tab?'on':''}" onclick="go('${x[0]}')"><i>${x[1]}</i>${x[2]}</button>`).join('');
  $('#v').innerHTML=({home,pos,debt,clients,exp,frm,stu,files,set,inv,arch})[tab]();
  if(tab=='arch')loadArch();
}

function home(){
  const d=day(Date.now());
  const rev=sum(S.sales.filter(s=>day(s.t)==d).map(s=>s.p));
  const ex=sum(S.exp.filter(s=>day(s.t)==d).map(s=>s.a));
  const dt=sum(S.debts.map(x=>x.amt)),ck=sum(S.sales.filter(s=>day(s.t)==d).map(s=>s.k||0));
  const days=[];
  for(let i=6;i>=0;i--){const t=Date.now()-i*864e5;days.push([new Date(t).toLocaleDateString('ar-DZ',{weekday:'short'}),sum(S.sales.filter(s=>day(s.t)==day(t)).map(s=>s.p))])}
  const mx=Math.max(1,...days.map(x=>x[1]));
  return statsCard()+alertsCard()+quick()+bkWarn()+lowStock()+`<div class="g"><div class="card"><div class="k">مداخيل اليوم</div><div class="v gn">${fm(rev)}</div></div>
  <div class="card"><div class="k">مصاريف اليوم</div><div class="v rd">${fm(ex)}</div></div>
  <div class="card" ${role=='worker'?'hidden':''}><div class="k">الربح الصافي</div><div class="v">${fm(rev-ex-ck)}</div></div>
  <div class="card"><div class="k">ديون الزبائن</div><div class="v">${fm(dt)}</div></div></div>
  <div class="card"><b>آخر 7 أيام</b>${days.map(x=>`<div class="it"><span style="width:50px">${esc(x[0])}</span><div style="flex:1"><div class="bar" style="width:${x[1]/mx*100}%"></div></div><span class="k">${fm(x[1])}</span></div>`).join('')}</div>
  ${role=='worker'?'':serviceProfit()}${closeCard()}${role=='worker'?'':months()}<div class="card"><b>آخر العمليات</b>${S.sales.slice(0,15).map(s=>`<div class="it"><span>${esc(s.l)}<div class="k">${new Date(s.t).toLocaleTimeString('ar-DZ',{hour:'2-digit',minute:'2-digit'})}</div></span><span class="row" style="flex:none"><b>${fm(s.p)}</b><button class="b s" onclick="delSale(${s.t})">✕</button></span></div>`).join('')||'<div class="k">لا توجد عمليات بعد</div>'}</div>`;
}
function tot(){return sum(S.svc.map(s=>(cart[s.id]||0)*s.p))}
function pos(){
  const t=tot();
  const items=S.svc.filter(s=>cart[s.id]);
  return rcpt()+`<input placeholder="🔍 ابحث عن خدمة" oninput="fq(this.value)" style="margin-bottom:8px"><div class="row" style="overflow-x:auto;margin-bottom:8px">${CATS.map(c=>`<button class="b ${pcat==c?'':'s'}" style="flex:none;padding:6px 12px;${pcat==c?'':'color:var(--tx)'}" onclick="pcat='${c}';render()">${c}</button>`).join('')}</div><div class="g">${S.svc.filter(s=>pcat=='الكل'||cat(s.n)==pcat).map(s=>`<button class="sv" onclick="add(${s.id},1)">${esc(s.n)}<b>${s.p} دج</b></button>`).join('')}</div>
  <div class="card" style="margin-top:10px"><b>السلة</b>
  ${items.map(s=>`<div class="it"><span>${esc(s.n)}</span><span class="row" style="flex:none"><button class="b s" onclick="add(${s.id},-1)">−</button><b>${cart[s.id]}</b><button class="b" onclick="add(${s.id},1)">+</button></span></div>`).join('')||'<div class="k">اضغط على خدمة لإضافتها</div>'}
  <div class="it"><b>المجموع</b><b class="v">${fm(t)}</b></div>
  <div class="row" style="margin-top:6px"><input id="paid" type="number" inputmode="numeric" oninput="chg()" placeholder="المبلغ الذي أعطاه الزبون"><input id="cust" placeholder="اسم الزبون (للدين)"></div>
  <div id="chg" class="k" style="margin-top:6px"></div><div class="row" style="margin-top:8px"><button class="b" onclick="fin()">✔ تأكيد البيع</button><button class="b s" onclick="cart={};render()">إفراغ</button></div></div>`;
}
function add(id,n){cart[id]=Math.max(0,(cart[id]||0)+n);if(!cart[id])delete cart[id];render()}
function fin(){
  const t=tot();if(!t){toast('السلة فارغة');return}
  const pv=$('#paid').value;const entered=pv===''?t:Number(pv);if(!Number.isFinite(entered)||entered<0){toast('أدخل مبلغاً صحيحاً');return}
  const p=Math.min(t,entered);
  const l=S.svc.filter(s=>cart[s.id]).map(s=>s.n+(cart[s.id]>1?' ×'+cart[s.id]:'')).join('، ');
  const customer=$('#cust').value.trim()||'بدون اسم';const sid=Date.now();
  if(p<t)S.debts.push({sid,id:sid,name:customer,amt:+(t-p).toFixed(2),note:l});
  const lineItems=S.svc.filter(s=>cart[s.id]).map(s=>({id:s.id,n:s.n,q:cart[s.id],price:s.p,cost:s.k||0,total:cart[s.id]*s.p}));
  const no=nextNo();
  S.inv.unshift({no,t:sid,c:customer,it:lineItems.map(x=>[x.n,x.q,x.price]),tot:t,p});
  S.sales.unshift({no,t:sid,l,p,k:sum(lineItems.map(x=>x.q*x.cost)),items:lineItems,client:customer});
  S.last={t:Date.now(),it:lineItems.map(x=>[x.n,x.q,x.price]),tot:t,p,c:customer};
  if(customer!=='بدون اسم'&&!S.clients.some(x=>x.name===customer))S.clients.push({name:customer,phone:''});
  S.svc.filter(s=>cart[s.id]&&s.s).forEach(s=>{const x=S.stock.find(z=>z.id==s.s);if(x)x.q=Math.max(0,+(x.q-cart[s.id]*(s.u||1)).toFixed(2))});
  cart={};save();toast(pv!==''&&Number(pv)>t?'الباقي للزبون: '+fm(Number(pv)-t):p<t?'تم البيع وتسجيل الدين':'تم البيع ✔');render();
}
function debt(){
  return `<div class="card"><b>ديون الزبائن: ${fm(sum(S.debts.map(x=>x.amt)))}</b>
  ${S.debts.map(x=>`<div class="it"><span>${esc(x.name)}<div class="k">${new Date(x.id).toLocaleDateString('ar-DZ')} · ${esc(x.note||'')}</div></span><span class="row" style="flex:none;flex-wrap:wrap"><b>${fm(x.amt)}</b><button class="b" onclick="payPart(${x.id})">تسديد جزئي/كامل</button><button class="b s" onclick="delDebt(${x.id})">✕</button></span></div>`).join('')||'<div class="k">لا توجد ديون 👍</div>'}</div>`;
}
function payPart(id){const x=S.debts.find(d=>d.id==id);if(!x)return;const v=prompt('المبلغ المراد تسديده (المتبقي '+x.amt+' دج):',x.amt);if(v===null)return;const a=Number(v);if(!Number.isFinite(a)||a<=0||a>x.amt){toast('أدخل مبلغاً صحيحاً لا يتجاوز الدين');return}S.sales.unshift({no:mkInv(x.name,'تسديد دين',a),t:Date.now(),l:'تسديد دين: '+x.name,p:a,k:0,client:x.name});x.amt=+(x.amt-a).toFixed(2);if(x.amt<=0)S.debts=S.debts.filter(d=>d.id!=id);save();toast('تم تسجيل التسديد ✔');render()}
function clients(){const names=[...new Set([...S.sales.map(x=>x.client),...S.debts.map(x=>x.name),...S.clients.map(x=>x.name)])].filter(n=>n&&n!=='بدون اسم');return `<div class="card"><b>👥 سجل الزبائن</b><div class="k">عدد الزبائن المسجلين: ${names.length}</div><div class="row" style="margin-top:8px"><input id="cln" placeholder="اسم الزبون"><input id="clp" placeholder="رقم الهاتف"></div><button class="b" style="width:100%;margin-top:8px" onclick="addClient()">+ إضافة زبون</button></div>${names.map(n=>{const c=S.clients.find(x=>x.name===n)||{},spent=sum(S.sales.filter(x=>x.client===n).map(x=>x.p)),due=sum(S.debts.filter(x=>x.name===n).map(x=>x.amt));return `<div class="card"><b>${esc(n)}</b><div class="k">${esc(c.phone||'لا يوجد رقم هاتف')}</div><div class="it"><span>المدفوعات المسجلة</span><b>${fm(spent)}</b></div><div class="it"><span>الدين المتبقي</span><b class="${due?'rd':'gn'}">${fm(due)}</b></div></div>`}).join('')||'<div class="card k">لا يوجد زبائن بعد. يمكنك إضافتهم من هنا أو تسجيل الاسم عند البيع.</div>'}`}
function addClient(){const n=$('#cln').value.trim(),phone=$('#clp').value.trim();if(!n){toast('اكتب اسم الزبون');return}const old=S.clients.find(x=>x.name===n);if(old)old.phone=phone;else S.clients.push({name:n,phone});save();render()}
function exp(){
  return `<div class="card"><div class="row"><input id="en" placeholder="البيان (ورق، حبر، كهرباء…)"><input id="ea" type="number" inputmode="numeric" placeholder="المبلغ"></div><button class="b" style="margin-top:8px;width:100%" onclick="addExp()">+ إضافة مصروف</button></div>
  <div class="card"><b>مصاريف اليوم</b>${S.exp.filter(e=>day(e.t)==day(Date.now())).map(e=>`<div class="it"><span>${esc(e.n)}</span><span class="row" style="flex:none"><b class="rd">${fm(e.a)}</b><button class="b s" onclick="delExp(${e.t})">✕</button></span></div>`).join('')||'<div class="k">لا توجد مصاريف</div>'}</div>`+stockCard();
}
function addExp(){const n=$('#en').value.trim(),a=Number($('#ea').value);if(!n||!Number.isFinite(a)||a<=0){toast('أدخل البيان ومبلغاً أكبر من صفر');return}S.exp.unshift({t:Date.now(),n,a});save();render()}
function set(){
  return shopCard()+infoCard()+fullCard()+pinCard()+backup()+logCard()+exportCard()+`<div class="card"><b>الخدمات والأسعار</b>${S.svc.map(s=>`<div class="it"><input value="${esc(s.n)}" onchange="upd(${s.id},'n',this.value)"><input type="number" style="width:80px;flex:none" value="${s.p}" onchange="upd(${s.id},'p',Number(this.value)||0)"><button class="b s" style="flex:none" onclick="del(${s.id})">✕</button><div class="row" style="width:100%;margin-top:6px"><span class="k" style="flex:none">يخصم من:</span><select style="padding:8px" onchange="upd(${s.id},'s',Number(this.value)||0)"><option value="0">— لا شيء —</option>${S.stock.map(z=>`<option value="${z.id}" ${s.s==z.id?'selected':''}>${esc(z.n)}</option>`).join('')}</select><input type="number" step="any" style="width:70px;flex:none" value="${s.u||1}" onchange="upd(${s.id},'u',Number(this.value)||1)"><input type="number" step="any" title="تكلفة الوحدة" placeholder="تكلفة" style="width:70px;flex:none" value="${s.k||''}" onchange="upd(${s.id},'k',Number(this.value)||0)"></div></div>`).join('')}
  <div class="row" style="margin-top:8px"><input id="nn" placeholder="خدمة جديدة"><input id="np" type="number" placeholder="السعر"></div><button class="b" style="margin-top:8px;width:100%" onclick="addSv()">+ إضافة خدمة</button></div>`;
}
function upd(id,k,v){const s=S.svc.find(x=>x.id==id);if(!s)return;if(k==='p'&&(!Number.isFinite(v)||v<0)){toast('السعر غير صحيح');render();return}if(k==='n'&&!String(v).trim()){toast('اسم الخدمة لا يمكن أن يكون فارغاً');render();return}s[k]=v;save()}
function del(id){S.svc=S.svc.filter(x=>x.id!=id);delete cart[id];save();render()}
function addSv(){const n=$('#nn').value.trim(),p=Number($('#np').value);if(!n||!Number.isFinite(p)||p<0){toast('أدخل اسم الخدمة وسعراً صحيحاً');return}S.svc.push({id:Date.now(),n,p});save();render()}

const FL=[
{n:'🌐 بوابة DZDS الرسمية (Dzair Digital Services)',u:[['dzds.dz','https://dzds.dz'],['الحالة المدنية / 12S','https://demande12s.interieur.gov.dz']],d:['شهادة الميلاد والزواج والوفاة','صحيفة السوابق العدلية (portail.mjustice.dz)','شهادة الجنسية','شهادة الانتساب CNAS / CASNOS','شهادة NIF','مستخرج الجدول وشهادة عدم الخضوع للضريبة','الحساب يحتاج رقم هاتف لتلقي رمز SMS','⚠️ dzds.dz هو العنوان الوحيد الرسمي، احذر المواقع المقلّدة .com / .online']},
{n:'📅 مواعيد قريبة',u:[['bac.onec.dz','https://bac.onec.dz'],['bem.onec.dz','https://bem.onec.dz']],d:['تسجيل الأحرار BEM وBAC 2027: من 4 جانفي إلى 2 فيفري 2027 (حسب إعلان الوزارة، تأكد قبل التسجيل)','التسجيل إلكتروني بدون ملف ورقي','حقوق التسجيل تُدفع بالبطاقة الذهبية']},
{n:'🛂 جواز السفر البيومتري',u:[['التسجيل المسبق','https://passeport.interieur.gov.dz'],['شهادة الميلاد 12S','https://demande12s.interieur.gov.dz']],d:['استمارة الطلب مملوءة ومطبوعة','صورتان شمسيتان بيومتريتان','شهادة ميلاد 12S','شهادة إقامة','بطاقة التعريف + نسخة','الجواز القديم (في حالة التجديد)','وصل دفع الطابع']},
{n:'🪪 بطاقة التعريف البيومترية CNIBE',u:[['موقع وزارة الداخلية','https://passeport.interieur.gov.dz']],d:['جواز سفر بيومتري ساري (شرط أساسي)','رقم التعريف الوطني (تحت الصورة في الجواز)','رقم الجواز','تسليم البطاقة القديمة عند السحب']},
{n:'📄 شهادة الميلاد 12S',u:[['طلب شهادة 12S','https://demande12s.interieur.gov.dz']],d:['الاسم واللقب وتاريخ الميلاد','اسم الأب والأم','بلدية مكان الميلاد','بطاقة تعريف أو جواز عند السحب']},
{n:'💼 تسجيل طالب شغل ومنحة البطالة',u:[['التسجيل (وسيط)','https://wassitonline.anem.dz'],['منحة البطالة','https://minha.anem.dz']],d:['رقم التعريف الوطني','بطاقة التعريف','بريد إلكتروني ورقم هاتف','الشهادات والدبلومات (مسح ضوئي)','رقم طالب الشغل','تجديد التسجيل دوريا (حسب الوكالة)']},
{n:'📝 ملف توظيف',u:[['صحيفة السوابق / الجنسية','https://portail.mjustice.dz'],['بوابة DZDS الرسمية','https://dzds.dz']],d:['سيرة ذاتية CV','طلب خطي','نسخة بطاقة التعريف','نسخ الشهادات والدبلومات','شهادات العمل السابقة','شهادة ميلاد وشهادة إقامة','صور شمسية','صحيفة السوابق العدلية رقم 3','وضعية الخدمة الوطنية (للذكور)']},
{n:'🏥 الضمان الاجتماعي CNAS',u:[['الهناء (خدمات المؤمَّن)','https://elhanaa.cnas.dz'],['الموقع الرسمي','https://www.cnas.dz']],d:['بطاقة التعريف الوطنية','رقم الضمان الاجتماعي','شهادة عمل أو تصريح بالانتساب','شهادة ميلاد','الدفتر العائلي (لذوي الحقوق)','شهادة مدرسية للأبناء','صور شمسية']},
{n:'🧾 الضمان لغير الأجراء CASNOS',u:[['الموقع الرسمي','https://www.casnos.com.dz'],['Damancom (التصريح والشهادات)','https://damancom.casnos.dz']],d:['بطاقة التعريف','السجل التجاري أو بطاقة حرفي','شهادة ميلاد','صور شمسية','شهادة الإقامة']},
{n:'🎓 تسجيل البكالوريا والشهادة المتوسطة',u:[['البكالوريا (للأحرار)','https://bac.onec.dz'],['الشهادة المتوسطة (للأحرار)','https://bem.onec.dz']],d:['شهادة ميلاد','صور شمسية','بطاقة التعريف أو الدفتر العائلي','كشف النقاط','بريد إلكتروني ورقم هاتف']},
{n:'🏫 التسجيل الجامعي',u:[['منصة بروغرس (التسجيل الجامعي)','https://progres.mesrs.dz/webetu/']],d:['شهادة البكالوريا','كشف النقاط','رقم التسجيل والرمز السري','شهادة ميلاد','بطاقة التعريف','صور شمسية']},
{n:'🏪 السجل التجاري والجباية',u:[['السجل التجاري (سجلكوم)','https://sidjilcom.cnrc.dz'],['الجباية و NIF (DZDS)','https://dzds.dz']],d:['بطاقة التعريف','شهادة ميلاد','عقد إيجار أو ملكية المحل','صحيفة السوابق العدلية','صور شمسية','رقم التعريف الجبائي NIF']},
{n:'🚀 دعم الشباب ANADE / ANGEM',u:[['NESDA (ANADE سابقاً)','https://www.nesda.dz'],['ANGEM (قد يتعذر فتحه أحياناً)','https://www.angem.dz']],d:['بطاقة التعريف','شهادة ميلاد','شهادة إقامة','الشهادات أو شهادة التكوين','دراسة أو وصف المشروع','فواتير شكلية للتجهيزات','صور شمسية']},
{n:'📮 حساب بريدي CCP',u:[['ECCP (الحساب البريدي)','https://eccp.poste.dz'],['فتح CCP أونلاين','https://ccpnet.poste.dz']],d:['بطاقة التعريف','شهادة ميلاد','شهادة إقامة','صور شمسية','مبلغ الفتح']},
{n:'🪪 بطاقة المقاول الذاتي',u:[],d:['بطاقة التعريف الوطنية','شهادة ميلاد','شهادة إقامة','صور شمسية','وصف النشاط','عقد إيجار أو شهادة مقر (إن وجد)','رقم الهاتف والبريد']},
{n:'🏠 تسجيل السكن AADL / LPA',u:[['AADL (لمن سجّل في AADL 3)','https://www.aadl.dz']],d:['بطاقة التعريف','رقم التعريف الوطني','شهادة ميلاد','كشف الراتب أو شهادة الدخل','رقم الهاتف والبريد','الوثائق حسب إعلان الصيغة']},
{n:'✈️ فيزا إلكترونية / تذكرة طيران',u:[],d:['جواز سفر ساري','صورة شخصية رقمية','بريد إلكتروني','بطاقة دفع (ذهبية أو بنكية)','حجز الفندق أو دعوة','تأمين السفر (إن طُلب)','برنامج الرحلة']},
{n:'📃 شهادة الانتساب وعدم الانتساب',u:[['CNAS (الهناء)','https://elhanaa.cnas.dz'],['CASNOS (Damancom)','https://damancom.casnos.dz']],d:['بطاقة التعريف','رقم الضمان الاجتماعي','شهادة ميلاد','طلب خطي']},
{n:'⚠️ تصريح بالضياع',u:[],d:['نوع الوثيقة الضائعة','بطاقة التعريف','تاريخ ومكان الضياع','رقم الوثيقة إن وُجد','نسخة قديمة منها إن وُجدت']},
{n:'📊 دراسة جدوى / Business Plan',u:[],d:['فكرة المشروع','رأس المال المتاح','الأسعار والتكاليف','السوق والمنافسين','المعلومات الشخصية لصاحب المشروع','الغرض (بنك، ANADE، تمويل...)']},
{n:'🎓 مذكرة تخرج: قائمة التسليم',u:[],d:['الغلاف وصفحة العنوان','الإهداء والشكر','الفهرس','قائمة الجداول والأشكال','المقدمة والإشكالية','الفصل النظري','الفصل التطبيقي','الخاتمة','قائمة المراجع','الملاحق','الطباعة والتجليد']},
{n:'📝 دروس وامتحانات',u:[],d:['المستوى والمادة','الموضوع أو السنة','الحل النموذجي','التنسيق والمراجعة','عدد النسخ والطباعة']}
];

function ask(k,fn){if(role=='worker'){toast('الحذف للمدير فقط');return}if(pend===k){pend=null;fn()}else{pend=k;toast('اضغط مرة أخرى للتأكيد');setTimeout(()=>{if(pend===k)pend=null},3000)}}
function delSale(t){ask('s'+t,()=>{const x=S.sales.find(s=>s.t==t);if(x)logA('حذف بيع: '+x.l+' ('+fm(x.p)+')');if(x&&x.no){const v=S.inv.find(z=>z.no==x.no);if(v)v.void=true}if(x&&x.items){x.items.forEach(i=>{const v=S.svc.find(z=>z.id==i.id);const k=v&&S.stock.find(z=>z.id==v.s);if(k)k.q=+(k.q+i.q*(v.u||1)).toFixed(2)});S.debts=S.debts.filter(d=>d.sid!=t)}S.sales=S.sales.filter(s=>s.t!=t);save();render()})}
function delExp(t){ask('e'+t,()=>{const x=S.exp.find(s=>s.t==t);if(x)logA('حذف مصروف: '+x.n+' ('+fm(x.a)+')');S.exp=S.exp.filter(s=>s.t!=t);save();render()})}
function delDebt(id){ask('d'+id,()=>{const x=S.debts.find(s=>s.id==id);if(x)logA('حذف دين: '+x.name+' ('+fm(x.amt)+')');S.debts=S.debts.filter(s=>s.id!=id);save();render()})}
function delStk(id){ask('k'+id,()=>{S.stock=S.stock.filter(s=>s.id!=id);save();render()})}
function serviceProfit(){const m={};S.sales.forEach(x=>(x.items||[]).forEach(i=>{const z=m[i.n]||(m[i.n]={q:0,r:0,c:0});z.q+=i.q;z.r+=i.total;z.c+=i.q*i.cost}));const a=Object.entries(m).sort((x,y)=>(y[1].r-y[1].c)-(x[1].r-x[1].c)).slice(0,8);return `<div class="card"><b>📈 ربحية الخدمات</b>${a.map(([n,x])=>`<div class="it"><span>${esc(n)}<div class="k">${x.q} عملية/وحدة · مبيعات ${fm(x.r)}</div></span><b class="${x.r-x.c<0?'rd':'gn'}">${fm(x.r-x.c)}</b></div>`).join('')||'<div class="k">تظهر النتائج بعد تسجيل مبيعات جديدة.</div>'}</div>`}
function months(){
  const m={},ky=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad2(d.getMonth()+1)};
  S.sales.forEach(s=>{(m[ky(s.t)]=m[ky(s.t)]||{r:0,e:0}).r+=s.p});
  S.exp.forEach(s=>{(m[ky(s.t)]=m[ky(s.t)]||{r:0,e:0}).e+=s.a});
  const ks=Object.keys(m).sort().reverse().slice(0,6);
  return `<div class="card"><b>التقرير الشهري</b>${ks.map(k=>`<div class="it"><span>${k}</span><span class="k">دخل ${fm(m[k].r)} · مصروف ${fm(m[k].e)}</span><b class="${m[k].r-m[k].e<0?'rd':'gn'}">${fm(m[k].r-m[k].e)}</b></div>`).join('')||'<div class="k">لا توجد بيانات بعد</div>'}</div>`;
}
function lowStock(){const l=S.stock.filter(x=>x.q<=x.m);return l.length?`<div class="card rd">⚠️ مخزون منخفض: ${l.map(x=>esc(x.n)).join('، ')}</div>`:''}
function stockCard(){return `<div class="card"><b>المخزون</b>${S.stock.map(x=>`<div class="it"><span class="${x.q<=x.m?'rd':''}"><input value="${esc(x.n)}" style="min-width:120px" onchange="setStk(${x.id},'n',this.value)"><div class="k">الحد الأدنى <input type="number" step="any" style="width:60px;display:inline-block;padding:4px" value="${x.m}" onchange="setStk(${x.id},'m',this.value)"></div></span><span class="row" style="flex:none"><button class="b s" onclick="stk(${x.id},-1)">−</button><input type="number" step="any" value="${x.q}" style="width:70px;flex:none" onchange="setStk(${x.id},'q',this.value)"><button class="b" onclick="stk(${x.id},1)">+</button><button class="b s" onclick="delStk(${x.id})">✕</button></span></div>`).join('')}<div class="row" style="margin-top:8px"><input id="sn" placeholder="مادة جديدة"><input id="sq" type="number" placeholder="الكمية"><input id="sm" type="number" placeholder="الحد الأدنى"></div><button class="b" style="margin-top:8px;width:100%" onclick="addStk()">+ إضافة مادة</button></div>`}
function stk(id,n){const x=S.stock.find(s=>s.id==id);if(x){x.q=Math.max(0,+(x.q+n).toFixed(2));save();render()}}
function addStk(){const n=$('#sn').value.trim(),q=Number($('#sq').value)||0,m=Number($('#sm').value)||1;if(!n||q<0||m<0){toast('تحقق من اسم المادة والكميات');return}S.stock.push({id:Date.now(),n,q,m});save();render()}
function rcpt(){const r=S.last;if(!r)return '';return `<div class="card rc-box" id="rc-pos"><b>🧾 وصل — ${esc(S.shop)}</b><div class="k">${new Date(r.t).toLocaleString('ar-DZ')}${r.c?' · '+esc(r.c):''}</div>${r.it.map(i=>`<div class="it"><span>${esc(i[0])} ×${i[1]}</span><b>${fm(i[1]*i[2])}</b></div>`).join('')}<div class="it"><b>المجموع</b><b>${fm(r.tot)}</b></div><div class="it"><span>المدفوع</span><b>${fm(r.p)}</b></div>${r.tot>r.p?`<div class="it rd"><span>المتبقي</span><b>${fm(r.tot-r.p)}</b></div>`:''}<div class="row" style="margin-top:8px"><button class="b" onclick="printEl('#rc-pos')">🖨 طباعة</button><button class="b s" onclick="S.last=null;save();render()">إخفاء</button></div></div>`}
function shopCard(){return `<div class="card"><b>اسم المكتب (يظهر في الوصل)</b><input value="${esc(S.shop)}" onchange="S.shop=this.value.trim()||'مكتب الخدمات';save()"></div>`}
function exportCard(){return `<div class="card"><b>📤 تصدير البيانات</b><div class="k">تنزيل المبيعات والمصاريف والديون والخدمات بصيغة CSV لفتحها في Excel.</div><button class="b" style="width:100%;margin-top:8px" onclick="exportCSV()">تنزيل تقرير CSV</button></div>`}
function exportCSV(){const rows=[['النوع','التاريخ','البيان','الزبون','المبلغ','التكلفة']];S.sales.forEach(x=>rows.push(['بيع',new Date(x.t).toLocaleString('ar-DZ'),x.l,x.client||'',x.p,x.k||0]));S.exp.forEach(x=>rows.push(['مصروف',new Date(x.t).toLocaleString('ar-DZ'),x.n,'',x.a,0]));S.debts.forEach(x=>rows.push(['دين متبقٍ',new Date(x.id).toLocaleString('ar-DZ'),x.note||'',x.name,x.amt,0]));const csv='\ufeff'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(';')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Bureau-Services-Report.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('تم تجهيز التقرير ✔')}
function backup(){const ta='margin-top:6px';return `<div class="card"><b>نسخة احتياطية</b><div class="k">انسخ النص واحفظه في الملاحظات أو أرسله لنفسك. للاسترجاع الصقه في الخانة الثانية.</div><textarea id="bk" readonly rows="3" style="${ta}">${esc(JSON.stringify(S))}</textarea><button class="b" style="margin:6px 0;width:100%" onclick="cp()">📋 نسخ</button><textarea id="bi" rows="3" placeholder="الصق النسخة هنا" style="${ta}"></textarea><button class="b s" style="width:100%;margin-top:6px" onclick="restore()">استرجاع البيانات</button></div>`}
function cp(){S.lastBk=Date.now();save();const t=$('#bk');t.select();try{navigator.clipboard.writeText(t.value);toast('تم النسخ ✔')}catch(e){toast('حدد النص وانسخه يدوياً')}}
function restore(){try{const d=JSON.parse($('#bi').value);if(!d||!Array.isArray(d.svc)||!Array.isArray(d.sales)||!Array.isArray(d.exp)||!Array.isArray(d.debts))throw 0;S={...d,clients:Array.isArray(d.clients)?d.clients:[]};init();save();toast('تم الاسترجاع ✔');render()}catch(e){toast('النسخة غير صالحة أو ناقصة')}}
function chg(){const v=$('#paid').value,e=$('#chg');if(v===''){e.textContent='';return}const d=Number(v)-tot();e.innerHTML=d>0?'💵 الباقي للزبون: <b>'+fm(d)+'</b>':d<0?'⚠️ يبقى دين: <b>'+fm(-d)+'</b>':'✔ مدفوع كاملاً'}
function setStk(id,k,v){const x=S.stock.find(s=>s.id==id);if(!x)return;if(k==='n'&&!String(v).trim()){toast('اسم المادة لا يمكن أن يكون فارغاً');render();return}const n=Number(v);if(k!=='n'&&(!Number.isFinite(n)||n<0)){toast('أدخل كمية صحيحة غير سالبة');render();return}x[k]=k==='n'?v:n;save();render()}
function fq(v){const q=v.trim();document.querySelectorAll('.sv').forEach(b=>{b.style.display=!q||b.textContent.includes(q)?'':'none'})}

const STT=['جديد','قيد الإنجاز','جاهز','سُلِّم'],STY=['مذكرة تخرج','بحث','تنسيق مذكرة','طباعة وتجليد','دروس / ملخصات','امتحانات','عرض تقديمي','أخرى'];
function stu(){
  const act=S.stu.filter(x=>x.st<3).sort((a,b)=>(a.dl||'9999').localeCompare(b.dl||'9999')),dn=S.stu.filter(x=>x.st==3).reverse();
  const rem=sum(S.stu.map(x=>x.pr-x.dp)),td=day(Date.now());
  const card=x=>{const r=x.pr-x.dp,late=x.st<3&&x.dl&&x.dl<td;return `<div class="card"><div class="row"><b>${esc(x.n)}</b><span class="k" style="text-align:left">${STT[x.st]}</span></div><div class="k">${esc(x.t)}${x.ti?' · '+esc(x.ti):''}</div>${x.dl?`<div class="k ${late?'rd':''}">📅 ${esc(x.dl)}${late?' (متأخر)':''}</div>`:''}<div class="it"><span>السعر ${fm(x.pr)} · مدفوع ${fm(x.dp)}</span><b class="${r>0?'rd':'gn'}">${r>0?'متبقي '+fm(r):'خالص'}</b></div><div class="row" style="flex-wrap:wrap;margin-top:6px">${x.st<3?`<button class="b" onclick="stuNext(${x.id})">→ ${STT[x.st+1]}</button>`:''}${r>0?`<button class="b" onclick="stuPay(${x.id})">💰 تحصيل ${fm(r)}</button>`:''}<button class="b s" style="flex:none" onclick="stuDel(${x.id})">✕</button></div></div>`};
  return `<div class="g"><div class="card"><div class="k">طلبات جارية</div><div class="v">${act.length}</div></div><div class="card"><div class="k">مبالغ متبقية</div><div class="v rd">${fm(rem)}</div></div></div><div class="card"><b>طلب جديد</b><input id="sn1" placeholder="اسم الطالب" style="margin-top:6px"><select id="st1" style="margin-top:6px">${STY.map(t=>`<option>${esc(t)}</option>`).join('')}</select><input id="sti" placeholder="العنوان / الموضوع (اختياري)" style="margin-top:6px"><input id="sdl" type="date" style="margin-top:6px"><div class="row" style="margin-top:6px"><input id="spr" type="number" inputmode="numeric" placeholder="السعر"><input id="sdp" type="number" inputmode="numeric" placeholder="العربون"></div><button class="b" style="margin-top:8px;width:100%" onclick="stuAdd()">+ تسجيل الطلب</button></div>`+(act.map(card).join('')||'<div class="card k">لا توجد طلبات جارية</div>')+(dn.length?'<div class="k" style="margin:8px 4px">تم تسليمها</div>'+dn.slice(0,10).map(card).join(''):'');
}
function stuAdd(){const n=$('#sn1').value.trim(),pr=Number($('#spr').value);if(!n||!pr){toast('اكتب الاسم والسعر');return}const dp=Math.min(pr,Math.max(0,Number($('#sdp').value)||0)),t=$('#st1').value;S.stu.push({id:Date.now(),n,t,ti:$('#sti').value.trim(),dl:$('#sdl').value,pr,dp,st:0});if(dp>0)S.sales.unshift({no:mkInv(n,'عربون '+t,dp),t:Date.now(),l:'عربون '+t+' - '+n,p:dp,client:n});save();toast('تم التسجيل ✔');render()}
function stuNext(id){const x=S.stu.find(s=>s.id==id);if(x&&x.st<3){x.st++;save();render()}}
function stuPay(id){const x=S.stu.find(s=>s.id==id);if(!x)return;const r=x.pr-x.dp;if(r>0){S.sales.unshift({no:mkInv(x.n,'تحصيل '+x.t,r),t:Date.now(),l:'تحصيل '+x.t+' - '+x.n,p:r,client:x.n});x.dp=x.pr;save();toast('تم التحصيل ✔');render()}}
function stuDel(id){ask('u'+id,()=>{const x=S.stu.find(s=>s.id==id);if(x)logA('حذف طلب طالب: '+x.n);S.stu=S.stu.filter(s=>s.id!=id);save();render()})}

function cat(n){if(/مذكرة|بحث|دروس|امتحان|ملخص|ONEFD|بكالوريا|تنسيق|تلخيص|تمارين/.test(n))return 'طلبة';if(/تصميم|CV|ملصق/.test(n))return 'تصميم';if(/جدوى|Business|مقاول|NESDA|BMC|PMI|CDE|مخطط|شروط|NIF|عرض/.test(n))return 'مقاولاتية';if(/طباعة|تصوير|سكانر|تجليد|بلاستيك|صور|ورق/.test(n))return 'طباعة';return 'إدارية'}
function lockUI(){return `<div class="card" style="margin-top:40px;text-align:center"><b>🔒 أدخل الرمز</b><input id="pn" type="password" inputmode="numeric" style="margin:10px 0;text-align:center" onkeydown="if(event.key==='Enter')unlock()"><button class="b" style="width:100%" onclick="unlock()">دخول</button></div>`}
function unlock(){const v=$('#pn').value;if(v===String(S.pin)||(S.pin2&&v===String(S.pin2))){role=v===String(S.pin)?'admin':'worker';unl=true;render()}else toast('رمز خاطئ')}
function pinCard(){return `<div class="card"><b>🔒 رمز الدخول</b><div class="k">${S.pin?'الرمز مفعّل':'غير مفعّل'}. حماية بسيطة تمنع الفضول فقط.</div><div class="row" style="margin-top:6px"><input id="np1" type="password" inputmode="numeric" placeholder="رمز جديد (4 أرقام أو أكثر)"><button class="b" style="flex:none" onclick="setPin()">حفظ</button></div>${S.pin?'<button class="b s" style="margin-top:6px;width:100%" onclick="clearPin()">إلغاء الرمز</button>':''}<div class="row" style="margin-top:10px"><input id="np2" type="password" inputmode="numeric" placeholder="رمز العامل (بلا حذف ولا إعدادات)"><button class="b" style="flex:none" onclick="setPin2()">حفظ</button></div></div>`}
function setPin2(){const v=$('#np2').value.trim();if(!S.pin){toast('فعّل رمز المدير أولاً');return}if(v&&(v.length<4||v===S.pin)){toast('4 أرقام على الأقل ومختلف عن رمز المدير');return}S.pin2=v;save();toast('تم الحفظ ✔')}
function setPin(){const v=$('#np1').value.trim();if(v.length<4){toast('4 أرقام على الأقل');return}S.pin=v;unl=true;save();toast('تم تفعيل الرمز ✔');render()}
function clearPin(){S.pin='';S.pin2='';save();render()}
function logA(a){S.log.unshift({t:Date.now(),a});S.log=S.log.slice(0,60)}
function logCard(){return `<div class="card"><b>📜 سجل الحذف</b>${S.log.slice(0,12).map(x=>`<div class="it k"><span>${esc(x.a)}</span><span>${new Date(x.t).toLocaleString('ar-DZ')}</span></div>`).join('')||'<div class="k">لا شيء</div>'}</div>`}
function bkWarn(){const d=(Date.now()-(S.lastBk||0))/864e5;return S.sales.length&&d>2?`<div class="card rd" onclick="go('set')" style="cursor:pointer">💾 آخر نسخة احتياطية: ${S.lastBk?Math.floor(d)+' أيام':'لم تحفظ أبداً'} — اضغط لحفظ نسخة</div>`:''}
function closeCard(){const d=day(Date.now()),rev=sum(S.sales.filter(s=>day(s.t)==d).map(s=>s.p)),ex=sum(S.exp.filter(s=>day(s.t)==d).map(s=>s.a)),e=rev-ex,c=S.closes.find(x=>x.d==d);return `<div class="card"><b>🔒 إقفال اليوم</b><div class="k">المتوقع في الدرج (مداخيل − مصاريف): ${fm(e)}</div>${c?`<div class="it"><span>عدّ الدرج: ${fm(c.cnt)}</span><b class="${c.cnt==c.exp?'gn':'rd'}">${c.cnt==c.exp?'مطابق ✔':'فرق '+fm(c.cnt-c.exp)}</b></div><button class="b s" style="width:100%" onclick="reClose()">إعادة الإقفال</button>`:`<div class="row" style="margin-top:6px"><input id="cc" type="number" inputmode="numeric" placeholder="المبلغ الموجود في الدرج"><button class="b" style="flex:none" onclick="doClose(${e})">إقفال</button></div>`}${S.closes.slice(-5).reverse().map(x=>`<div class="it k"><span>${esc(x.d)}</span><span>${fm(x.cnt)}</span><span class="${x.cnt==x.exp?'gn':'rd'}">${x.cnt==x.exp?'مطابق':'فرق '+fm(x.cnt-x.exp)}</span></div>`).join('')}</div>`}
function doClose(e){const v=$('#cc').value;if(v===''||!Number.isFinite(Number(v))||Number(v)<0){toast('أدخل مبلغاً صحيحاً');return}S.closes.push({d:day(Date.now()),exp:e,cnt:Number(v)});save();render()}
function reClose(){const d=day(Date.now());S.closes=S.closes.filter(x=>x.d!=d);logA('إعادة إقفال اليوم');save();render()}

const FRM=[
{t:'تصريح بضياع وثيقة',f:[['doc','الوثيقة الضائعة (مثال: بطاقة التعريف)'],['no','رقمها (إن وُجد)'],['dt','تاريخ الضياع','date'],['pl','مكان الضياع']],b:v=>`تصريح بالضياع\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\nأصرّح بأنني فقدت ${v.doc}${v.no?' رقم '+v.no:''} بتاريخ ${v.dt} في ${v.pl}، ولم أعثر عليها رغم البحث.\nوأتحمّل مسؤولية صحة هذا التصريح.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'شكوى بسرقة',f:[['obj','ما تمت سرقته (وصف دقيق)'],['dt','تاريخ السرقة','date'],['pl','مكان السرقة'],['how','ظروف السرقة (اختياري)','area'],['sus','من تشتبه فيه (اختياري)']],b:v=>`إلى السيد رئيس مصلحة الأمن / قائد فرقة الدرك الوطني\nالموضوع: شكوى بسرقة\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\nأتقدّم إلى سيادتكم بهذه الشكوى لأنّي تعرّضت لسرقة ${v.obj} بتاريخ ${v.dt} في ${v.pl}.${v.how?`\nوذلك كما يلي: ${v.how}`:''}${v.sus?`\nوأشتبه في: ${v.sus}`:''}\n\nلذا ألتمس من سيادتكم تسجيل شكواي واتخاذ الإجراءات القانونية اللازمة.\nتقبلوا فائق الاحترام والتقدير.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'تصريح شرفي',f:[['txt','نص التصريح (مثال: أنني بدون عمل)','area']],b:v=>`تصريح شرفي\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\nأصرّح بشرفي ${v.txt}.\nوهذا بما يقتضي القانون مع تحمّلي مسؤولية صحة ما ورد فيه.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'طلب خطي',f:[['to','إلى السيد (الجهة)'],['sub','الموضوع'],['txt','نص الطلب','area']],b:v=>`إلى السيد: ${v.to}\nالموضوع: ${v.sub}\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\n${v.txt}\n\nتقبلوا فائق الاحترام والتقدير.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'طلب عمل',f:[['co','المؤسسة / المسؤول'],['job','المنصب المطلوب'],['txt','مؤهلاتك وخبرتك','area']],b:v=>`إلى السيد مدير: ${v.co}\nالموضوع: طلب عمل بمنصب ${v.job}\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\nأتقدّم إلى سيادتكم بطلبي هذا للتوظيف بمنصب ${v.job}.\n${v.txt}\nوأنا مستعدّ لإجراء أي مقابلة ترونها مناسبة.\n\nتقبلوا فائق الاحترام والتقدير.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'استقالة',f:[['co','المؤسسة / المدير'],['job','منصبك'],['dt','آخر يوم عمل','date']],b:v=>`إلى السيد: ${v.co}\nالموضوع: طلب استقالة\n\nأنا الممضي أسفله: ${v.n}، الموظف بمنصب ${v.job}،\nأتقدّم إليكم باستقالتي من منصبي، ابتداءً من نهاية يوم ${v.dt}.\nأشكركم على الفرصة التي منحتموها لي.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'طلب إجازة',f:[['co','المسؤول / المؤسسة'],['fr','من تاريخ','date'],['to','إلى تاريخ','date'],['why','السبب']],b:v=>`إلى السيد: ${v.co}\nالموضوع: طلب إجازة\n\nأنا الممضي أسفله: ${v.n}،\nأطلب من سيادتكم الموافقة على منحي إجازة من ${v.fr} إلى ${v.to}، وذلك بسبب: ${v.why}.\nتقبلوا فائق الاحترام والتقدير.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'شكوى عامة',f:[['to','الجهة المشكو إليها'],['txt','موضوع الشكوى','area']],b:v=>`إلى السيد: ${v.to}\nالموضوع: شكوى\n\nأنا الممضي أسفله: ${v.n}، الساكن بـ: ${v.ad}،\nأتقدّم إليكم بشكواي بخصوص: ${v.txt}\nلذا ألتمس منكم النظر في موضوعي واتخاذ اللازم.\nتقبلوا فائق الاحترام والتقدير.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'تفويض بسيط',f:[['who','اسم المفوّض إليه'],['idn','رقم بطاقته'],['what','ما يُفوّض فيه (مثال: استلام شهادة)']],b:v=>`تفويض\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\nأفوّض السيد(ة): ${v.who}، حامل(ة) بطاقة التعريف رقم: ${v.idn}،\nللقيام بـ: ${v.what}، نيابة عني.\n\nحُرِّر في: ${v.today}\nالإمضاء (يُصادَق عليه في البلدية)`}
];
function frm(){
  const m=S.me||{},F=FRM[fi];
  const inp=(k,l,v,t)=>t=='area'?`<textarea id="f_${k}" rows="3" placeholder="${esc(l)}" style="margin-top:6px"></textarea>`:`<input id="f_${k}" ${t=='date'?'type="date"':''} value="${esc(v||'')}" placeholder="${esc(l)}" ${t=='date'?'title="'+esc(l)+'"':''} style="margin-top:6px">`;
  return `<div class="card"><b>📝 اختر الاستمارة</b><select style="margin-top:6px" onchange="fi=Number(this.value);fout='';render()">${FRM.map((x,i)=>`<option value="${i}" ${i==fi?'selected':''}>${esc(x.t)}</option>`).join('')}</select></div><div class="card"><b>${esc(F.t)}</b><div class="k">بيانات صاحب الطلب (تُحفظ للمرة القادمة)</div>${inp('n','الاسم واللقب',m.n)}${inp('bd','تاريخ ومكان الميلاد',m.bd)}${inp('ad','العنوان',m.ad)}${F.f.map(x=>inp(x[0],x[1],'',x[2])).join('')}<button class="b" style="margin-top:10px;width:100%" onclick="frmGo()">إنشاء الاستمارة</button></div>${fout?`<div class="card" id="rc-frm"><pre style="white-space:pre-wrap;font:inherit;margin:0;line-height:1.9">${esc(fout)}</pre><div class="row" style="margin-top:10px"><button class="b" onclick="frmCp()">📋 نسخ</button><button class="b" onclick="printEl('#rc-frm')">🖨 طباعة</button></div></div>`:''}`;
}
function frmGo(){const F=FRM[fi],v={today:new Date().toLocaleDateString('ar-DZ')};['n','bd','ad'].concat(F.f.map(x=>x[0])).forEach(k=>{v[k]=($('#f_'+k).value||'').trim()});if(!v.n){toast('اكتب الاسم');return}S.me={n:v.n,bd:v.bd,ad:v.ad};save();fout=F.b(v);render()}
function frmCp(){try{navigator.clipboard.writeText(fout);toast('تم النسخ ✔')}catch(e){toast('حدد النص وانسخه يدوياً')}}

function files(){
  return `<div class="card k">⚠️ الوثائق تختلف قليلا حسب البلدية والحالة، فتأكد منها في الإدارة قبل الإيداع. استعمل الروابط الرسمية فقط ولا تدخل رقم التعريف في مواقع أخرى.</div><button class="b s" style="width:100%;margin-bottom:10px" onclick="S.chk={};save();render()">مسح كل العلامات (زبون جديد)</button>`+FL.map((f,i)=>`<div class="card"><b>${esc(f.n)}</b><div class="row" style="flex-wrap:wrap;margin:8px 0">${f.u.map(u=>`<a class="b" style="flex:none;text-decoration:none" target="_blank" rel="noopener" href="${esc(u[1])}">${esc(u[0])} ↗</a>`).join('')}</div>${f.d.map((x,j)=>{const k=i+'_'+j;return `<label class="it" style="cursor:pointer"><span>${esc(x)}</span><input type="checkbox" style="width:22px;height:22px;flex:none" ${S.chk&&S.chk[k]?'checked':''} onchange="(S.chk=S.chk||{})['${k}']=this.checked;save()"></label>`}).join('')}</div>`).join('');
}

window.onerror=(msg,src,line)=>{console.error(msg,src,line);toast('حدث خطأ، أعد المحاولة')};
window.onunhandledrejection=e=>{console.error(e);toast('حدث خطأ، أعد المحاولة')};
function nextNo(){S.seq=(S.seq||0)+1;return new Date().getFullYear()+'-'+String(S.seq).padStart(4,'0')}
let nDocs=0;
const DB=new Promise((ok,no)=>{const q=indexedDB.open('bsdocs',1);q.onupgradeneeded=()=>q.result.createObjectStore('d',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const tx=async(m,f)=>{const d=await DB;return new Promise((ok,no)=>{const t=d.transaction('d',m),q=f(t.objectStore('d'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})};
const allDocs=()=>tx('readonly',o=>o.getAll());
tx('readonly',o=>o.count()).then(n=>{nDocs=n;if(tab=='home')render()}).catch(()=>{});

function statsCard(){const c=(k,v,t)=>`<button class="sv" onclick="go('${t}')"><span class="k">${k}</span><b class="v">${v}</b></button>`;return `<div class="g" style="margin-bottom:10px">${c('الملفات المؤرشفة',nDocs,'arch')}${c('الطلبات المعلقة',S.stu.filter(x=>x.st<3).length,'stu')}${c('المواعيد القادمة',S.apt.filter(a=>!a.done).length,'home')}${c('الفواتير',S.inv.length,'inv')}</div>`}
function quick(){return `<div class="row" style="overflow-x:auto;margin-bottom:10px">${[['debt','📒 الديون'],['clients','👥 الزبائن'],['exp','💸 المصاريف'],['frm','📝 استمارات'],['stu','🎓 الطلبة']].map(x=>`<button class="b" style="flex:none" onclick="go('${x[0]}')">${x[1]}</button>`).join('')}</div>`}
function alertsCard(){const now=Date.now(),td=day(now);
const late=S.stu.filter(x=>x.st<3&&x.dl&&x.dl<=td).map(x=>`<div class="it rd"><span>⏰ ${esc(x.n)}: ${esc(x.t)}</span><span>${esc(x.dl)}</span></div>`).join('');
const ap=S.apt.filter(a=>!a.done).sort((a,b)=>a.d.localeCompare(b.d)).map(a=>{const h=(new Date(a.d)-now)/36e5;return `<div class="it ${h<48?'rd':''}"><span>${h<0?'⚠️ فات: ':h<48?'🔔 قريب: ':'📅 '}${esc(a.n)}<div class="k">${esc(a.d.replace('T',' '))}</div></span><button class="b s" onclick="aptDone(${a.id})">تم ✔</button></div>`}).join('');
return `<div class="card"><b>التنبيهات والمواعيد</b>${late+ap||'<div class="k">لا توجد تنبيهات</div>'}<input id="an" placeholder="موعد جديد (الزبون / الغرض)" style="margin-top:6px"><div class="row" style="margin-top:6px"><input id="ad" type="datetime-local"><button class="b" style="flex:none" onclick="aptAdd()">+ إضافة</button></div></div>`}
function aptAdd(){const n=$('#an').value.trim(),d=$('#ad').value;if(!n||!d){toast('اكتب الموعد وتاريخه');return}S.apt.push({id:Date.now(),n,d});save();render()}
function aptDone(id){const a=S.apt.find(x=>x.id==id);if(a)a.done=true;save();render()}

function inv(){const f=sel&&S.inv.find(x=>x.no==sel);
const doc=f?`<div class="card" id="rc-inv"><h3 style="margin:0">${esc(S.shop)}</h3><div class="k">${shopInfo()}</div><div class="k">${f.tot>f.p?'فاتورة':'وصل'} رقم ${esc(f.no)}<br>${new Date(f.t).toLocaleString('ar-DZ')}<br>الزبون: ${esc(f.c)}${f.void?'<br><b class="rd">ملغاة</b>':''}</div><table style="width:100%;margin-top:8px;border-collapse:collapse;text-align:right"><tr><th>الخدمة</th><th>الكمية</th><th>السعر</th><th>المبلغ</th></tr>${f.it.map(i=>`<tr style="border-top:1px solid var(--bd)"><td>${esc(i[0])}</td><td>${i[1]}</td><td>${i[2]}</td><td>${i[1]*i[2]}</td></tr>`).join('')}</table><p><b>المجموع: ${fm(f.tot)}</b><br>المدفوع عند البيع: ${fm(f.p)}<br>الباقي عند البيع: ${fm(f.tot-f.p)}</p><div class="row"><button class="b" onclick="printEl('#rc-inv')">طباعة / حفظ PDF</button><button class="b s" onclick="sel=null;render()">إغلاق</button></div></div>`:'';
return doc+`<div class="card"><b>الفواتير والوصولات</b><input placeholder="🔍 رقم الفاتورة أو اسم الزبون" oninput="fi2(this.value)" style="margin-top:6px">${S.inv.map(x=>`<div class="it iv" style="cursor:pointer" onclick="sel='${esc(x.no)}';render();scrollTo(0,0)"><span>${esc(x.no)} · ${esc(x.c)}${x.void?' (ملغاة)':''}<div class="k">${new Date(x.t).toLocaleDateString('ar-DZ')}</div></span><b>${fm(x.tot)}</b></div>`).join('')||'<div class="k">تظهر الفواتير بعد أول عملية بيع</div>'}</div>`}

const DC=['هوية','حالة مدنية','ضمان اجتماعي','عمل','دراسة','تجاري','أخرى'];
const opts=(v,all)=>(all?'<option value="">كل الأنواع</option>':'')+DC.map(c=>`<option ${c==v?'selected':''}>${c}</option>`).join('');
function arch(){return `<div class="card"><b>📷 سكانير / إضافة وثيقة</b><input id="dn" placeholder="اسم الوثيقة أو الزبون" style="margin-top:6px"><select id="dc" style="margin-top:6px">${opts('هوية')}</select><div class="k" style="margin-top:6px">تصوير بالكاميرا</div><input type="file" accept="image/*" capture="environment" onchange="pick(this)"><div class="k" style="margin-top:6px">أو ملف من الهاتف (صورة / PDF)</div><input type="file" accept="image/*,application/pdf" onchange="pick(this)"><div id="pv"></div></div>
<div class="card"><input placeholder="🔍 بحث" value="${esc(aq)}" oninput="aq=this.value;loadArch()"><select style="margin-top:6px" onchange="ac=this.value;loadArch()">${opts(ac,1)}</select><div class="row" style="margin-top:6px"><label class="k">من<input type="date" value="${af}" onchange="af=this.value;loadArch()"></label><label class="k">إلى<input type="date" value="${at}" onchange="at=this.value;loadArch()"></label></div></div><div id="vw"></div><div class="card" id="al"></div><div class="k">⚠️ الوثائق محفوظة في هذا الهاتف فقط ولا تدخل في النسخة الاحتياطية النصية. نزّل المهم منها.</div>`}
async function loadArch(){try{const a=await allDocs();nDocs=a.length;const l=$('#al');if(!l)return;const r=a.filter(x=>(!ac||x.c==ac)&&x.n.toLowerCase().includes(aq.toLowerCase())&&(!af||x.day>=af)&&(!at||x.day<=at)).sort((x,y)=>y.id-x.id);
l.innerHTML=r.map(x=>`<div class="it"><span>${esc(x.n)}<div class="k">${esc(x.c)} · ${esc(x.day)}</div></span><span><button class="b" onclick="openDoc(${x.id})">فتح</button> <button class="b s" onclick="delDoc(${x.id})">✕</button></span></div>`).join('')||'<div class="k">لا توجد وثائق</div>'}catch(e){toast('تعذر فتح الأرشيف')}}
async function openDoc(id){const x=await tx('readonly',o=>o.get(id));if(!x)return;const img=x.u.startsWith('data:image');$('#vw').innerHTML=`<div class="card" id="rc-doc">${img?`<img src="${x.u}">`:'<div class="k">ملف PDF: نزّله لفتحه</div>'}<div class="row" style="margin-top:8px"><a<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>Bureau Services Pro V3</title>
<link rel="manifest" href="manifest.json"><meta name="theme-color" content="#0f766e">
<meta name="claude:search" content="تطبيق لتسيير مكتب خدمات إلكترونية وإدارية: نقطة بيع للخدمات الإلكترونية والإدارية (طباعة، تصوير، سكانر، ملفات إدارية)، دفتر الديون، المصاريف، الزبائن، والمداخيل والأرباح. واجهة عربية بسيطة للهاتف، والأسعار قابلة للتعديل.">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700&display=swap" rel="stylesheet">
<style>
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);--bg:#f4f6fa;--card:#fff;--tx:#1b2430;--mu:#6b7686;--pr:#0f766e;--prt:#fff;--bd:#e1e6ee;--rd:#c2410c;--gn:#15803d}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0f1520;--card:#18212f;--tx:#e8edf5;--mu:#93a0b3;--pr:#2dd4bf;--prt:#06201c;--bd:#2a3547;--rd:#fb923c;--gn:#4ade80}}
:root[data-theme="dark"]{--bg:#0f1520;--card:#18212f;--tx:#e8edf5;--mu:#93a0b3;--pr:#2dd4bf;--prt:#06201c;--bd:#2a3547;--rd:#fb923c;--gn:#4ade80}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--tx);font-family:Tajawal,system-ui,Arial,sans-serif;padding-bottom:76px}
h1{font-size:20px;margin:0;padding:14px 16px 4px}
main{padding:8px 12px;max-width:640px;margin:auto}
.card{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px;margin-bottom:10px}
.row{display:flex;gap:8px;align-items:center}.row>*{flex:1}
.g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.k{font-size:13px;color:var(--mu)}.v{font-size:22px;font-weight:700}
.sv{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:12px 6px;text-align:center;font:inherit;color:var(--tx);cursor:pointer}
.sv b{display:block;color:var(--pr)}
button{font:inherit}
.b{background:var(--pr);color:var(--prt);border:0;border-radius:10px;padding:10px 14px;font-weight:700;cursor:pointer}
.b.s{background:transparent;color:var(--rd);border:1px solid var(--bd)}
input,select,textarea{font:inherit;color:var(--tx);background:var(--bg);border:1px solid var(--bd);border-radius:10px;padding:10px;width:100%;min-width:0}
.it{flex-wrap:wrap;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--bd)}
.it:last-child{border:0}
nav{position:fixed;bottom:0;left:0;right:0;background:var(--card);border-top:1px solid var(--bd);display:flex;overflow-x:auto;padding-bottom:env(safe-area-inset-bottom,0px)}
nav button{flex:1;min-width:64px;background:none;border:0;padding:10px 2px;color:var(--mu);font-size:12px;cursor:pointer}
nav button.on{color:var(--pr);font-weight:700}
nav i{display:block;font-style:normal;font-size:20px}
.gn{color:var(--gn)}.rd{color:var(--rd)}
#t{position:fixed;top:60px;left:50%;transform:translateX(-50%);background:var(--tx);color:var(--bg);padding:8px 16px;border-radius:20px;display:none;z-index:9}
.bar{height:8px;background:var(--pr);border-radius:4px;min-width:2px}
img{max-width:100%}
@media print{
  h1,nav,#t{display:none}
  body.printing-active #v .card:not(.print-target){display:none}
  body.printing-active .print-target .row{display:none}
  body,body.printing-active .print-target{background:#fff;color:#000;border:0}
}
</style>
</head>
<body>
<h1>🖨️ مكتب الخدمات Pro V3</h1>
<main id="v"></main>
<div id="t"></div>
<nav id="nv"></nav>
<script>
const $=s=>document.querySelector(s);
let S=null,toastTimer=null;
try{S=JSON.parse(localStorage.getItem('bs1'))}catch(e){try{localStorage.setItem('bs1_damaged_'+Date.now(),localStorage.getItem('bs1'))}catch(_){}}
S=S||{svc:[
{id:1,n:'طباعة صفحة',p:10},{id:2,n:'طباعة ملوّنة',p:30},{id:3,n:'تصوير نسخة',p:5},{id:4,n:'سكانر',p:20},
{id:5,n:'طباعة صورة',p:50},{id:6,n:'تحميل ملف / وثيقة',p:100},{id:7,n:'سيرة ذاتية CV',p:300},{id:8,n:'تعبئة استمارة',p:200},
{id:9,n:'تجليد',p:150},{id:10,n:'بلاستيك (Plastification)',p:50},{id:11,n:'صور شمسية',p:400},{id:12,n:'تسجيل / موعد عبر الإنترنت',p:300}],
sales:[],exp:[],debts:[],clients:[],inv:[],apt:[]};
function init(){
  S.svc=Array.isArray(S.svc)?S.svc:[];
  S.sales=Array.isArray(S.sales)?S.sales:[];
  S.exp=Array.isArray(S.exp)?S.exp:[];
  S.debts=Array.isArray(S.debts)?S.debts:[];
  S.clients=Array.isArray(S.clients)?S.clients:[];
  S.inv=Array.isArray(S.inv)?S.inv:[];
  S.apt=Array.isArray(S.apt)?S.apt:[];
  S.stock=Array.isArray(S.stock)&&S.stock.length?S.stock:[{id:1,n:'ورق A4 (رزمة)',q:5,m:2},{id:2,n:'حبر أسود',q:2,m:1},{id:3,n:'حبر ملوّن',q:1,m:1},{id:4,n:'أغلفة بلاستيك',q:50,m:10}];
  S.shop=S.shop||'مكتب الخدمات';
  if(!('last' in S))S.last=null;
  S.stu=Array.isArray(S.stu)?S.stu:[];
  S.closes=Array.isArray(S.closes)?S.closes:[];
  S.log=Array.isArray(S.log)?S.log:[];
  const NEW=[['تسجيل / تجديد منحة البطالة ANEM',100],['شراء قسيمة السيارة Vignette (الخدمة)',150],['شراء قسائم الضرائب والطوابع (الخدمة)',100],['بطاقة المقاول الذاتي',500],['تسجيل في NESDA / ANADE',300],['دراسة جدوى Business Plan',3000],['تسجيل إلكتروني (مسابقة، فضاء الأولياء)',150],['طلب بطاقة تعريف / رخصة / تتبع جواز',200],['طلب بطاقة الشفاء',200],['شهادة انتساب / عدم انتساب CNAS-CASNOS',100],['صحيفة السوابق / شهادة الجنسية',200],['وثائق الحالة المدنية (ميلاد، وفاة، زواج)',100],['تصريح بالضياع',150],['فيزا إلكترونية E-Visa',1500],['حجز تذكرة طيران',1000],['بطاقة ذهبية (بريد الجزائر)',300],['فتح حساب CCP / ECCP',300],['إنشاء حساب Gmail',100],['طلب NIF (التعريف الجبائي)',300],['تسجيل سكن AADL / LPA / LPP',300],['مخطط Plan 2D / 3D',3000],['مراسلة / شكوى / فاتورة',200],['دفتر شروط / كشف كمي وتقديري',2500],['بحث مدرسي أو جامعي',800],['إعداد مذكرة تخرج',5000],['تنسيق مذكرة',1500],['طباعة مذكرة + تجليد',800],['تسجيل ONEFD (مراسلة)',500],['تسجيل مركز المقاولاتية CDE',300],['عرض تقديمي PowerPoint / PMI',1000],['عرض BMC Deck',1500],['تصميم إعلان',800],['تصميم بطاقة أعمال',500],['تصميم دعوة أفراح / مناسبات',500],['تصميم منشور Flyer',600],['تصميم ملصق / ستيكر',500],['تصميم مخصص حسب الطلب',1000],['طباعة على ورق خاص (صور / كرتون)',50],['تنسيق وإعداد ملفات',300],['CV احترافي بعدة لغات',500],['صور جوية Google Earth',200],['تسجيل الحج / CONSTAT',300],['استخراج دروس / فروض / اختبارات',100],['استدعاء مسابقة توظيف',100],['تسجيل البكالوريا / الشهادة',300]];
  if(!S.v2){NEW.forEach((x,i)=>{if(!S.svc.some(s=>s.n==x[0]))S.svc.push({id:1000+i,n:x[0],p:x[1]})});S.v2=1}
  if(!S.v3){[['طباعة دروس (للصفحة)',5],['نسخة امتحان / موضوع سابق',20],['ملخص درس جاهز',100],['حل تمارين / امتحان (إعداد)',300],['مراجعة وتصحيح مذكرة',1000],['تلخيص بحث',500]].forEach((x,i)=>{if(!S.svc.some(s=>s.n==x[0]))S.svc.push({id:2000+i,n:x[0],p:x[1]})});S.v3=1}
  if(!S.v4){[['كتابة وطباعة استمارة / تصريح / طلب',100]].forEach((x,i)=>{if(!S.svc.some(s=>s.n==x[0]))S.svc.push({id:3000+i,n:x[0],p:x[1]})});S.v4=1}
}
const save=()=>{try{localStorage.setItem('bs1',JSON.stringify(S));return true}catch(e){toast('تعذر حفظ البيانات؛ تحقق من مساحة المتصفح');return false}};
init();delete S.pcs;delete S.rate;save();

let tab='home',cart={},role='admin',unl=false,aq='',ac='',af='',at='',sel=null,scan=null,pages=[],fi=0,fout='',pend=null;
const CATS=['الكل','طباعة','إدارية','طلبة','تصميم','مقاولاتية'];
let pcat='الكل';

const pad2=n=>String(n).padStart(2,'0');
const day=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())};
const fm=n=>Math.round(n).toLocaleString('en-US')+' دج';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sum=a=>a.reduce((x,y)=>x+y,0);

function toast(m){
  const t=$('#t');
  t.textContent=m;
  t.style.display='block';
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{t.style.display='none'},1800);
}
function printEl(selector){
  document.querySelectorAll('.print-target').forEach(el=>el.classList.remove('print-target'));
  const el=$(selector);
  if(el)el.classList.add('print-target');
  document.body.classList.add('printing-active');
  window.print();
  setTimeout(()=>{document.body.classList.remove('printing-active');if(el)el.classList.remove('print-target')},400);
}

const TABS=[['home','📊','الرئيسية'],['pos','🧾','بيع'],['files','📁','الملفات'],['inv','📄','الفواتير'],['arch','🗄️','الأرشيف'],['set','⚙️','الإعدادات']];
function go(t){tab=t;render()}
function render(){
  if(S.pin&&!unl){$('#nv').innerHTML='';$('#v').innerHTML=lockUI();return}
  if(role=='worker'&&tab=='set')tab='home';
  $('#nv').innerHTML=TABS.filter(x=>role!='worker'||x[0]!='set').map(x=>`<button class="${x[0]==tab?'on':''}" onclick="go('${x[0]}')"><i>${x[1]}</i>${x[2]}</button>`).join('');
  $('#v').innerHTML=({home,pos,debt,clients,exp,frm,stu,files,set,inv,arch})[tab]();
  if(tab=='arch')loadArch();
}

function home(){
  const d=day(Date.now());
  const rev=sum(S.sales.filter(s=>day(s.t)==d).map(s=>s.p));
  const ex=sum(S.exp.filter(s=>day(s.t)==d).map(s=>s.a));
  const dt=sum(S.debts.map(x=>x.amt)),ck=sum(S.sales.filter(s=>day(s.t)==d).map(s=>s.k||0));
  const days=[];
  for(let i=6;i>=0;i--){const t=Date.now()-i*864e5;days.push([new Date(t).toLocaleDateString('ar-DZ',{weekday:'short'}),sum(S.sales.filter(s=>day(s.t)==day(t)).map(s=>s.p))])}
  const mx=Math.max(1,...days.map(x=>x[1]));
  return statsCard()+alertsCard()+quick()+bkWarn()+lowStock()+`<div class="g"><div class="card"><div class="k">مداخيل اليوم</div><div class="v gn">${fm(rev)}</div></div>
  <div class="card"><div class="k">مصاريف اليوم</div><div class="v rd">${fm(ex)}</div></div>
  <div class="card" ${role=='worker'?'hidden':''}><div class="k">الربح الصافي</div><div class="v">${fm(rev-ex-ck)}</div></div>
  <div class="card"><div class="k">ديون الزبائن</div><div class="v">${fm(dt)}</div></div></div>
  <div class="card"><b>آخر 7 أيام</b>${days.map(x=>`<div class="it"><span style="width:50px">${esc(x[0])}</span><div style="flex:1"><div class="bar" style="width:${x[1]/mx*100}%"></div></div><span class="k">${fm(x[1])}</span></div>`).join('')}</div>
  ${role=='worker'?'':serviceProfit()}${closeCard()}${role=='worker'?'':months()}<div class="card"><b>آخر العمليات</b>${S.sales.slice(0,15).map(s=>`<div class="it"><span>${esc(s.l)}<div class="k">${new Date(s.t).toLocaleTimeString('ar-DZ',{hour:'2-digit',minute:'2-digit'})}</div></span><span class="row" style="flex:none"><b>${fm(s.p)}</b><button class="b s" onclick="delSale(${s.t})">✕</button></span></div>`).join('')||'<div class="k">لا توجد عمليات بعد</div>'}</div>`;
}
function tot(){return sum(S.svc.map(s=>(cart[s.id]||0)*s.p))}
function pos(){
  const t=tot();
  const items=S.svc.filter(s=>cart[s.id]);
  return rcpt()+`<input placeholder="🔍 ابحث عن خدمة" oninput="fq(this.value)" style="margin-bottom:8px"><div class="row" style="overflow-x:auto;margin-bottom:8px">${CATS.map(c=>`<button class="b ${pcat==c?'':'s'}" style="flex:none;padding:6px 12px;${pcat==c?'':'color:var(--tx)'}" onclick="pcat='${c}';render()">${c}</button>`).join('')}</div><div class="g">${S.svc.filter(s=>pcat=='الكل'||cat(s.n)==pcat).map(s=>`<button class="sv" onclick="add(${s.id},1)">${esc(s.n)}<b>${s.p} دج</b></button>`).join('')}</div>
  <div class="card" style="margin-top:10px"><b>السلة</b>
  ${items.map(s=>`<div class="it"><span>${esc(s.n)}</span><span class="row" style="flex:none"><button class="b s" onclick="add(${s.id},-1)">−</button><b>${cart[s.id]}</b><button class="b" onclick="add(${s.id},1)">+</button></span></div>`).join('')||'<div class="k">اضغط على خدمة لإضافتها</div>'}
  <div class="it"><b>المجموع</b><b class="v">${fm(t)}</b></div>
  <div class="row" style="margin-top:6px"><input id="paid" type="number" inputmode="numeric" oninput="chg()" placeholder="المبلغ الذي أعطاه الزبون"><input id="cust" placeholder="اسم الزبون (للدين)"></div>
  <div id="chg" class="k" style="margin-top:6px"></div><div class="row" style="margin-top:8px"><button class="b" onclick="fin()">✔ تأكيد البيع</button><button class="b s" onclick="cart={};render()">إفراغ</button></div></div>`;
}
function add(id,n){cart[id]=Math.max(0,(cart[id]||0)+n);if(!cart[id])delete cart[id];render()}
function fin(){
  const t=tot();if(!t){toast('السلة فارغة');return}
  const pv=$('#paid').value;const entered=pv===''?t:Number(pv);if(!Number.isFinite(entered)||entered<0){toast('أدخل مبلغاً صحيحاً');return}
  const p=Math.min(t,entered);
  const l=S.svc.filter(s=>cart[s.id]).map(s=>s.n+(cart[s.id]>1?' ×'+cart[s.id]:'')).join('، ');
  const customer=$('#cust').value.trim()||'بدون اسم';const sid=Date.now();
  if(p<t)S.debts.push({sid,id:sid,name:customer,amt:+(t-p).toFixed(2),note:l});
  const lineItems=S.svc.filter(s=>cart[s.id]).map(s=>({id:s.id,n:s.n,q:cart[s.id],price:s.p,cost:s.k||0,total:cart[s.id]*s.p}));
  const no=nextNo();
  S.inv.unshift({no,t:sid,c:customer,it:lineItems.map(x=>[x.n,x.q,x.price]),tot:t,p});
  S.sales.unshift({no,t:sid,l,p,k:sum(lineItems.map(x=>x.q*x.cost)),items:lineItems,client:customer});
  S.last={t:Date.now(),it:lineItems.map(x=>[x.n,x.q,x.price]),tot:t,p,c:customer};
  if(customer!=='بدون اسم'&&!S.clients.some(x=>x.name===customer))S.clients.push({name:customer,phone:''});
  S.svc.filter(s=>cart[s.id]&&s.s).forEach(s=>{const x=S.stock.find(z=>z.id==s.s);if(x)x.q=Math.max(0,+(x.q-cart[s.id]*(s.u||1)).toFixed(2))});
  cart={};save();toast(pv!==''&&Number(pv)>t?'الباقي للزبون: '+fm(Number(pv)-t):p<t?'تم البيع وتسجيل الدين':'تم البيع ✔');render();
}
function debt(){
  return `<div class="card"><b>ديون الزبائن: ${fm(sum(S.debts.map(x=>x.amt)))}</b>
  ${S.debts.map(x=>`<div class="it"><span>${esc(x.name)}<div class="k">${new Date(x.id).toLocaleDateString('ar-DZ')} · ${esc(x.note||'')}</div></span><span class="row" style="flex:none;flex-wrap:wrap"><b>${fm(x.amt)}</b><button class="b" onclick="payPart(${x.id})">تسديد جزئي/كامل</button><button class="b s" onclick="delDebt(${x.id})">✕</button></span></div>`).join('')||'<div class="k">لا توجد ديون 👍</div>'}</div>`;
}
function payPart(id){const x=S.debts.find(d=>d.id==id);if(!x)return;const v=prompt('المبلغ المراد تسديده (المتبقي '+x.amt+' دج):',x.amt);if(v===null)return;const a=Number(v);if(!Number.isFinite(a)||a<=0||a>x.amt){toast('أدخل مبلغاً صحيحاً لا يتجاوز الدين');return}S.sales.unshift({no:mkInv(x.name,'تسديد دين',a),t:Date.now(),l:'تسديد دين: '+x.name,p:a,k:0,client:x.name});x.amt=+(x.amt-a).toFixed(2);if(x.amt<=0)S.debts=S.debts.filter(d=>d.id!=id);save();toast('تم تسجيل التسديد ✔');render()}
function clients(){const names=[...new Set([...S.sales.map(x=>x.client),...S.debts.map(x=>x.name),...S.clients.map(x=>x.name)])].filter(n=>n&&n!=='بدون اسم');return `<div class="card"><b>👥 سجل الزبائن</b><div class="k">عدد الزبائن المسجلين: ${names.length}</div><div class="row" style="margin-top:8px"><input id="cln" placeholder="اسم الزبون"><input id="clp" placeholder="رقم الهاتف"></div><button class="b" style="width:100%;margin-top:8px" onclick="addClient()">+ إضافة زبون</button></div>${names.map(n=>{const c=S.clients.find(x=>x.name===n)||{},spent=sum(S.sales.filter(x=>x.client===n).map(x=>x.p)),due=sum(S.debts.filter(x=>x.name===n).map(x=>x.amt));return `<div class="card"><b>${esc(n)}</b><div class="k">${esc(c.phone||'لا يوجد رقم هاتف')}</div><div class="it"><span>المدفوعات المسجلة</span><b>${fm(spent)}</b></div><div class="it"><span>الدين المتبقي</span><b class="${due?'rd':'gn'}">${fm(due)}</b></div></div>`}).join('')||'<div class="card k">لا يوجد زبائن بعد. يمكنك إضافتهم من هنا أو تسجيل الاسم عند البيع.</div>'}`}
function addClient(){const n=$('#cln').value.trim(),phone=$('#clp').value.trim();if(!n){toast('اكتب اسم الزبون');return}const old=S.clients.find(x=>x.name===n);if(old)old.phone=phone;else S.clients.push({name:n,phone});save();render()}
function exp(){
  return `<div class="card"><div class="row"><input id="en" placeholder="البيان (ورق، حبر، كهرباء…)"><input id="ea" type="number" inputmode="numeric" placeholder="المبلغ"></div><button class="b" style="margin-top:8px;width:100%" onclick="addExp()">+ إضافة مصروف</button></div>
  <div class="card"><b>مصاريف اليوم</b>${S.exp.filter(e=>day(e.t)==day(Date.now())).map(e=>`<div class="it"><span>${esc(e.n)}</span><span class="row" style="flex:none"><b class="rd">${fm(e.a)}</b><button class="b s" onclick="delExp(${e.t})">✕</button></span></div>`).join('')||'<div class="k">لا توجد مصاريف</div>'}</div>`+stockCard();
}
function addExp(){const n=$('#en').value.trim(),a=Number($('#ea').value);if(!n||!Number.isFinite(a)||a<=0){toast('أدخل البيان ومبلغاً أكبر من صفر');return}S.exp.unshift({t:Date.now(),n,a});save();render()}
function set(){
  return shopCard()+infoCard()+fullCard()+pinCard()+backup()+logCard()+exportCard()+`<div class="card"><b>الخدمات والأسعار</b>${S.svc.map(s=>`<div class="it"><input value="${esc(s.n)}" onchange="upd(${s.id},'n',this.value)"><input type="number" style="width:80px;flex:none" value="${s.p}" onchange="upd(${s.id},'p',Number(this.value)||0)"><button class="b s" style="flex:none" onclick="del(${s.id})">✕</button><div class="row" style="width:100%;margin-top:6px"><span class="k" style="flex:none">يخصم من:</span><select style="padding:8px" onchange="upd(${s.id},'s',Number(this.value)||0)"><option value="0">— لا شيء —</option>${S.stock.map(z=>`<option value="${z.id}" ${s.s==z.id?'selected':''}>${esc(z.n)}</option>`).join('')}</select><input type="number" step="any" style="width:70px;flex:none" value="${s.u||1}" onchange="upd(${s.id},'u',Number(this.value)||1)"><input type="number" step="any" title="تكلفة الوحدة" placeholder="تكلفة" style="width:70px;flex:none" value="${s.k||''}" onchange="upd(${s.id},'k',Number(this.value)||0)"></div></div>`).join('')}
  <div class="row" style="margin-top:8px"><input id="nn" placeholder="خدمة جديدة"><input id="np" type="number" placeholder="السعر"></div><button class="b" style="margin-top:8px;width:100%" onclick="addSv()">+ إضافة خدمة</button></div>`;
}
function upd(id,k,v){const s=S.svc.find(x=>x.id==id);if(!s)return;if(k==='p'&&(!Number.isFinite(v)||v<0)){toast('السعر غير صحيح');render();return}if(k==='n'&&!String(v).trim()){toast('اسم الخدمة لا يمكن أن يكون فارغاً');render();return}s[k]=v;save()}
function del(id){S.svc=S.svc.filter(x=>x.id!=id);delete cart[id];save();render()}
function addSv(){const n=$('#nn').value.trim(),p=Number($('#np').value);if(!n||!Number.isFinite(p)||p<0){toast('أدخل اسم الخدمة وسعراً صحيحاً');return}S.svc.push({id:Date.now(),n,p});save();render()}

const FL=[
{n:'🌐 بوابة DZDS الرسمية (Dzair Digital Services)',u:[['dzds.dz','https://dzds.dz'],['الحالة المدنية / 12S','https://demande12s.interieur.gov.dz']],d:['شهادة الميلاد والزواج والوفاة','صحيفة السوابق العدلية (portail.mjustice.dz)','شهادة الجنسية','شهادة الانتساب CNAS / CASNOS','شهادة NIF','مستخرج الجدول وشهادة عدم الخضوع للضريبة','الحساب يحتاج رقم هاتف لتلقي رمز SMS','⚠️ dzds.dz هو العنوان الوحيد الرسمي، احذر المواقع المقلّدة .com / .online']},
{n:'📅 مواعيد قريبة',u:[['bac.onec.dz','https://bac.onec.dz'],['bem.onec.dz','https://bem.onec.dz']],d:['تسجيل الأحرار BEM وBAC 2027: من 4 جانفي إلى 2 فيفري 2027 (حسب إعلان الوزارة، تأكد قبل التسجيل)','التسجيل إلكتروني بدون ملف ورقي','حقوق التسجيل تُدفع بالبطاقة الذهبية']},
{n:'🛂 جواز السفر البيومتري',u:[['التسجيل المسبق','https://passeport.interieur.gov.dz'],['شهادة الميلاد 12S','https://demande12s.interieur.gov.dz']],d:['استمارة الطلب مملوءة ومطبوعة','صورتان شمسيتان بيومتريتان','شهادة ميلاد 12S','شهادة إقامة','بطاقة التعريف + نسخة','الجواز القديم (في حالة التجديد)','وصل دفع الطابع']},
{n:'🪪 بطاقة التعريف البيومترية CNIBE',u:[['موقع وزارة الداخلية','https://passeport.interieur.gov.dz']],d:['جواز سفر بيومتري ساري (شرط أساسي)','رقم التعريف الوطني (تحت الصورة في الجواز)','رقم الجواز','تسليم البطاقة القديمة عند السحب']},
{n:'📄 شهادة الميلاد 12S',u:[['طلب شهادة 12S','https://demande12s.interieur.gov.dz']],d:['الاسم واللقب وتاريخ الميلاد','اسم الأب والأم','بلدية مكان الميلاد','بطاقة تعريف أو جواز عند السحب']},
{n:'💼 تسجيل طالب شغل ومنحة البطالة',u:[['التسجيل (وسيط)','https://wassitonline.anem.dz'],['منحة البطالة','https://minha.anem.dz']],d:['رقم التعريف الوطني','بطاقة التعريف','بريد إلكتروني ورقم هاتف','الشهادات والدبلومات (مسح ضوئي)','رقم طالب الشغل','تجديد التسجيل دوريا (حسب الوكالة)']},
{n:'📝 ملف توظيف',u:[['صحيفة السوابق / الجنسية','https://portail.mjustice.dz'],['بوابة DZDS الرسمية','https://dzds.dz']],d:['سيرة ذاتية CV','طلب خطي','نسخة بطاقة التعريف','نسخ الشهادات والدبلومات','شهادات العمل السابقة','شهادة ميلاد وشهادة إقامة','صور شمسية','صحيفة السوابق العدلية رقم 3','وضعية الخدمة الوطنية (للذكور)']},
{n:'🏥 الضمان الاجتماعي CNAS',u:[['الهناء (خدمات المؤمَّن)','https://elhanaa.cnas.dz'],['الموقع الرسمي','https://www.cnas.dz']],d:['بطاقة التعريف الوطنية','رقم الضمان الاجتماعي','شهادة عمل أو تصريح بالانتساب','شهادة ميلاد','الدفتر العائلي (لذوي الحقوق)','شهادة مدرسية للأبناء','صور شمسية']},
{n:'🧾 الضمان لغير الأجراء CASNOS',u:[['الموقع الرسمي','https://www.casnos.com.dz'],['Damancom (التصريح والشهادات)','https://damancom.casnos.dz']],d:['بطاقة التعريف','السجل التجاري أو بطاقة حرفي','شهادة ميلاد','صور شمسية','شهادة الإقامة']},
{n:'🎓 تسجيل البكالوريا والشهادة المتوسطة',u:[['البكالوريا (للأحرار)','https://bac.onec.dz'],['الشهادة المتوسطة (للأحرار)','https://bem.onec.dz']],d:['شهادة ميلاد','صور شمسية','بطاقة التعريف أو الدفتر العائلي','كشف النقاط','بريد إلكتروني ورقم هاتف']},
{n:'🏫 التسجيل الجامعي',u:[['منصة بروغرس (التسجيل الجامعي)','https://progres.mesrs.dz/webetu/']],d:['شهادة البكالوريا','كشف النقاط','رقم التسجيل والرمز السري','شهادة ميلاد','بطاقة التعريف','صور شمسية']},
{n:'🏪 السجل التجاري والجباية',u:[['السجل التجاري (سجلكوم)','https://sidjilcom.cnrc.dz'],['الجباية و NIF (DZDS)','https://dzds.dz']],d:['بطاقة التعريف','شهادة ميلاد','عقد إيجار أو ملكية المحل','صحيفة السوابق العدلية','صور شمسية','رقم التعريف الجبائي NIF']},
{n:'🚀 دعم الشباب ANADE / ANGEM',u:[['NESDA (ANADE سابقاً)','https://www.nesda.dz'],['ANGEM (قد يتعذر فتحه أحياناً)','https://www.angem.dz']],d:['بطاقة التعريف','شهادة ميلاد','شهادة إقامة','الشهادات أو شهادة التكوين','دراسة أو وصف المشروع','فواتير شكلية للتجهيزات','صور شمسية']},
{n:'📮 حساب بريدي CCP',u:[['ECCP (الحساب البريدي)','https://eccp.poste.dz'],['فتح CCP أونلاين','https://ccpnet.poste.dz']],d:['بطاقة التعريف','شهادة ميلاد','شهادة إقامة','صور شمسية','مبلغ الفتح']},
{n:'🪪 بطاقة المقاول الذاتي',u:[],d:['بطاقة التعريف الوطنية','شهادة ميلاد','شهادة إقامة','صور شمسية','وصف النشاط','عقد إيجار أو شهادة مقر (إن وجد)','رقم الهاتف والبريد']},
{n:'🏠 تسجيل السكن AADL / LPA',u:[['AADL (لمن سجّل في AADL 3)','https://www.aadl.dz']],d:['بطاقة التعريف','رقم التعريف الوطني','شهادة ميلاد','كشف الراتب أو شهادة الدخل','رقم الهاتف والبريد','الوثائق حسب إعلان الصيغة']},
{n:'✈️ فيزا إلكترونية / تذكرة طيران',u:[],d:['جواز سفر ساري','صورة شخصية رقمية','بريد إلكتروني','بطاقة دفع (ذهبية أو بنكية)','حجز الفندق أو دعوة','تأمين السفر (إن طُلب)','برنامج الرحلة']},
{n:'📃 شهادة الانتساب وعدم الانتساب',u:[['CNAS (الهناء)','https://elhanaa.cnas.dz'],['CASNOS (Damancom)','https://damancom.casnos.dz']],d:['بطاقة التعريف','رقم الضمان الاجتماعي','شهادة ميلاد','طلب خطي']},
{n:'⚠️ تصريح بالضياع',u:[],d:['نوع الوثيقة الضائعة','بطاقة التعريف','تاريخ ومكان الضياع','رقم الوثيقة إن وُجد','نسخة قديمة منها إن وُجدت']},
{n:'📊 دراسة جدوى / Business Plan',u:[],d:['فكرة المشروع','رأس المال المتاح','الأسعار والتكاليف','السوق والمنافسين','المعلومات الشخصية لصاحب المشروع','الغرض (بنك، ANADE، تمويل...)']},
{n:'🎓 مذكرة تخرج: قائمة التسليم',u:[],d:['الغلاف وصفحة العنوان','الإهداء والشكر','الفهرس','قائمة الجداول والأشكال','المقدمة والإشكالية','الفصل النظري','الفصل التطبيقي','الخاتمة','قائمة المراجع','الملاحق','الطباعة والتجليد']},
{n:'📝 دروس وامتحانات',u:[],d:['المستوى والمادة','الموضوع أو السنة','الحل النموذجي','التنسيق والمراجعة','عدد النسخ والطباعة']}
];

function ask(k,fn){if(role=='worker'){toast('الحذف للمدير فقط');return}if(pend===k){pend=null;fn()}else{pend=k;toast('اضغط مرة أخرى للتأكيد');setTimeout(()=>{if(pend===k)pend=null},3000)}}
function delSale(t){ask('s'+t,()=>{const x=S.sales.find(s=>s.t==t);if(x)logA('حذف بيع: '+x.l+' ('+fm(x.p)+')');if(x&&x.no){const v=S.inv.find(z=>z.no==x.no);if(v)v.void=true}if(x&&x.items){x.items.forEach(i=>{const v=S.svc.find(z=>z.id==i.id);const k=v&&S.stock.find(z=>z.id==v.s);if(k)k.q=+(k.q+i.q*(v.u||1)).toFixed(2)});S.debts=S.debts.filter(d=>d.sid!=t)}S.sales=S.sales.filter(s=>s.t!=t);save();render()})}
function delExp(t){ask('e'+t,()=>{const x=S.exp.find(s=>s.t==t);if(x)logA('حذف مصروف: '+x.n+' ('+fm(x.a)+')');S.exp=S.exp.filter(s=>s.t!=t);save();render()})}
function delDebt(id){ask('d'+id,()=>{const x=S.debts.find(s=>s.id==id);if(x)logA('حذف دين: '+x.name+' ('+fm(x.amt)+')');S.debts=S.debts.filter(s=>s.id!=id);save();render()})}
function delStk(id){ask('k'+id,()=>{S.stock=S.stock.filter(s=>s.id!=id);save();render()})}
function serviceProfit(){const m={};S.sales.forEach(x=>(x.items||[]).forEach(i=>{const z=m[i.n]||(m[i.n]={q:0,r:0,c:0});z.q+=i.q;z.r+=i.total;z.c+=i.q*i.cost}));const a=Object.entries(m).sort((x,y)=>(y[1].r-y[1].c)-(x[1].r-x[1].c)).slice(0,8);return `<div class="card"><b>📈 ربحية الخدمات</b>${a.map(([n,x])=>`<div class="it"><span>${esc(n)}<div class="k">${x.q} عملية/وحدة · مبيعات ${fm(x.r)}</div></span><b class="${x.r-x.c<0?'rd':'gn'}">${fm(x.r-x.c)}</b></div>`).join('')||'<div class="k">تظهر النتائج بعد تسجيل مبيعات جديدة.</div>'}</div>`}
function months(){
  const m={},ky=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad2(d.getMonth()+1)};
  S.sales.forEach(s=>{(m[ky(s.t)]=m[ky(s.t)]||{r:0,e:0}).r+=s.p});
  S.exp.forEach(s=>{(m[ky(s.t)]=m[ky(s.t)]||{r:0,e:0}).e+=s.a});
  const ks=Object.keys(m).sort().reverse().slice(0,6);
  return `<div class="card"><b>التقرير الشهري</b>${ks.map(k=>`<div class="it"><span>${k}</span><span class="k">دخل ${fm(m[k].r)} · مصروف ${fm(m[k].e)}</span><b class="${m[k].r-m[k].e<0?'rd':'gn'}">${fm(m[k].r-m[k].e)}</b></div>`).join('')||'<div class="k">لا توجد بيانات بعد</div>'}</div>`;
}
function lowStock(){const l=S.stock.filter(x=>x.q<=x.m);return l.length?`<div class="card rd">⚠️ مخزون منخفض: ${l.map(x=>esc(x.n)).join('، ')}</div>`:''}
function stockCard(){return `<div class="card"><b>المخزون</b>${S.stock.map(x=>`<div class="it"><span class="${x.q<=x.m?'rd':''}"><input value="${esc(x.n)}" style="min-width:120px" onchange="setStk(${x.id},'n',this.value)"><div class="k">الحد الأدنى <input type="number" step="any" style="width:60px;display:inline-block;padding:4px" value="${x.m}" onchange="setStk(${x.id},'m',this.value)"></div></span><span class="row" style="flex:none"><button class="b s" onclick="stk(${x.id},-1)">−</button><input type="number" step="any" value="${x.q}" style="width:70px;flex:none" onchange="setStk(${x.id},'q',this.value)"><button class="b" onclick="stk(${x.id},1)">+</button><button class="b s" onclick="delStk(${x.id})">✕</button></span></div>`).join('')}<div class="row" style="margin-top:8px"><input id="sn" placeholder="مادة جديدة"><input id="sq" type="number" placeholder="الكمية"><input id="sm" type="number" placeholder="الحد الأدنى"></div><button class="b" style="margin-top:8px;width:100%" onclick="addStk()">+ إضافة مادة</button></div>`}
function stk(id,n){const x=S.stock.find(s=>s.id==id);if(x){x.q=Math.max(0,+(x.q+n).toFixed(2));save();render()}}
function addStk(){const n=$('#sn').value.trim(),q=Number($('#sq').value)||0,m=Number($('#sm').value)||1;if(!n||q<0||m<0){toast('تحقق من اسم المادة والكميات');return}S.stock.push({id:Date.now(),n,q,m});save();render()}
function rcpt(){const r=S.last;if(!r)return '';return `<div class="card rc-box" id="rc-pos"><b>🧾 وصل — ${esc(S.shop)}</b><div class="k">${new Date(r.t).toLocaleString('ar-DZ')}${r.c?' · '+esc(r.c):''}</div>${r.it.map(i=>`<div class="it"><span>${esc(i[0])} ×${i[1]}</span><b>${fm(i[1]*i[2])}</b></div>`).join('')}<div class="it"><b>المجموع</b><b>${fm(r.tot)}</b></div><div class="it"><span>المدفوع</span><b>${fm(r.p)}</b></div>${r.tot>r.p?`<div class="it rd"><span>المتبقي</span><b>${fm(r.tot-r.p)}</b></div>`:''}<div class="row" style="margin-top:8px"><button class="b" onclick="printEl('#rc-pos')">🖨 طباعة</button><button class="b s" onclick="S.last=null;save();render()">إخفاء</button></div></div>`}
function shopCard(){return `<div class="card"><b>اسم المكتب (يظهر في الوصل)</b><input value="${esc(S.shop)}" onchange="S.shop=this.value.trim()||'مكتب الخدمات';save()"></div>`}
function exportCard(){return `<div class="card"><b>📤 تصدير البيانات</b><div class="k">تنزيل المبيعات والمصاريف والديون والخدمات بصيغة CSV لفتحها في Excel.</div><button class="b" style="width:100%;margin-top:8px" onclick="exportCSV()">تنزيل تقرير CSV</button></div>`}
function exportCSV(){const rows=[['النوع','التاريخ','البيان','الزبون','المبلغ','التكلفة']];S.sales.forEach(x=>rows.push(['بيع',new Date(x.t).toLocaleString('ar-DZ'),x.l,x.client||'',x.p,x.k||0]));S.exp.forEach(x=>rows.push(['مصروف',new Date(x.t).toLocaleString('ar-DZ'),x.n,'',x.a,0]));S.debts.forEach(x=>rows.push(['دين متبقٍ',new Date(x.id).toLocaleString('ar-DZ'),x.note||'',x.name,x.amt,0]));const csv='\ufeff'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(';')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Bureau-Services-Report.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('تم تجهيز التقرير ✔')}
function backup(){const ta='margin-top:6px';return `<div class="card"><b>نسخة احتياطية</b><div class="k">انسخ النص واحفظه في الملاحظات أو أرسله لنفسك. للاسترجاع الصقه في الخانة الثانية.</div><textarea id="bk" readonly rows="3" style="${ta}">${esc(JSON.stringify(S))}</textarea><button class="b" style="margin:6px 0;width:100%" onclick="cp()">📋 نسخ</button><textarea id="bi" rows="3" placeholder="الصق النسخة هنا" style="${ta}"></textarea><button class="b s" style="width:100%;margin-top:6px" onclick="restore()">استرجاع البيانات</button></div>`}
function cp(){S.lastBk=Date.now();save();const t=$('#bk');t.select();try{navigator.clipboard.writeText(t.value);toast('تم النسخ ✔')}catch(e){toast('حدد النص وانسخه يدوياً')}}
function restore(){try{const d=JSON.parse($('#bi').value);if(!d||!Array.isArray(d.svc)||!Array.isArray(d.sales)||!Array.isArray(d.exp)||!Array.isArray(d.debts))throw 0;S={...d,clients:Array.isArray(d.clients)?d.clients:[]};init();save();toast('تم الاسترجاع ✔');render()}catch(e){toast('النسخة غير صالحة أو ناقصة')}}
function chg(){const v=$('#paid').value,e=$('#chg');if(v===''){e.textContent='';return}const d=Number(v)-tot();e.innerHTML=d>0?'💵 الباقي للزبون: <b>'+fm(d)+'</b>':d<0?'⚠️ يبقى دين: <b>'+fm(-d)+'</b>':'✔ مدفوع كاملاً'}
function setStk(id,k,v){const x=S.stock.find(s=>s.id==id);if(!x)return;if(k==='n'&&!String(v).trim()){toast('اسم المادة لا يمكن أن يكون فارغاً');render();return}const n=Number(v);if(k!=='n'&&(!Number.isFinite(n)||n<0)){toast('أدخل كمية صحيحة غير سالبة');render();return}x[k]=k==='n'?v:n;save();render()}
function fq(v){const q=v.trim();document.querySelectorAll('.sv').forEach(b=>{b.style.display=!q||b.textContent.includes(q)?'':'none'})}

const STT=['جديد','قيد الإنجاز','جاهز','سُلِّم'],STY=['مذكرة تخرج','بحث','تنسيق مذكرة','طباعة وتجليد','دروس / ملخصات','امتحانات','عرض تقديمي','أخرى'];
function stu(){
  const act=S.stu.filter(x=>x.st<3).sort((a,b)=>(a.dl||'9999').localeCompare(b.dl||'9999')),dn=S.stu.filter(x=>x.st==3).reverse();
  const rem=sum(S.stu.map(x=>x.pr-x.dp)),td=day(Date.now());
  const card=x=>{const r=x.pr-x.dp,late=x.st<3&&x.dl&&x.dl<td;return `<div class="card"><div class="row"><b>${esc(x.n)}</b><span class="k" style="text-align:left">${STT[x.st]}</span></div><div class="k">${esc(x.t)}${x.ti?' · '+esc(x.ti):''}</div>${x.dl?`<div class="k ${late?'rd':''}">📅 ${esc(x.dl)}${late?' (متأخر)':''}</div>`:''}<div class="it"><span>السعر ${fm(x.pr)} · مدفوع ${fm(x.dp)}</span><b class="${r>0?'rd':'gn'}">${r>0?'متبقي '+fm(r):'خالص'}</b></div><div class="row" style="flex-wrap:wrap;margin-top:6px">${x.st<3?`<button class="b" onclick="stuNext(${x.id})">→ ${STT[x.st+1]}</button>`:''}${r>0?`<button class="b" onclick="stuPay(${x.id})">💰 تحصيل ${fm(r)}</button>`:''}<button class="b s" style="flex:none" onclick="stuDel(${x.id})">✕</button></div></div>`};
  return `<div class="g"><div class="card"><div class="k">طلبات جارية</div><div class="v">${act.length}</div></div><div class="card"><div class="k">مبالغ متبقية</div><div class="v rd">${fm(rem)}</div></div></div><div class="card"><b>طلب جديد</b><input id="sn1" placeholder="اسم الطالب" style="margin-top:6px"><select id="st1" style="margin-top:6px">${STY.map(t=>`<option>${esc(t)}</option>`).join('')}</select><input id="sti" placeholder="العنوان / الموضوع (اختياري)" style="margin-top:6px"><input id="sdl" type="date" style="margin-top:6px"><div class="row" style="margin-top:6px"><input id="spr" type="number" inputmode="numeric" placeholder="السعر"><input id="sdp" type="number" inputmode="numeric" placeholder="العربون"></div><button class="b" style="margin-top:8px;width:100%" onclick="stuAdd()">+ تسجيل الطلب</button></div>`+(act.map(card).join('')||'<div class="card k">لا توجد طلبات جارية</div>')+(dn.length?'<div class="k" style="margin:8px 4px">تم تسليمها</div>'+dn.slice(0,10).map(card).join(''):'');
}
function stuAdd(){const n=$('#sn1').value.trim(),pr=Number($('#spr').value);if(!n||!pr){toast('اكتب الاسم والسعر');return}const dp=Math.min(pr,Math.max(0,Number($('#sdp').value)||0)),t=$('#st1').value;S.stu.push({id:Date.now(),n,t,ti:$('#sti').value.trim(),dl:$('#sdl').value,pr,dp,st:0});if(dp>0)S.sales.unshift({no:mkInv(n,'عربون '+t,dp),t:Date.now(),l:'عربون '+t+' - '+n,p:dp,client:n});save();toast('تم التسجيل ✔');render()}
function stuNext(id){const x=S.stu.find(s=>s.id==id);if(x&&x.st<3){x.st++;save();render()}}
function stuPay(id){const x=S.stu.find(s=>s.id==id);if(!x)return;const r=x.pr-x.dp;if(r>0){S.sales.unshift({no:mkInv(x.n,'تحصيل '+x.t,r),t:Date.now(),l:'تحصيل '+x.t+' - '+x.n,p:r,client:x.n});x.dp=x.pr;save();toast('تم التحصيل ✔');render()}}
function stuDel(id){ask('u'+id,()=>{const x=S.stu.find(s=>s.id==id);if(x)logA('حذف طلب طالب: '+x.n);S.stu=S.stu.filter(s=>s.id!=id);save();render()})}

function cat(n){if(/مذكرة|بحث|دروس|امتحان|ملخص|ONEFD|بكالوريا|تنسيق|تلخيص|تمارين/.test(n))return 'طلبة';if(/تصميم|CV|ملصق/.test(n))return 'تصميم';if(/جدوى|Business|مقاول|NESDA|BMC|PMI|CDE|مخطط|شروط|NIF|عرض/.test(n))return 'مقاولاتية';if(/طباعة|تصوير|سكانر|تجليد|بلاستيك|صور|ورق/.test(n))return 'طباعة';return 'إدارية'}
function lockUI(){return `<div class="card" style="margin-top:40px;text-align:center"><b>🔒 أدخل الرمز</b><input id="pn" type="password" inputmode="numeric" style="margin:10px 0;text-align:center" onkeydown="if(event.key==='Enter')unlock()"><button class="b" style="width:100%" onclick="unlock()">دخول</button></div>`}
function unlock(){const v=$('#pn').value;if(v===String(S.pin)||(S.pin2&&v===String(S.pin2))){role=v===String(S.pin)?'admin':'worker';unl=true;render()}else toast('رمز خاطئ')}
function pinCard(){return `<div class="card"><b>🔒 رمز الدخول</b><div class="k">${S.pin?'الرمز مفعّل':'غير مفعّل'}. حماية بسيطة تمنع الفضول فقط.</div><div class="row" style="margin-top:6px"><input id="np1" type="password" inputmode="numeric" placeholder="رمز جديد (4 أرقام أو أكثر)"><button class="b" style="flex:none" onclick="setPin()">حفظ</button></div>${S.pin?'<button class="b s" style="margin-top:6px;width:100%" onclick="clearPin()">إلغاء الرمز</button>':''}<div class="row" style="margin-top:10px"><input id="np2" type="password" inputmode="numeric" placeholder="رمز العامل (بلا حذف ولا إعدادات)"><button class="b" style="flex:none" onclick="setPin2()">حفظ</button></div></div>`}
function setPin2(){const v=$('#np2').value.trim();if(!S.pin){toast('فعّل رمز المدير أولاً');return}if(v&&(v.length<4||v===S.pin)){toast('4 أرقام على الأقل ومختلف عن رمز المدير');return}S.pin2=v;save();toast('تم الحفظ ✔')}
function setPin(){const v=$('#np1').value.trim();if(v.length<4){toast('4 أرقام على الأقل');return}S.pin=v;unl=true;save();toast('تم تفعيل الرمز ✔');render()}
function clearPin(){S.pin='';S.pin2='';save();render()}
function logA(a){S.log.unshift({t:Date.now(),a});S.log=S.log.slice(0,60)}
function logCard(){return `<div class="card"><b>📜 سجل الحذف</b>${S.log.slice(0,12).map(x=>`<div class="it k"><span>${esc(x.a)}</span><span>${new Date(x.t).toLocaleString('ar-DZ')}</span></div>`).join('')||'<div class="k">لا شيء</div>'}</div>`}
function bkWarn(){const d=(Date.now()-(S.lastBk||0))/864e5;return S.sales.length&&d>2?`<div class="card rd" onclick="go('set')" style="cursor:pointer">💾 آخر نسخة احتياطية: ${S.lastBk?Math.floor(d)+' أيام':'لم تحفظ أبداً'} — اضغط لحفظ نسخة</div>`:''}
function closeCard(){const d=day(Date.now()),rev=sum(S.sales.filter(s=>day(s.t)==d).map(s=>s.p)),ex=sum(S.exp.filter(s=>day(s.t)==d).map(s=>s.a)),e=rev-ex,c=S.closes.find(x=>x.d==d);return `<div class="card"><b>🔒 إقفال اليوم</b><div class="k">المتوقع في الدرج (مداخيل − مصاريف): ${fm(e)}</div>${c?`<div class="it"><span>عدّ الدرج: ${fm(c.cnt)}</span><b class="${c.cnt==c.exp?'gn':'rd'}">${c.cnt==c.exp?'مطابق ✔':'فرق '+fm(c.cnt-c.exp)}</b></div><button class="b s" style="width:100%" onclick="reClose()">إعادة الإقفال</button>`:`<div class="row" style="margin-top:6px"><input id="cc" type="number" inputmode="numeric" placeholder="المبلغ الموجود في الدرج"><button class="b" style="flex:none" onclick="doClose(${e})">إقفال</button></div>`}${S.closes.slice(-5).reverse().map(x=>`<div class="it k"><span>${esc(x.d)}</span><span>${fm(x.cnt)}</span><span class="${x.cnt==x.exp?'gn':'rd'}">${x.cnt==x.exp?'مطابق':'فرق '+fm(x.cnt-x.exp)}</span></div>`).join('')}</div>`}
function doClose(e){const v=$('#cc').value;if(v===''||!Number.isFinite(Number(v))||Number(v)<0){toast('أدخل مبلغاً صحيحاً');return}S.closes.push({d:day(Date.now()),exp:e,cnt:Number(v)});save();render()}
function reClose(){const d=day(Date.now());S.closes=S.closes.filter(x=>x.d!=d);logA('إعادة إقفال اليوم');save();render()}

const FRM=[
{t:'تصريح بضياع وثيقة',f:[['doc','الوثيقة الضائعة (مثال: بطاقة التعريف)'],['no','رقمها (إن وُجد)'],['dt','تاريخ الضياع','date'],['pl','مكان الضياع']],b:v=>`تصريح بالضياع\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\nأصرّح بأنني فقدت ${v.doc}${v.no?' رقم '+v.no:''} بتاريخ ${v.dt} في ${v.pl}، ولم أعثر عليها رغم البحث.\nوأتحمّل مسؤولية صحة هذا التصريح.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'شكوى بسرقة',f:[['obj','ما تمت سرقته (وصف دقيق)'],['dt','تاريخ السرقة','date'],['pl','مكان السرقة'],['how','ظروف السرقة (اختياري)','area'],['sus','من تشتبه فيه (اختياري)']],b:v=>`إلى السيد رئيس مصلحة الأمن / قائد فرقة الدرك الوطني\nالموضوع: شكوى بسرقة\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\nأتقدّم إلى سيادتكم بهذه الشكوى لأنّي تعرّضت لسرقة ${v.obj} بتاريخ ${v.dt} في ${v.pl}.${v.how?`\nوذلك كما يلي: ${v.how}`:''}${v.sus?`\nوأشتبه في: ${v.sus}`:''}\n\nلذا ألتمس من سيادتكم تسجيل شكواي واتخاذ الإجراءات القانونية اللازمة.\nتقبلوا فائق الاحترام والتقدير.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'تصريح شرفي',f:[['txt','نص التصريح (مثال: أنني بدون عمل)','area']],b:v=>`تصريح شرفي\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\nأصرّح بشرفي ${v.txt}.\nوهذا بما يقتضي القانون مع تحمّلي مسؤولية صحة ما ورد فيه.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'طلب خطي',f:[['to','إلى السيد (الجهة)'],['sub','الموضوع'],['txt','نص الطلب','area']],b:v=>`إلى السيد: ${v.to}\nالموضوع: ${v.sub}\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\n${v.txt}\n\nتقبلوا فائق الاحترام والتقدير.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'طلب عمل',f:[['co','المؤسسة / المسؤول'],['job','المنصب المطلوب'],['txt','مؤهلاتك وخبرتك','area']],b:v=>`إلى السيد مدير: ${v.co}\nالموضوع: طلب عمل بمنصب ${v.job}\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\nأتقدّم إلى سيادتكم بطلبي هذا للتوظيف بمنصب ${v.job}.\n${v.txt}\nوأنا مستعدّ لإجراء أي مقابلة ترونها مناسبة.\n\nتقبلوا فائق الاحترام والتقدير.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'استقالة',f:[['co','المؤسسة / المدير'],['job','منصبك'],['dt','آخر يوم عمل','date']],b:v=>`إلى السيد: ${v.co}\nالموضوع: طلب استقالة\n\nأنا الممضي أسفله: ${v.n}، الموظف بمنصب ${v.job}،\nأتقدّم إليكم باستقالتي من منصبي، ابتداءً من نهاية يوم ${v.dt}.\nأشكركم على الفرصة التي منحتموها لي.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'طلب إجازة',f:[['co','المسؤول / المؤسسة'],['fr','من تاريخ','date'],['to','إلى تاريخ','date'],['why','السبب']],b:v=>`إلى السيد: ${v.co}\nالموضوع: طلب إجازة\n\nأنا الممضي أسفله: ${v.n}،\nأطلب من سيادتكم الموافقة على منحي إجازة من ${v.fr} إلى ${v.to}، وذلك بسبب: ${v.why}.\nتقبلوا فائق الاحترام والتقدير.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'شكوى عامة',f:[['to','الجهة المشكو إليها'],['txt','موضوع الشكوى','area']],b:v=>`إلى السيد: ${v.to}\nالموضوع: شكوى\n\nأنا الممضي أسفله: ${v.n}، الساكن بـ: ${v.ad}،\nأتقدّم إليكم بشكواي بخصوص: ${v.txt}\nلذا ألتمس منكم النظر في موضوعي واتخاذ اللازم.\nتقبلوا فائق الاحترام والتقدير.\n\nحُرِّر في: ${v.today}\nالإمضاء`},
{t:'تفويض بسيط',f:[['who','اسم المفوّض إليه'],['idn','رقم بطاقته'],['what','ما يُفوّض فيه (مثال: استلام شهادة)']],b:v=>`تفويض\n\nأنا الممضي أسفله: ${v.n}، المولود بتاريخ: ${v.bd}، الساكن بـ: ${v.ad}،\nأفوّض السيد(ة): ${v.who}، حامل(ة) بطاقة التعريف رقم: ${v.idn}،\nللقيام بـ: ${v.what}، نيابة عني.\n\nحُرِّر في: ${v.today}\nالإمضاء (يُصادَق عليه في البلدية)`}
];
function frm(){
  const m=S.me||{},F=FRM[fi];
  const inp=(k,l,v,t)=>t=='area'?`<textarea id="f_${k}" rows="3" placeholder="${esc(l)}" style="margin-top:6px"></textarea>`:`<input id="f_${k}" ${t=='date'?'type="date"':''} value="${esc(v||'')}" placeholder="${esc(l)}" ${t=='date'?'title="'+esc(l)+'"':''} style="margin-top:6px">`;
  return `<div class="card"><b>📝 اختر الاستمارة</b><select style="margin-top:6px" onchange="fi=Number(this.value);fout='';render()">${FRM.map((x,i)=>`<option value="${i}" ${i==fi?'selected':''}>${esc(x.t)}</option>`).join('')}</select></div><div class="card"><b>${esc(F.t)}</b><div class="k">بيانات صاحب الطلب (تُحفظ للمرة القادمة)</div>${inp('n','الاسم واللقب',m.n)}${inp('bd','تاريخ ومكان الميلاد',m.bd)}${inp('ad','العنوان',m.ad)}${F.f.map(x=>inp(x[0],x[1],'',x[2])).join('')}<button class="b" style="margin-top:10px;width:100%" onclick="frmGo()">إنشاء الاستمارة</button></div>${fout?`<div class="card" id="rc-frm"><pre style="white-space:pre-wrap;font:inherit;margin:0;line-height:1.9">${esc(fout)}</pre><div class="row" style="margin-top:10px"><button class="b" onclick="frmCp()">📋 نسخ</button><button class="b" onclick="printEl('#rc-frm')">🖨 طباعة</button></div></div>`:''}`;
}
function frmGo(){const F=FRM[fi],v={today:new Date().toLocaleDateString('ar-DZ')};['n','bd','ad'].concat(F.f.map(x=>x[0])).forEach(k=>{v[k]=($('#f_'+k).value||'').trim()});if(!v.n){toast('اكتب الاسم');return}S.me={n:v.n,bd:v.bd,ad:v.ad};save();fout=F.b(v);render()}
function frmCp(){try{navigator.clipboard.writeText(fout);toast('تم النسخ ✔')}catch(e){toast('حدد النص وانسخه يدوياً')}}

function files(){
  return `<div class="card k">⚠️ الوثائق تختلف قليلا حسب البلدية والحالة، فتأكد منها في الإدارة قبل الإيداع. استعمل الروابط الرسمية فقط ولا تدخل رقم التعريف في مواقع أخرى.</div><button class="b s" style="width:100%;margin-bottom:10px" onclick="S.chk={};save();render()">مسح كل العلامات (زبون جديد)</button>`+FL.map((f,i)=>`<div class="card"><b>${esc(f.n)}</b><div class="row" style="flex-wrap:wrap;margin:8px 0">${f.u.map(u=>`<a class="b" style="flex:none;text-decoration:none" target="_blank" rel="noopener" href="${esc(u[1])}">${esc(u[0])} ↗</a>`).join('')}</div>${f.d.map((x,j)=>{const k=i+'_'+j;return `<label class="it" style="cursor:pointer"><span>${esc(x)}</span><input type="checkbox" style="width:22px;height:22px;flex:none" ${S.chk&&S.chk[k]?'checked':''} onchange="(S.chk=S.chk||{})['${k}']=this.checked;save()"></label>`}).join('')}</div>`).join('');
}

window.onerror=(msg,src,line)=>{console.error(msg,src,line);toast('حدث خطأ، أعد المحاولة')};
window.onunhandledrejection=e=>{console.error(e);toast('حدث خطأ، أعد المحاولة')};
function nextNo(){S.seq=(S.seq||0)+1;return new Date().getFullYear()+'-'+String(S.seq).padStart(4,'0')}
let nDocs=0;
const DB=new Promise((ok,no)=>{const q=indexedDB.open('bsdocs',1);q.onupgradeneeded=()=>q.result.createObjectStore('d',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const tx=async(m,f)=>{const d=await DB;return new Promise((ok,no)=>{const t=d.transaction('d',m),q=f(t.objectStore('d'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})};
const allDocs=()=>tx('readonly',o=>o.getAll());
tx('readonly',o=>o.count()).then(n=>{nDocs=n;if(tab=='home')render()}).catch(()=>{});

function statsCard(){const c=(k,v,t)=>`<button class="sv" onclick="go('${t}')"><span class="k">${k}</span><b class="v">${v}</b></button>`;return `<div class="g" style="margin-bottom:10px">${c('الملفات المؤرشفة',nDocs,'arch')}${c('الطلبات المعلقة',S.stu.filter(x=>x.st<3).length,'stu')}${c('المواعيد القادمة',S.apt.filter(a=>!a.done).length,'home')}${c('الفواتير',S.inv.length,'inv')}</div>`}
function quick(){return `<div class="row" style="overflow-x:auto;margin-bottom:10px">${[['debt','📒 الديون'],['clients','👥 الزبائن'],['exp','💸 المصاريف'],['frm','📝 استمارات'],['stu','🎓 الطلبة']].map(x=>`<button class="b" style="flex:none" onclick="go('${x[0]}')">${x[1]}</button>`).join('')}</div>`}
function alertsCard(){const now=Date.now(),td=day(now);
const late=S.stu.filter(x=>x.st<3&&x.dl&&x.dl<=td).map(x=>`<div class="it rd"><span>⏰ ${esc(x.n)}: ${esc(x.t)}</span><span>${esc(x.dl)}</span></div>`).join('');
const ap=S.apt.filter(a=>!a.done).sort((a,b)=>a.d.localeCompare(b.d)).map(a=>{const h=(new Date(a.d)-now)/36e5;return `<div class="it ${h<48?'rd':''}"><span>${h<0?'⚠️ فات: ':h<48?'🔔 قريب: ':'📅 '}${esc(a.n)}<div class="k">${esc(a.d.replace('T',' '))}</div></span><button class="b s" onclick="aptDone(${a.id})">تم ✔</button></div>`}).join('');
return `<div class="card"><b>التنبيهات والمواعيد</b>${late+ap||'<div class="k">لا توجد تنبيهات</div>'}<input id="an" placeholder="موعد جديد (الزبون / الغرض)" style="margin-top:6px"><div class="row" style="margin-top:6px"><input id="ad" type="datetime-local"><button class="b" style="flex:none" onclick="aptAdd()">+ إضافة</button></div></div>`}
function aptAdd(){const n=$('#an').value.trim(),d=$('#ad').value;if(!n||!d){toast('اكتب الموعد وتاريخه');return}S.apt.push({id:Date.now(),n,d});save();render()}
function aptDone(id){const a=S.apt.find(x=>x.id==id);if(a)a.done=true;save();render()}

function inv(){const f=sel&&S.inv.find(x=>x.no==sel);
const doc=f?`<div class="card" id="rc-inv"><h3 style="margin:0">${esc(S.shop)}</h3><div class="k">${shopInfo()}</div><div class="k">${f.tot>f.p?'فاتورة':'وصل'} رقم ${esc(f.no)}<br>${new Date(f.t).toLocaleString('ar-DZ')}<br>الزبون: ${esc(f.c)}${f.void?'<br><b class="rd">ملغاة</b>':''}</div><table style="width:100%;margin-top:8px;border-collapse:collapse;text-align:right"><tr><th>الخدمة</th><th>الكمية</th><th>السعر</th><th>المبلغ</th></tr>${f.it.map(i=>`<tr style="border-top:1px solid var(--bd)"><td>${esc(i[0])}</td><td>${i[1]}</td><td>${i[2]}</td><td>${i[1]*i[2]}</td></tr>`).join('')}</table><p><b>المجموع: ${fm(f.tot)}</b><br>المدفوع عند البيع: ${fm(f.p)}<br>الباقي عند البيع: ${fm(f.tot-f.p)}</p><div class="row"><button class="b" onclick="printEl('#rc-inv')">طباعة / حفظ PDF</button><button class="b s" onclick="sel=null;render()">إغلاق</button></div></div>`:'';
return doc+`<div class="card"><b>الفواتير والوصولات</b><input placeholder="🔍 رقم الفاتورة أو اسم الزبون" oninput="fi2(this.value)" style="margin-top:6px">${S.inv.map(x=>`<div class="it iv" style="cursor:pointer" onclick="sel='${esc(x.no)}';render();scrollTo(0,0)"><span>${esc(x.no)} · ${esc(x.c)}${x.void?' (ملغاة)':''}<div class="k">${new Date(x.t).toLocaleDateString('ar-DZ')}</div></span><b>${fm(x.tot)}</b></div>`).join('')||'<div class="k">تظهر الفواتير بعد أول عملية بيع</div>'}</div>`}

const DC=['هوية','حالة مدنية','ضمان اجتماعي','عمل','دراسة','تجاري','أخرى'];
const opts=(v,all)=>(all?'<option value="">كل الأنواع</option>':'')+DC.map(c=>`<option ${c==v?'selected':''}>${c}</option>`).join('');
function arch(){return `<div class="card"><b>📷 سكانير / إضافة وثيقة</b><input id="dn" placeholder="اسم الوثيقة أو الزبون" style="margin-top:6px"><select id="dc" style="margin-top:6px">${opts('هوية')}</select><div class="k" style="margin-top:6px">تصوير بالكاميرا</div><input type="file" accept="image/*" capture="environment" onchange="pick(this)"><div class="k" style="margin-top:6px">أو ملف من الهاتف (صورة / PDF)</div><input type="file" accept="image/*,application/pdf" onchange="pick(this)"><div id="pv"></div></div>
<div class="card"><input placeholder="🔍 بحث" value="${esc(aq)}" oninput="aq=this.value;loadArch()"><select style="margin-top:6px" onchange="ac=this.value;loadArch()">${opts(ac,1)}</select><div class="row" style="margin-top:6px"><label class="k">من<input type="date" value="${af}" onchange="af=this.value;loadArch()"></label><label class="k">إلى<input type="date" value="${at}" onchange="at=this.value;loadArch()"></label></div></div><div id="vw"></div><div class="card" id="al"></div><div class="k">⚠️ الوثائق محفوظة في هذا الهاتف فقط ولا تدخل في النسخة الاحتياطية النصية. نزّل المهم منها.</div>`}
async function loadArch(){try{const a=await allDocs();nDocs=a.length;const l=$('#al');if(!l)return;const r=a.filter(x=>(!ac||x.c==ac)&&x.n.toLowerCase().includes(aq.toLowerCase())&&(!af||x.day>=af)&&(!at||x.day<=at)).sort((x,y)=>y.id-x.id);
l.innerHTML=r.map(x=>`<div class="it"><span>${esc(x.n)}<div class="k">${esc(x.c)} · ${esc(x.day)}</div></span><span><button class="b" onclick="openDoc(${x.id})">فتح</button> <button class="b s" onclick="delDoc(${x.id})">✕</button></span></div>`).join('')||'<div class="k">لا توجد وثائق</div>'}catch(e){toast('تعذر فتح الأرشيف')}}
async function openDoc(id){const x=await tx('readonly',o=>o.get(id));if(!x)return;const img=x.u.startsWith('data:image');$('#vw').innerHTML=`<div class="card" id="rc-doc">${img?`<img src="${x.u}">`:'<div class="k">ملف PDF: نزّله لفتحه</div>'}<div class="row" style="margin-top:8px"><a
