/* AURA AI — Algerian document knowledge base (local-first, explainable rules).
 * No document content is transmitted or stored by this module.
 * Confidence is a heuristic match score, not a statistical probability.
 */
(function (root) {
  'use strict';
  const groups = [
    {id:'identity',name:'الهوية والحالة المدنية',docs:[
      ['بطاقة التعريف الوطنية','بطاقة التعريف الوطنية','carte nationale d’identité','carte identité','cnibe','بطاقة بيومترية','بطاقة التعريف'],
      ['جواز السفر','جواز السفر البيومتري','passeport biométrique','passeport','جواز سفر'],
      ['رخصة السياقة','رخصة السياقة','permis de conduire','permis','رخصة القيادة'],
      ['شهادة الميلاد','شهادة الميلاد','acte de naissance','extrait de naissance','naissance','ميلاد'],
      ['شهادة الإقامة','شهادة الإقامة','certificat de résidence','résidence','اقامة','إقامة'],
      ['شهادة عائلية','شهادة عائلية للحالة المدنية','fiche familiale','fiche familiale d’état civil','عائلية'],
      ['عقد الزواج','عقد الزواج','acte de mariage','mariage','زواج'],
      ['شهادة الوفاة','شهادة الوفاة','acte de décès','décès','وفاة'],
      ['شهادة الجنسية','شهادة الجنسية الجزائرية','certificat de nationalité','nationalité','جنسية'],
      ['شهادة عدم الزواج','شهادة عدم الزواج','certificat de célibat','célibat','عزوبة'],
      ['شهادة عدم الطلاق','شهادة عدم الطلاق','certificat de non-divorce','non divorce','عدم الطلاق'],
      ['بطاقة الإقامة للأجنبي','بطاقة مقيم','carte de résident','titre de séjour','résident']
    ]},
    {id:'education',name:'التربية والتعليم والجامعة',docs:[
      ['شهادة مدرسية','شهادة مدرسية','certificat de scolarité','attestation de scolarité','scolarité'],
      ['كشف النقاط','كشف النقاط','relevé de notes','bulletin de notes','notes'],
      ['شهادة النجاح','شهادة النجاح','attestation de réussite','admis','نجاح'],
      ['شهادة البكالوريا','شهادة البكالوريا','baccalauréat','bac','بكالوريا'],
      ['شهادة التعليم المتوسط','شهادة التعليم المتوسط','brevet d’enseignement moyen','bem','التعليم المتوسط'],
      ['شهادة التعليم الابتدائي','شهادة التعليم الابتدائي','certificat primaire','ابتدائي'],
      ['شهادة التسجيل الجامعي','شهادة التسجيل','certificat d’inscription universitaire','attestation d’inscription','inscription universitaire'],
      ['بطاقة الطالب','بطاقة الطالب','carte étudiant','carte d’étudiant','étudiant'],
      ['شهادة التخرج','شهادة التخرج','diplôme','attestation de diplôme','diplome'],
      ['شهادة الترتيب','شهادة الترتيب','attestation de classement','classement'],
      ['شهادة الإيواء الجامعي','شهادة الإيواء','attestation d’hébergement universitaire','hébergement universitaire'],
      ['شهادة المنحة الجامعية','شهادة المنحة الجامعية','bourse universitaire','bourse','منحة جامعية'],
      ['استدعاء الامتحان','استدعاء الامتحان','convocation examen','convocation','استدعاء'],
      ['بطاقة الرغبات أو التوجيه','بطاقة التوجيه','fiche de vœux','orientation','توجيه']
    ]},
    {id:'employment',name:'العمل والضمان الاجتماعي',docs:[
      ['شهادة العمل','شهادة العمل','certificat de travail','attestation de travail','travail'],
      ['كشف الراتب','كشف الراتب','fiche de paie','bulletin de salaire','salaire'],
      ['شهادة الأجر','شهادة الأجر','attestation de salaire','salaire'],
      ['شهادة الانتساب CNAS','شهادة الانتساب','attestation d’affiliation cnas','affiliation cnas','cnas'],
      ['شهادة عدم الانتساب CNAS','شهادة عدم الانتساب','attestation de non affiliation','non-affiliation','cnas non'],
      ['شهادة التصريح بالأجور','شهادة التصريح بالأجور','déclaration des salaires','das','الأجور'],
      ['بطاقة الشفاء','بطاقة الشفاء','carte chifa','chifa'],
      ['شهادة التقاعد','شهادة التقاعد','attestation de retraite','retraite','تقاعد'],
      ['كشف معاش التقاعد','كشف معاش','relevé de pension','pension'],
      ['وثيقة ANEM','وثيقة الوكالة الوطنية للتشغيل','anem','attestation anem','وكالة التشغيل'],
      ['وثيقة منحة البطالة','منحة البطالة','allocation chômage','allocation de chômage','chômage'],
      ['وثيقة CASNOS','وثيقة كاسنوس','casnos','attestation casnos'],
      ['شهادة الانتساب CASNOS','شهادة الانتساب كاسنوس','affiliation casnos'],
      ['شهادة عدم الانتساب CASNOS','شهادة عدم الانتساب كاسنوس','non affiliation casnos']
    ]},
    {id:'housing',name:'السكن والإعانات',docs:[
      ['ملف عدل AADL','عدل','aadl','location-vente','location vente','inscription aadl'],
      ['وصل دفع عدل','وصل دفع عدل','quittance aadl','paiement aadl'],
      ['وثيقة سكن LPA','السكن الترقوي المدعم','lpa','logement promotionnel aidé'],
      ['وثيقة السكن الريفي','السكن الريفي','habitat rural','logement rural','fnpos rural'],
      ['وثيقة FNPOS','fnpos','الصندوق الوطني لمعادلة الخدمات الاجتماعية'],
      ['وثيقة OPGI','opgi','ديوان الترقية والتسيير العقاري'],
      ['شهادة عدم الملكية','شهادة عدم الملكية','certificat de non propriété','non propriété'],
      ['شهادة عدم الاستفادة من السكن','شهادة عدم الاستفادة','attestation de non bénéfice','non bénéfice logement'],
      ['وصل إيداع ملف سكن','وصل إيداع ملف','récépissé de dépôt','dépôt dossier logement']
    ]},
    {id:'tax-business',name:'التجارة والضرائب والنشاط المهني',docs:[
      ['السجل التجاري','السجل التجاري','registre de commerce','registre du commerce','rc'],
      ['البطاقة الجبائية','البطاقة الجبائية','carte fiscale','nif'],
      ['رقم التعريف الإحصائي','رقم التعريف الإحصائي','nis','identifiant statistique'],
      ['شهادة الوجود الجبائي','شهادة الوجود','certificat d’existence','existence fiscale'],
      ['شهادة الوضعية الجبائية','شهادة الوضعية الجبائية','situation fiscale','quitus fiscal'],
      ['شهادة أداء المستحقات','شهادة أداء المستحقات','attestation de paiement','quitus'],
      ['تصريح CASNOS للتاجر','تصريح كاسنوس','déclaration casnos','cotisation casnos'],
      ['شهادة حرفي','بطاقة حرفي','carte d’artisan','artisan','حرفي'],
      ['اعتماد أو رخصة نشاط','اعتماد نشاط','agrément','autorisation d’activité','رخصة نشاط'],
      ['فاتورة','فاتورة','facture','invoice'],
      ['وصل استلام أو دفع','وصل','reçu','quittance','reçu de paiement']
    ]},
    {id:'bank-post',name:'البريد والبنوك والدفع',docs:[
      ['صك بريدي','صك بريدي','chèque postal','ccp'],
      ['كشف حساب بريدي','كشف حساب بريدي','relevé de compte ccp','relevé ccp'],
      ['كشف حساب بنكي','كشف حساب بنكي','relevé bancaire','relevé de compte bancaire'],
      ['البطاقة الذهبية','البطاقة الذهبية','carte edahabia','edahabia','e-dahabia'],
      ['وصل تحويل','وصل تحويل','avis de virement','virement'],
      ['وصل سحب أو إيداع','وصل سحب','bordereau de versement','retrait','versement']
    ]},
    {id:'transport',name:'النقل والمركبات',docs:[
      ['البطاقة الرمادية','البطاقة الرمادية','carte grise','certificat d’immatriculation'],
      ['شهادة التأمين','شهادة التأمين','attestation d’assurance','assurance automobile'],
      ['محضر المعاينة','محضر المعاينة','procès-verbal de constat','constat'],
      ['شهادة الفحص التقني','شهادة الفحص التقني','contrôle technique','visite technique']
    ]},
    {id:'justice',name:'الوثائق القضائية والإدارية',docs:[
      ['صحيفة السوابق العدلية رقم 3','صحيفة السوابق العدلية','casier judiciaire','bulletin n°3','fiche anthropométrique'],
      ['شهادة الحالة الجزائية','شهادة الحالة الجزائية','certificat de situation pénale'],
      ['شهادة عدم العمل','شهادة عدم العمل','certificat de non activité','non activité'],
      ['طلب خطي','طلب خطي','demande manuscrite','demande écrite'],
      ['تصريح شرفي','تصريح شرفي','déclaration sur l’honneur','engagement sur l’honneur'],
      ['وكالة','وكالة','procuration','mandat'],
      ['إشعار أو تبليغ','إشعار','notification','avis'],
      ['قرار إداري','قرار إداري','décision administrative','arrêté']
    ]},
    {id:'health',name:'الصحة',docs:[
      ['شهادة طبية','شهادة طبية','certificat médical','certificat de santé'],
      ['وصفة طبية','وصفة طبية','ordonnance médicale','ordonnance'],
      ['شهادة تلقيح','شهادة تلقيح','carnet de vaccination','vaccination'],
      ['تقرير طبي','تقرير طبي','rapport médical','compte rendu médical']
    ]}
  ];
  function normalize(v){
    return String(v||'').toLocaleLowerCase('ar')
      .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      .replace(/[أإآٱ]/g,'ا').replace(/[ىي]/g,'ي').replace(/ة/g,'ه')
      .replace(/[ـًٌٍَُِّْٰ]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
  }
  const catalog=groups.flatMap(g=>g.docs.map(d=>({id:g.id,category:g.name,label:d[0],aliases:d.slice(1)})));
  function classify(text){
    const n=normalize(text); if(!n)return {status:'empty',label:'',confidence:0,category:'',matches:[],alternatives:[]};
    const ranked=catalog.map(d=>{
      const hits=d.aliases.map(a=>normalize(a)).filter(a=>a&&((a.length>=4&&n.includes(a))||(a.length<4&&(' '+n+' ').includes(' '+a+' '))));
      const unique=[...new Set(hits)];
      const score=unique.reduce((sum,h)=>sum+(h.length>=13?5:h.length>=8?3:h.length>=4?2:1),0);
      return {...d,score,matches:unique};
    }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
    if(!ranked.length||ranked[0].score<2)return {status:'unknown',label:'غير محددة',confidence:0,category:'غير محدد',matches:[],alternatives:ranked.slice(0,3).map(x=>x.label)};
    const best=ranked[0],second=ranked[1];
    const margin=best.score-(second?.score||0);
    const confidence=Math.max(35,Math.min(96,Math.round(48+best.score*5+margin*4)));
    return {status:confidence>=72?'likely':'review',label:best.label,confidence,category:best.category,matches:best.matches,alternatives:ranked.slice(1,4).map(x=>({label:x.label,category:x.category,score:x.score})),note:'نسبة المطابقة تقديرية وليست احتمالاً إحصائياً. يجب مراجعة الوثيقة الأصلية.'};
  }
  function search(query){
    const q=normalize(query);
    if(!q)return groups.map(g=>({id:g.id,name:g.name,count:g.docs.length,documents:g.docs.map(d=>d[0])}));
    return catalog.filter(d=>normalize([d.label,...d.aliases].join(' ')).includes(q)).map(d=>({category:d.category,label:d.label,aliases:d.aliases}));
  }
  root.AURADocumentKnowledge={version:'1.0.0',groups,catalog,classify,search,normalize};
  function el(tag,props={},parent){const n=document.createElement(tag);Object.entries(props).forEach(([k,v])=>{if(k==='text')n.textContent=v;else if(k==='className')n.className=v;else n.setAttribute(k,v)});if(parent)parent.appendChild(n);return n;}
  function renderResult(result){
    let box=document.getElementById('auraDocumentRecognitionResult');
    if(!box){const host=document.getElementById('aiOcrBox');if(!host)return;box=el('div',{id:'auraDocumentRecognitionResult',className:'ai-out'},host);}
    box.replaceChildren();
    const heading=el('strong',{text:result.status==='unknown'?'لم أتعرف على نوع الوثيقة بثقة كافية':result.label},box);
    if(result.status!=='unknown'&&result.status!=='empty'){
      el('p',{text:'المجال: '+result.category+' · مطابقة تقديرية: '+result.confidence+'%'},box);
      el('p',{text:'المؤشرات: '+(result.matches.join('، ')||'لا توجد مؤشرات كافية')},box);
      if(result.alternatives?.length)el('p',{text:'احتمالات أخرى: '+result.alternatives.map(x=>typeof x==='string'?x:x.label).join('، ')},box);
    } else if(result.alternatives?.length) el('p',{text:'اقتراحات للمراجعة: '+result.alternatives.join('، ')},box);
    el('p',{className:'muted',text:'تنبيه: التصنيف مساعد فقط؛ لا يثبت صحة الوثيقة ولا صلاحيتها ولا يقرر قبول ملف رسمي.'},box);
    return heading;
  }
  function install(){
    const host=document.getElementById('aiOcrBox');
    if(host&&!document.getElementById('auraDocLibrary')){
      const panel=el('section',{id:'auraDocLibrary',className:'ai-ocr-box'},host);
      el('strong',{text:'🇩🇿 مكتبة الوثائق الجزائرية — '+catalog.length+' نوعاً مرجعياً'},panel);
      el('p',{className:'muted',text:'ابحث باسم الوثيقة بالعربية أو الفرنسية. المكتبة قابلة للتوسيع، ولا تعتبر قائمة رسمية شاملة.'},panel);
      const input=el('input',{type:'search',placeholder:'ابحث: شهادة مدرسية / acte de naissance / CNAS',className:'search','aria-label':'البحث في مكتبة الوثائق'},panel);
      const list=el('div',{id:'auraDocLibraryResults'},panel);
      function draw(){
        list.replaceChildren();
        const q=input.value;
        if(q){
          const found=search(q);
          if(!found.length)el('p',{className:'muted',text:'لا توجد مطابقة في المكتبة حالياً. يمكن إضافة هذا النوع بعد التحقق من مصدره.'},list);
          found.slice(0,30).forEach(d=>el('div',{className:'item',text:d.label+' — '+d.category+' · '+d.aliases.slice(0,3).join(' / ')},list));
        }else{
          groups.forEach(g=>{const details=el('details',{},list);el('summary',{text:g.name+' ('+g.docs.length+')'},details);g.docs.forEach(d=>el('div',{className:'item',text:d[0]},details));});
        }
      }
      input.addEventListener('input',draw);draw();
      const button=el('button',{type:'button',className:'btn small secondary',text:'تحليل النص المستخرج'},panel);
      button.addEventListener('click',()=>{const txt=document.getElementById('aiOcrText')?.value||'';renderResult(classify(txt));});
    }
    const original=window.runLocalOCRPreview;
    if(typeof original==='function'&&!original.__auraWrapped){
      const wrapped=async function(){await original.apply(this,arguments);const txt=document.getElementById('aiOcrText')?.value||'';if(txt)renderResult(classify(txt));};
      wrapped.__auraWrapped=true;window.runLocalOCRPreview=wrapped;
    }
    const oldGuess=window.guessDocNameFromOCR;
    if(typeof oldGuess==='function'&&!oldGuess.__auraWrapped){
      const wrappedGuess=function(text){const r=classify(text);return r.status!=='unknown'&&r.confidence>=55?r.label:oldGuess.call(this,text);};
      wrappedGuess.__auraWrapped=true;window.guessDocNameFromOCR=wrappedGuess;
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
  // The app inserts the scanner section during initial markup; retry once after its scripts settle.
  setTimeout(install,0);
})(window);
