/* AURA Services Expert — curated, source-linked administrative knowledge.
 * Static local knowledge only. No eligibility decisions, document requirements, or submissions are inferred.
 */
(function () {
  "use strict";
  const reviewedAt = "2026-12-31";
  const records = [
    {
      id: "cnas-elhanaa",
      title: "فضاء الهناء — CNAS",
      category: "الضمان الاجتماعي",
      summary: "بوابة CNAS للمؤمّن لهم اجتماعياً. تعرض الصفحة خدمات مثل التسجيل، التحقق من شهادات الانتساب وعدم الانتساب، متابعة التعويضات والإشعارات.",
      steps: ["افتح البوابة الرسمية وتأكد من ظهور نطاق cnas.dz.", "استعمل حساب صاحب الملف بنفسه؛ لا تطلب منه مشاركة كلمة المرور أو رمز التحقق.", "اختر الخدمة الظاهرة في البوابة، وراجع النتيجة مع صاحب الملف."],
      requirements: "لم تُدرج قائمة وثائق أو شروط أهلية ثابتة؛ تختلف حسب الخدمة والوضعية ويجب مراجعتها داخل البوابة أو لدى CNAS.",
      status: "verified-link",
      statusLabel: "رابط رسمي مباشر",
      url: "https://elhanaa.cnas.dz/",
      sourceLabel: "بوابة فضاء الهناء الرسمية",
      sourceUrl: "https://elhanaa.cnas.dz/",
      sourceNote: "تظهر الصفحة خدمات التسجيل والتحقق من الشهادات ومتابعة التعويضات."
    },
    {
      id: "casnos-damancom",
      title: "ضمانكم — CASNOS",
      category: "الضمان الاجتماعي",
      summary: "بوابة رقمية للصندوق الوطني للضمان الاجتماعي لغير الأجراء. تشير صفحة وزارة العمل إلى خدمات الانتساب والتصريح بالنشاط ومتابعة الوضعية والدفع وطلب بعض الوثائق عن بعد.",
      steps: ["افتح بوابة CASNOS وتحقق من صلاحية الخدمة المطلوبة.", "خلّي صاحب الملف يدخل بياناته بنفسه.", "لا تعتمد على شرح قديم إذا كانت واجهة البوابة أو التعليمات الحالية مختلفة."],
      requirements: "التفاصيل والوثائق تختلف حسب العملية؛ لا توجد قائمة موحدة مؤكدة في هذه البطاقة.",
      status: "verify-current",
      statusLabel: "الرابط والخدمات يلزم إعادة تحقق",
      url: "https://damancom.casnos.dz/",
      sourceLabel: "وزارة العمل — عرض الخدمات الرقمية",
      sourceUrl: "https://www.mtess.gov.dz/ar/consignes-covid-19/",
      sourceNote: "مصدر وزاري أقدم يذكر بوابة ضمانكم؛ يلزم التأكد من استمرار كل خدمة قبل توجيه المواطن."
    },
    {
      id: "civil-status",
      title: "وثائق الحالة المدنية عن بعد",
      category: "الحالة المدنية",
      summary: "روابط إلكترونية لاستخراج وثائق الميلاد والزواج والوفاة على نطاق وزارة الداخلية.",
      steps: ["حدد نوع الوثيقة المطلوبة بدقة.", "افتح الرابط الموافق من نطاق interieur.gov.dz.", "اتبع التعليمات الحالية الظاهرة في البوابة ولا تحتفظ ببيانات الدخول."],
      requirements: "لا تعرض هذه البطاقة شروطاً أو آجالاً أو صلاحية قانونية؛ تحقق من التعليمات التي تظهر في البوابة الرسمية.",
      status: "official-domain",
      statusLabel: "روابط على نطاق حكومي",
      links: [
        { label: "شهادة الميلاد", url: "https://etatcivil.interieur.gov.dz/ActeNaissance/" },
        { label: "عقد الزواج", url: "https://etatcivil.interieur.gov.dz/ActeMariage/" },
        { label: "شهادة الوفاة", url: "https://etatcivil.interieur.gov.dz/ActeDeces/" }
      ],
      sourceLabel: "مديرية التجارة لولاية البليدة — دليل روابط الحالة المدنية",
      sourceUrl: "https://dcwblida.dz/index.php?Itemid=196&limitstart=50&option=com_content&view=frontpage",
      sourceNote: "صفحة مديرية حكومية تدرج روابط الحالة المدنية على نطاق وزارة الداخلية."
    },
    {
      id: "anem-unemployment",
      title: "منحة البطالة — ANEM",
      category: "التشغيل والإدماج",
      summary: "المرجع القانوني الذي تم التحقق منه هو المرسوم التنفيذي 26-87 المنشور في الجريدة الرسمية عدد 06 بتاريخ 22 جانفي 2026، المعدّل للمرسوم 22-70. يذكر التزامات المستفيد، ومنها تجديد/التصديق على التسجيل كل ستة أشهر، الاستجابة للاستدعاءات، وعدم رفض عرض عمل واحد مطابق للمؤهلات، والبحث عن تكوين تأهيلي.",
      steps: ["راجع المرسوم التنفيذي 26-87 في الجريدة الرسمية، ولا تعتمد على منشورات غير رسمية.", "تحقق من وضعية صاحب الملف وتفاصيله مباشرة عبر قنوات ANEM الرسمية.", "راجع الالتزامات والآجال السارية مع الوكالة قبل تقديم أي توجيه نهائي."],
      requirements: "هذه البطاقة لا تسرد شروط القبول ولا الوثائق؛ يجب الرجوع إلى النصوص التنظيمية الحالية وANEM لتقييم كل حالة. لا تتخذ قرار أهلية أو رفض اعتماداً على الملخص.",
      status: "official-law-portal-unverified",
      statusLabel: "النص القانوني رسمي؛ رابط Minha يحتاج تأكيداً مباشراً",
      url: "https://minha.anem.dz/",
      urlNote: "الرابط معروف كعنوان متداول لمنصة منحة البطالة، لكن لم أعثر في صفحة الوزارة المفتوحة على توثيق مباشر لهذا العنوان؛ تحقق من ANEM قبل استعماله مع المواطن.",
      links: [{ label: "الوسيط أونلاين — بوابة ANEM لطالبي العمل", url: "https://wassitonline.anem.dz/" }],
      sourceLabel: "الجريدة الرسمية — المرسوم التنفيذي 26-87، العدد 06، 22 جانفي 2026",
      sourceUrl: "https://www.joradp.dz/FTP/jo-arabe/2026/A2026006.pdf",
      sourceNote: "المواد المعدّلة تتضمن التزامات المستفيد؛ راجع النص الكامل والمواد ذات الصلة قبل شرح حالة فردية."
    },
    {
      id: "fnpos-rural-2027",
      title: "إعانة FNPOS للسكن الريفي — 2027",
      category: "السكن والإعانات",
      summary: "أفادت وكالة الأنباء الجزائرية يوم 24 ديسمبر 2026 بالموافقة على إطلاق شطر ثانٍ يتضمن 70 ألف إعانة، مع إعلان فتح التسجيل ابتداءً من الأسبوع الثاني من جانفي 2027. لم يحدد الخبر اليوم الدقيق ولا كل الشروط والوثائق.",
      steps: ["تابع الإعلان الرسمي للصندوق ووزارة العمل قبل فتح أي ملف.", "لا تعتمد على قوائم وثائق متداولة أو شروط دورات سابقة باعتبارها نهائية.", "بعد صدور التعليمات، طابق كل شرط ووثيقة مع النص الرسمي والمنصة."],
      requirements: "الشروط والوثائق النهائية غير مثبتة في المصدر الإخباري المشار إليه؛ لا تستعمل هذه البطاقة للقبول أو الرفض.",
      status: "pending-official-details",
      statusLabel: "تفاصيل الدورة تنتظر الإعلان الرسمي",
      url: "https://aide-rurale.fnpos.dz/",
      urlNote: "الرابط مدرج كعنوان منصة متداول/مستخدم سابقاً، لكن خبر APS لا يؤكده صراحةً؛ تحقق من إعلان FNPOS قبل إدخاله كالرابط المعتمد.",
      sourceLabel: "وكالة الأنباء الجزائرية APS — 24 ديسمبر 2026",
      sourceUrl: "https://www.aps.dz/fr/algerie/actualite-nationale/my1snfo7-hattab-annonce-l-approbation-du-president-de-la-republique-pour-le-lancement-de-la-2eme-tranche-de-l-aide-au-logement-rural",
      sourceNote: "يؤكد الخبر الإطار العام وموعداً أسبوعياً تقريبياً فقط، ولا يحدد اليوم أو الملف النهائي أو رابط التسجيل."
    },
    {
      id: "ministry-justice-remote-portal",
      title: "بوابة وزارة العدل — الخدمات عن بعد",
      aliases: ["وزارة العدل","العدل","mjustice","portail mjustice","بوابة وزارة العدل","الخدمات القضائية","الوثائق القضائية","السوابق العدلية","صحيفة السوابق العدلية"],
      category: "الخدمات القضائية",
      summary: "رابط بوابة وزارة العدل الذي زوّدنا به المستخدم. صفحة الدخول الظاهرة تحمل مسار remote/login، وقد ظهر معها الخطأ sslvpn_login_permission_denied؛ لذلك لا نعتبرها خدمة عامة مفتوحة ولا نؤكد أن الدخول متاح لكل المواطنين. استعملها فقط بعد التأكد من الخدمة المطلوبة وصلاحية الوصول من الجهة المختصة.",
      steps: [
        "ابدأ من الموقع الرسمي لوزارة العدل وتأكد من الخدمة الإلكترونية المتاحة للمواطن قبل فتح رابط الدخول.",
        "إذا ظهرت رسالة sslvpn_login_permission_denied، فهذا يعني أن الوصول رُفض؛ لا تحاول تجاوز الحماية أو تغيير إعدادات VPN للوصول غير المصرح به.",
        "اسأل الجهة القضائية المختصة أو دعم البوابة عن الحساب والصلاحية المطلوبة، وهل توجد بوابة أخرى مخصصة للمواطنين.",
        "إذا كان الدخول يتطلب حساباً شخصياً، يدخل صاحب الحساب بياناته ورموز التحقق بنفسه؛ لا تطلبها ولا تحفظها في ملفات المكتب."
      ],
      requirements: "لم يتم تثبيت قائمة خدمات أو وثائق أو شروط دخول عامة من الرابط وحده. تختلف المتطلبات حسب الخدمة والصفة والصلاحيات؛ يجب تأكيدها لدى وزارة العدل أو الجهة القضائية المختصة.",
      status: "access-restricted-unverified",
      statusLabel: "رابط مقدّم من المستخدم؛ صلاحية الوصول والخدمات غير مؤكدة",
      url: "https://portail.mjustice.dz/remote/login?lang=fr",
      urlNote: "ظهرت رسالة sslvpn_login_permission_denied عند فتح الرابط؛ لا يُضمن أن هذه الواجهة مخصصة للدخول العام للمواطنين.",
      sourceLabel: "بوابة وزارة العدل — الرابط الذي زوّد به المستخدم",
      sourceUrl: "https://portail.mjustice.dz/remote/login?lang=fr",
      sourceNote: "تم تسجيل الرابط كما هو مع توثيق خطأ الصلاحية المبلغ عنه، دون استنتاج قائمة خدمات غير ظاهرة."
    },
    {
      id: "onefd-distance-learning",
      title: "التعليم عن بعد — ONEFD",
      aliases: ["onefd","المراسلة","التعليم عن بعد","متعلم جديد","إعادة التسجيل","كشف النقاط","شهادة إثبات المستوى","الفروض الإلكترونية","استدعاء امتحان المستوى","معلام"],
      category: "التعليم والتكوين",
      summary: "خدمات الديوان الوطني للتعليم والتكوين عن بعد: التسجيل وإعادة التسجيل، متابعة الملف، فضاء الفروض الإلكترونية، تحميل الموارد والوثائق، والولوج إلى منصة التسجيل لاستخراج الوثائق المتاحة حسب الموسم الدراسي.",
      steps: [
        "ابدأ من الموقع الرسمي للديوان، ثم انتقل إلى منصة التسجيل أو الخدمة التي يعلن عنها الديوان.",
        "اختر صفة المتعلم الجديد أو السابق حسب وضعية صاحب الملف، وراجع البيانات قبل التأكيد.",
        "للفروض الإلكترونية استعمل الفضاء الرسمي المخصص؛ توفر الخدمة ومواعيدها يتغير حسب الموسم.",
        "لكشف النقاط وشهادة إثبات المستوى والاستدعاءات، راجع منصة التسجيل والإعلانات الرسمية عند فتح الخدمة.",
        "إذا تعذر الدخول، وجّه المتعلم إلى قنوات مركز ONEFD الولائي الرسمية؛ لا تطلب كلمة المرور أو رمز التحقق ولا تحتفظ بهما."
      ],
      requirements: "لا توجد قائمة موحدة ثابتة هنا؛ الوثائق والآجال تختلف حسب السنة الدراسية، صفة المتعلم، والخدمة المفتوحة. «المراقبة الذاتية» لم يتم تثبيت رابط مستقل لها في هذه البطاقة.",
      status: "official-domain-dynamic",
      statusLabel: "نطاق الديوان الرسمي؛ توفر الخدمات موسمي",
      url: "https://inscriptic.onefd.edu.dz/",
      links: [
        { label: "الموقع الرسمي ONEFD", url: "https://www.onefd.edu.dz/" },
        { label: "الفروض الإلكترونية", url: "https://www.onefd.edu.dz/devoir-electronique/" },
        { label: "فضاء التحميل", url: "https://www.onefd.edu.dz/telechargement.html" },
        { label: "دليل المتعلم", url: "https://www.onefd.edu.dz/guide_apprenant.html" }
      ],
      sourceLabel: "الموقع الرسمي للديوان الوطني للتعليم والتكوين عن بعد",
      sourceUrl: "https://www.onefd.edu.dz/",
      sourceNote: "اعتمدنا روابط ضمن نطاق onefd.edu.dz وinscriptic.onefd.edu.dz. بعض الروابط والخدمات لا تظهر إلا خلال فترات يحددها الديوان؛ تحقق من الصفحة قبل استقبال الملف."
    },
    {
      id: "google-gmail-account",
      title: "إنشاء واسترجاع حساب Google / Gmail",
      aliases: ["gmail","جيميل","google","إنشاء بريد إلكتروني","استرجاع حساب","تفعيل البريد","حساب غوغل"],
      category: "الحسابات الرقمية",
      summary: "مساعدة صاحب الحساب على إنشاء حساب Google جديد، ضبط معلومات الاسترداد، أو بدء مسار الاسترداد الرسمي عند فقدان الوصول. لا يمكن للمكتب تجاوز تحقق Google أو ضمان استرجاع الحساب.",
      steps: [
        "إنشاء الحساب يتم من صفحة Google الرسمية، ويُدخل صاحب الحساب بياناته بنفسه.",
        "ساعده على إضافة رقم هاتف وبريد استرداد يملكهما فعلاً، إذا كانت الخيارات متاحة.",
        "عند فقدان الوصول، افتح صفحة استرداد الحساب واتبع أسئلة إثبات الملكية.",
        "صاحب الحساب وحده يُدخل كلمة المرور ورموز SMS أو التحقق؛ لا تطلبها ولا تسجلها ولا تحفظها في ملفات المكتب."
      ],
      requirements: "يلزم أن تكون معلومات الاسترداد متاحة لصاحب الحساب. قد لا تنجح الاستعادة إذا تعذر على Google إثبات الملكية؛ لا توجد طريقة مضمونة أو تجاوز للتحقق.",
      status: "official-google-guidance",
      statusLabel: "إرشادات Google الرسمية",
      url: "https://accounts.google.com/signup",
      links: [
        { label: "شرح إنشاء حساب Google", url: "https://support.google.com/accounts/answer/27441?hl=ar" },
        { label: "استرداد حساب Google أو Gmail", url: "https://accounts.google.com/signin/recovery" },
        { label: "مساعدة الاسترداد الرسمية", url: "https://support.google.com/accounts/answer/7682439?hl=ar" }
      ],
      sourceLabel: "مركز مساعدة حساب Google",
      sourceUrl: "https://support.google.com/accounts/answer/7682439?hl=ar",
      sourceNote: "Google تنصح بعدم مشاركة كلمات المرور أو رموز التحقق مع أي جهة أو خدمة لاسترداد الحساب."
    },
    {
      id: "edahabia-card-order",
      title: "طلب ومتابعة البطاقة الذهبية — بريد الجزائر",
      aliases: ["البطاقة الذهبية","edahabia","ذهبية","بريدي موب","baridinet","طلب البطاقة","متابعة البطاقة"],
      category: "الخدمات البريدية",
      summary: "توجيه صاحب الحساب إلى فضاء BaridiNet عبر موقع بريد الجزائر لطلب بطاقة EDAHABIA عند توفر الخدمة، ومتابعة إشعار المعالجة والاستلام عبر القنوات التي يحددها بريد الجزائر.",
      steps: [
        "افتح موقع بريد الجزائر الرسمي poste.dz ثم انتقل إلى فضاء BaridiNet.",
        "اختر خدمة طلب البطاقة الذهبية إذا كانت متاحة، وأكمل صاحب الحساب بياناته بنفسه.",
        "رمز SMS أو OTP يُدخل من طرف صاحب الحساب فقط؛ لا تطلب تصوير البطاقة أو إرسال الرمز.",
        "بعد معالجة الطلب، اتبع رسالة بريد الجزائر بشأن مكتب الاستلام والوثائق المطلوبة.",
        "إذا لم يظهر وضع الطلب أو تعذر الإجراء، استعمل قنوات بريد الجزائر الرسمية أو الرقم 1530."
      ],
      requirements: "بيانات الطلب وشروطه تظهر داخل الفضاء الرسمي وقد تتغير. لا تحتفظ برقم CCP أو بيانات البطاقة أو الرمز السري أو OTP في ملفات المكتب.",
      status: "official-poste-guide-dynamic",
      statusLabel: "إجراء موثق رسمياً؛ الواجهة الحالية يلزم التحقق منها",
      url: "https://www.poste.dz/",
      links: [
        { label: "دليل بريد الجزائر لطلب البطاقة الذهبية", url: "https://www.poste.dz/uploads/pressfile/588f3368329eb.pdf" },
        { label: "موقع بريد الجزائر الرسمي", url: "https://www.poste.dz/" }
      ],
      sourceLabel: "بريد الجزائر — دليل BaridiNet وطلب بطاقة EDAHABIA",
      sourceUrl: "https://www.poste.dz/uploads/pressfile/588f3368329eb.pdf",
      sourceNote: "الدليل الرسمي يشرح الطلب عبر poste.dz ثم BaridiNet. لم نثبت رابطاً مباشراً مستقلاً لتتبع الطلب؛ اعتمد إشعارات بريد الجزائر والقنوات الرسمية."
    },
    {
      id: "justice-remote-vpn",
      title: "بوابة الدخول المهني عن بُعد — وزارة العدل (SSL VPN)",
      aliases: ["وزارة العدل","mjustice","portail mjustice","بوابة العدل","الدخول عن بعد","ssl vpn","vpn justice","permission denied"],
      category: "بوابات مهنية — وصول مقيّد",
      summary: "الرابط المرسل يفتح صفحة دخول عن بُعد من نوع SSL VPN. هذه ليست بوابة مواطن لاستخراج الوثائق أو متابعة الملفات؛ تُستخدم فقط من طرف الأشخاص الذين منحتهم وزارة العدل صلاحية الوصول.",
      steps: [
        "استعمل الرابط فقط إذا كان لديك حساب مهني وصلاحية دخول ممنوحة من الجهة المختصة.",
        "إذا ظهرت رسالة SSLVPN_LOGIN_PERMISSION_DENIED أو Permission Denied، تحقق من أن الحساب مخوّل ومن إعدادات الوصول عبر الإدارة أو الدعم التقني الرسمي.",
        "لا تحاول تجاوز قيود الدخول، ولا تطلب من الزبون بيانات اعتماد موظف أو كلمة مرور أو رمز تحقق.",
        "وجّه المواطن إلى خدمات وزارة العدل المخصصة للجمهور بدلاً من بوابة الدخول المهني."
      ],
      requirements: "يلزم حساب مهني مخوّل وصلاحية وصول من الجهة المسؤولة. لم يتم التحقق من إجراءات منح الصلاحية أو من وجود خدمات مواطن داخل هذه البوابة.",
      status: "restricted-professional-access",
      statusLabel: "وصول مهني مقيّد — ليس خدمة مواطن",
      url: "https://portail.mjustice.dz/remote/login?lang=fr",
      sourceLabel: "رابط بوابة وزارة العدل الذي زوّد به صاحب المشروع",
      sourceUrl: "https://portail.mjustice.dz/remote/login?lang=fr",
      sourceNote: "تم تسجيل الرابط كما أُرسل، مع رسالة الخطأ err=sslvpn_login_permission_denied. لم يُفترض أن البوابة تتيح خدمات عامة."
    },
  ];
  function normalize(value) {
    return String(value || "").toLocaleLowerCase("ar")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/[ىي]/g, "ي").replace(/ة/g, "ه")
      .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }
  function search(query) {
    const q = normalize(query);
    if (!q) return records.slice();
    const terms = q.split(/\s+/).filter(Boolean);
    return records.map(item => {
      const title = normalize([item.title,item.id,...(item.aliases||[])].join(" "));
      const haystack = normalize([item.title,item.category,item.summary,item.requirements,item.id,...(item.aliases||[])].join(" "));
      let score = 0;
      terms.forEach(term => {
        if (title.includes(term)) score += term.length <= 2 ? 2 : 5;
        else if (haystack.includes(term)) score += 1;
      });
      return { item, score };
    }).filter(match => match.score > 0)
      .sort((a,b) => b.score - a.score)
      .map(match => match.item);
  }
  function answer(query) {
    const q = normalize(query);
    if (!/(منحه|بطاله|anem|minha|cnas|casnos|ضمان|حاله مدنيه|ميلاد|زواج|وفاه|fnpos|سكن ريفي|السكن الريفي|وزارة العدل|العدل|mjustice|الخدمات القضائية|السوابق العدلية|onefd|مراسله|تعليم عن بعد|كشف النقاط|اثبات المستوى|gmail|جيميل|google|البطاقه الذهبيه|edahabia|baridinet|وزاره العدل|mjustice|portail mjustice|بوابه العدل|ssl vpn|vpn justice|permission denied)/.test(q)) return "";
    const matches = search(query);
    if (!matches.length) return "";
    return "AURA SERVICES EXPERT · معلومات مرجعية محلية\n\n" + matches.slice(0,3).map(item =>
      item.title + "\n" + item.summary + "\nالحالة: " + item.statusLabel +
      "\nخطوات عامة:\n" + (item.steps || []).map((step,index) => (index+1) + ". " + step).join("\n") +
      "\nالشروط/الوثائق: " + item.requirements +
      "\nالمصدر: " + item.sourceLabel + " — " + item.sourceUrl +
      (item.urlNote ? "\nتنبيه الرابط: " + item.urlNote : "")
    ).join("\n\n---\n\n") +
    "\n\nتاريخ مراجعة هذه البطاقة: " + reviewedAt +
    "\nمهم: هذه مساعدة تنظيمية وليست قرار أهلية أو تأكيداً نهائياً للإجراء. افتح المصدر الرسمي وتحقق من آخر إعلان قبل خدمة المواطن.";
  }
  function addLink(parent, label, url) {
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.textContent = label; parent.appendChild(a);
  }
  function mount() {
    const hub = document.getElementById("auraAiHub");
    if (!hub || document.getElementById("auraServicesExpert")) return;
    if (!document.getElementById("auraServicesExpertStyles")) {
      const style = document.createElement("style");
      style.id = "auraServicesExpertStyles";
      style.textContent = ".aura-expert{margin:12px 0 16px;padding:13px;border:1px solid #d7e3f3;border-radius:15px;background:#f6f9ff;color:#24364f}\n.aura-expert h3{margin:0 0 6px;font-size:14px;color:#214b8c}\n.aura-expert>p{font-size:11px;line-height:1.7;color:#64748b}\n.aura-expert input[type=search]{width:100%;box-sizing:border-box;padding:11px;border:1px solid #d8e2ef;border-radius:10px;background:#fff;color:#1e293b;font:inherit;font-size:12px}\n.aura-expert-list{display:grid;grid-template-columns:1fr;gap:9px;margin-top:10px}\n.aura-expert-card{display:flex;flex-direction:column;align-items:flex-start;gap:7px;padding:11px;border:1px solid #dce6f4;border-radius:12px;background:#fff}\n.aura-expert-card strong{font-size:13px;color:#1e3a5f}\n.aura-expert-card p{margin:0;font-size:11px;line-height:1.7;color:#475569;overflow-wrap:anywhere}\n.aura-expert-card small{font-size:10px;line-height:1.6;color:#64748b;overflow-wrap:anywhere}\n.aura-expert-status{display:inline-block;padding:4px 7px;border-radius:7px;background:#eef2f7;color:#475569;font-size:10px;font-weight:700}\n.aura-expert-card a{font-size:11px;color:#2457d6;text-decoration:underline;overflow-wrap:anywhere}\n@media(min-width:700px){.aura-expert-list{grid-template-columns:repeat(2,minmax(0,1fr))}}\n";
      document.head.appendChild(style);
    }
    const section = document.createElement("section");
    section.id = "auraServicesExpert";
    section.className = "aura-expert";
    const heading = document.createElement("h3");
    heading.textContent = "📚 AURA Services Expert · قاعدة معرفة الخدمات";
    const note = document.createElement("p");
    note.textContent = "ابحث عن خدمة إدارية. كل بطاقة تعرض المصدر وتاريخ المراجعة وحالة التحقق؛ المعلومات غير المؤكدة تبقى معلّمة بوضوح.";
    const input = document.createElement("input");
    input.type = "search"; input.placeholder = "مثال: CNAS، الحالة المدنية، FNPOS...";
    input.setAttribute("aria-label", "البحث في قاعدة معرفة الخدمات");
    const list = document.createElement("div");
    list.className = "aura-expert-list";
    function render() {
      list.textContent = "";
      const found = search(input.value);
      if (!found.length) { list.textContent = "ما لقيناش بطاقة مطابقة. لازم نضيفو الخدمة بعد التحقق من مصدر رسمي."; return; }
      found.forEach(item => {
        const card = document.createElement("article");
        card.className = "aura-expert-card";
        const title = document.createElement("strong"); title.textContent = item.title;
        const status = document.createElement("span"); status.className = "aura-expert-status"; status.textContent = item.statusLabel;
        const summary = document.createElement("p"); summary.textContent = item.summary;
        const req = document.createElement("p"); req.textContent = "الشروط والوثائق: " + item.requirements;
        const source = document.createElement("small"); source.textContent = "آخر مراجعة: " + reviewedAt + " · المصدر: " + item.sourceLabel;
        card.append(title,status,summary,req,source);
        if (item.url) {
          const linkNote = document.createElement("p");
          if (item.urlNote) linkNote.textContent = item.urlNote;
          card.appendChild(linkNote);
          addLink(card,"فتح البوابة / الرابط",item.url);
        }
        (item.links || []).forEach(link => addLink(card,link.label,link.url));
        addLink(card,"فتح المصدر",item.sourceUrl);
        list.appendChild(card);
      });
    }
    input.addEventListener("input",render);
    section.append(heading,note,input,list);
    const context = document.getElementById("auraAiContext");
    if (context && context.parentNode) context.parentNode.insertBefore(section,context.nextSibling);
    else hub.insertBefore(section,hub.children[1] || null);
    render();
  }
  window.AURA_SERVICES_EXPERT = { reviewedAt, records, search, answer, mount };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
