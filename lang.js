/* Blue Pharmacy — Arabic/English interface switch (top-left toggle).
   Interface chrome only: product names, medicine data and the WhatsApp order
   message to the pharmacy stay in Arabic. */
(function () {
  var KEY = 'blue-lang';
  var LANG = 'ar';
  try { LANG = localStorage.getItem(KEY) || 'ar'; } catch (e) {}
  try {
    var qp = new URLSearchParams(location.search).get('lang');
    if (qp === 'en' || qp === 'ar') LANG = qp;
  } catch (e) {}

  var D = {
    'صيدليات Blue': 'Blue Pharmacy',
    'شعار صيدليات Blue': 'Blue Pharmacy logo',
    'صيدليتكم، وأهل ثقتكم': 'Your pharmacy, your trusted family',
    'ابحث بالعربي أو الإنجليزي عن منتج أو دواء أو مستحضر…': 'Search a product, medicine or preparation…',
    'ابحث عن منتج أو دواء أو مستحضر…': 'Search a product, medicine or preparation…',
    'ابحث في منتجات الصيدلية…': 'Search pharmacy products…',
    'بحث في المنتجات': 'Search products',
    'السلة': 'Cart',
    'أدويتي الشهرية': 'My monthly medicines',
    'للأدوية المزمنة التي تتكرر كل شهر': 'Chronic medicines you repeat every month',
    'اطلب علاجك بالصورة': 'Order by photo',
    'صوّر العلاج أو الوصفة وأرسلها واتساب': 'Photograph the medicine or prescription and send it on WhatsApp',
    'من منتجات الصيدلية': 'Pharmacy products',
    'العروض': 'Offers',
    'الكل': 'All',
    'مميز': 'Featured',
    'لا عروض حاليًا.': 'No offers right now.',
    'الأسعار استرشادية، وأسعار الأدوية هي سعر هيئة الغذاء والدواء المرجعي. أدوية الوصفة والأصناف بلا سعر تُطلب عبر واتساب.': 'Prices are indicative; medicine prices follow the SFDA reference price. Prescription medicines and unpriced items are ordered on WhatsApp.',
    'نتائج البحث': 'Search results',
    'نتائج المنتجات': 'Product results',
    'نتائج دليل الأدوية': 'Medicine guide results',
    'نتائج سجل مستحضرات التجميل — السعر والتوفر يُؤكَّدان على واتساب': 'Cosmetics registry results — price and availability are confirmed on WhatsApp',
    'لا نتائج مطابقة لبحثك. جرّب اسماً آخر.': 'No matches. Try another name.',
    'إتمام الطلب': 'Checkout',
    'مراجعة السلة والطلب': 'Review cart and order',
    'الدفع عند الاستلام، أو حسب ما يتم الاتفاق عليه على واتساب الصيدلية.': 'Cash on delivery, or as agreed on the pharmacy WhatsApp.',
    'صرف الوصفات الطبية': 'Prescription dispensing',
    'كيف تطلب دواءك بالوصفة': 'How to order your prescription',
    'أرسل صورة الوصفة عبر واتساب': 'Send the prescription photo on WhatsApp',
    'أرسل صورة الوصفة': 'Send prescription photo',
    'تسوّق واطلب عبر واتساب': 'Shop and order on WhatsApp',
    'أسعار استرشادية تُحدَّث من إدارة الصيدلية. الصور المعنونة «صورة توضيحية» رسوم عامة للقسم وليست صور المنتج الفعلي.': 'Indicative prices updated by the pharmacy. Images marked "illustrative" are generic category art, not the actual product.',
    'الأسعار بالريال السعودي وقابلة للتحديث من إدارة الصيدلية. آخر مراجعة 28 نوفمبر 2026.': 'Prices in Saudi riyals, updatable by the pharmacy. Last reviewed 28 November 2026.',
    'صيدليتنا مفتوحة لك ٢٤ ساعة، والتوصيل مجانًا علينا': 'Our pharmacy is open for you 24 hours, and delivery is on us',
    '🕐 مفتوحين لك ٢٤ ساعة، والتوصيل مجانًا علينا': '🕐 Open for you 24 hours, and delivery is on us',
    'الأقسام': 'Categories',
    'إنهاء الطلب': 'Checkout',
    'استشر الصيدلي': 'Ask the pharmacist',
    'اكتب استشارتك وسيصلك رد الصيدلي على واتساب. لا تُحفظ الاستشارة داخل التطبيق.': 'Write your question and the pharmacist will reply on WhatsApp. The consultation is not stored in the app.',
    'مثال: ما الجرعة المناسبة لشراب الكحة لطفل عمره 6 سنوات؟': 'Example: what dose of cough syrup suits a 6-year-old?',
    'أرسل الاستشارة عبر واتساب': 'Send the consultation on WhatsApp',
    'سلة التسوق': 'Shopping cart',
    'إغلاق': 'Close',
    'الأدوية الشهرية والمزمنة': 'Monthly and chronic medicines',
    'اسم الدواء أو المنتج الذي يتكرر شهريًا': 'Medicine or product you repeat monthly',
    'أضِف': 'Add',
    'أضف': 'Add',
    'أرسل طلب هذا الشهر عبر واتساب': "Send this month's order on WhatsApp",
    'حذف': 'Remove',
    'لا أدوية مسجلة بعد — أضف أول دواء شهري لك بالأسفل.': 'No medicines saved yet — add your first monthly medicine below.',
    'فئات جاهزة للتصفح السريع — أدوية «بدون وصفة» فقط، ولا تظهر أدوية الوصفة هنا إطلاقًا.': 'Quick-browse categories — over-the-counter medicines only; prescription medicines never appear here.',
    'الأقسام ›': 'Categories ›',
    'جارٍ التحميل…': 'Loading…',
    'لا أصناف مطابقة حاليًا.': 'No matching items right now.',
    'بدون وصفة طبقًا لسجلات الغذاء والدواء': 'Over the counter per SFDA records',
    'غير متوفر': 'Out of stock',
    'متوفر': 'In stock',
    'أضف إلى السلة': 'Add to cart',
    'صورة توضيحية': 'Illustrative',
    'عرض': 'Offer',
    'يُصرف بوصفة': 'Rx only',
    'بدون وصفة': 'OTC',
    'اسأل على واتساب': 'Ask on WhatsApp',
    'اسأل عن السعر والتوفر': 'Ask price & availability',
    'السلة فارغة. أضف منتجات من الأقسام.': 'Your cart is empty. Add products from the categories.',
    'السعر يُؤكد عند الطلب': 'Price confirmed on order',
    'الإجمالي يُؤكد على واتساب': 'Total confirmed on WhatsApp',
    'الاسم (اختياري)': 'Name (optional)',
    'الجوال (اختياري)': 'Mobile (optional)',
    'طريقة الاستلام': 'Handover',
    'الاستلام من الصيدلية': 'Pickup from pharmacy',
    'توصيل': 'Delivery',
    'أرسل الطلب عبر واتساب': 'Send the order on WhatsApp',
    'يفتح واتساب برسالة مجهزة بتفاصيل طلبك لإرسالها للصيدلية.': 'Opens WhatsApp with your order details ready to send.',
    'بعض المنتجات بلا سعر، يُؤكد الإجمالي على واتساب.': 'Some items have no price; the total is confirmed on WhatsApp.',
    'ما زال هذا القسم فارغًا. أي منتج تضيفه من لوحة التحكم في هذا القسم يظهر هنا تلقائيًا.': 'This section is still empty. Any product the pharmacy adds to it appears here automatically.',
    'مكملات غذائية ومنتجات عناية بالوزن فقط — لا تُعرض هنا أدوية التخسيس الموصوفة، وأسعارها استرشادية.': 'Supplements and weight-care products only — prescription weight-loss medicines are not shown, and prices are indicative.',
    'السعر المرجعي لهيئة الغذاء والدواء': 'SFDA reference price',
    /* categories */
    'العناية بالبشرة': 'Skincare',
    'الفيتامينات والمكملات': 'Vitamins & supplements',
    'الأم والطفل': 'Mother & baby',
    'ألبان': 'Milk',
    'حفاظات': 'Diapers',
    'العناية الشخصية': 'Personal care',
    'رشاقتك': 'Weight care',
    'الأدوية': 'Medicines',
    'الصحة الجنسية': 'Sexual health',
    /* categories drawer */
    'مسكنات الألم': 'Pain relief',
    'خافضات الحرارة': 'Fever reducers',
    'أدوية الكحة': 'Cough medicines',
    'نزلات البرد والإنفلونزا': 'Cold & flu',
    'عناية للبشرة الدهنية': 'Oily skin care',
    'عناية للبشرة الحساسة': 'Sensitive skin care',
    'عناية للبشرة الجافة': 'Dry skin care',
    'العناية بالشعر': 'Hair care',
    'منتجات العناية الأخرى': 'Other care products',
    'باراسيتامول وإيبوبروفين ومسكنات بدون وصفة': 'Paracetamol, ibuprofen and OTC painkillers',
    'باراسيتامول وإيبوبروفين — شراب وأقماع وأقراص': 'Paracetamol and ibuprofen — syrup, suppositories, tablets',
    'مهدئات السعال ومذيبات البلغم بدون وصفة': 'OTC cough suppressants and expectorants',
    'تركيبات البرد: مسكن مع مضاد احتقان أو حساسية': 'Cold formulas: painkiller with decongestant or antihistamine',
    'غسول جل وترطيب خفيف غير دهني': 'Gel cleansers and light oil-free moisturisers',
    'تركيبات لطيفة مهدئة للبشرة': 'Gentle soothing formulas',
    'ترطيب عميق وكريمات مغذية': 'Deep hydration and nourishing creams',
    'شامبو وبلسم وسيروم ومنتجات الشعر': 'Shampoo, conditioner, serum and hair products',
    'مطهرات وعناية شخصية عامة': 'Antiseptics and general personal care'
  };

  /* strings that carry numbers or change with the data */
  var R = [
    [/^السلة \((\d+)\)$/, 'Cart ($1)'],
    [/^السلة: (\d+) منتج$/, 'Cart: $1 items'],
    [/^الإجمالي التقريبي: (.+)$/, 'Estimated total: $1'],
    [/^باقي (\d+) فقط$/, 'Only $1 left'],
    [/^متوفر · العدد (\d+)$/, 'In stock · $1'],
    [/^([\d.,]+) ر\.س للقطعة$/, '$1 each'],
    [/^([\d.,]+) للقطعة$/, '$1 each'],
    [/^المادة الفعالة: (.*?) —$/, 'Active ingredient: $1'],
    [/^المادة الفعالة: (.+)$/, 'Active ingredient: $1'],
    [/^(\d+) بدائل$/, '$1 alternatives'],
    [/^(\d+) بديل$/, '$1 alternative'],
    [/^سجّل أدويتك .+$/, 'Save the medicines you repeat every month once, and from your second order you get a special discount on your monthly medicines — ordered each month with one WhatsApp tap.'],
    [/^قائمتك محفوظة على جهازك فقط\..+$/, 'Your list is saved on this device only. Prescription medicines still need their prescription sent on WhatsApp, and the pharmacist reviews it before dispensing. SFDA rules apply.'],
    [/^أرسل صورة الوصفة على واتساب الصيدلية.+$/, 'Send a photo of your prescription on the pharmacy WhatsApp and we will deliver your medicines. A licensed pharmacist reviews every prescription before dispensing, and dispensing is subject to the national tracking system. No health data is stored in the app.'],
    [/^متجر صيدليات Blue: .+$/, 'Blue Pharmacy store: skincare, vitamins and mother-and-baby products at pharmacy prices. Collect your order in the cart and send it on WhatsApp; payment on delivery.'],
    [/^أسعار استرشادية، وأسعار الأدوية هي سعر .+$/, 'Prices are indicative; medicine prices follow the SFDA reference price. Prescription medicines and unpriced items are ordered on WhatsApp.'],
    [/^فئات جاهزة .+$/, 'Quick-browse categories — over-the-counter medicines only; prescription medicines never appear here.'],
    [/^(.+)\. المصنف رسميًا «بدون وصفة» فقط — أسعار الهيئة المعروضة رسمية استرشادية\.$/, '$1. Over-the-counter per SFDA classification only — the SFDA prices shown are indicative.']
  ];

  var O = new WeakMap();     /* text node -> original Arabic */
  var OA = new WeakMap();    /* element -> {attr: original} */
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  function toEn(s) {
    var k = s.trim();
    if (!k) return null;
    var out = null;
    if (D[k] !== undefined) out = s.replace(k, function () { return D[k]; });
    for (var i = 0; !out && i < R.length; i++) {
      if (R[i][0].test(k)) out = s.replace(k, function (m) { return m.replace(R[i][0], R[i][1]); });
    }
    if (out === null && /ر\.س/.test(k)) out = s;
    if (out === null) return null;
    return out.replace(/ر\.س/g, 'SAR');
  }

  function walk(node) {
    if (node.nodeType === 3) {
      var cur = node.nodeValue;
      if (!cur || !cur.trim()) return;
      if (!O.has(node)) O.set(node, cur);
      var src = O.get(node);
      var out = toEn(src);
      if (out !== null && cur !== out) node.nodeValue = out;
      return;
    }
    if (node.nodeType !== 1) return;
    for (var a = 0; a < ATTRS.length; a++) {
      var at = ATTRS[a], v = node.getAttribute(at);
      if (!v) continue;
      var store = OA.get(node) || {};
      if (store[at] === undefined) store[at] = v;
      OA.set(node, store);
      var e = toEn(store[at]);
      if (e !== null && v !== e) node.setAttribute(at, e);
    }
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) walk(kids[i]);
  }

  function restore(node) {
    if (node.nodeType === 3) {
      if (O.has(node)) node.nodeValue = O.get(node);
      return;
    }
    if (node.nodeType !== 1) return;
    var store = OA.get(node);
    if (store) for (var at in store) node.setAttribute(at, store[at]);
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) restore(kids[i]);
  }

  var btn, busy = false;
  function paint() {
    var en = LANG === 'en';
    document.documentElement.lang = en ? 'en' : 'ar';
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.body.classList.toggle('lang-en', en);
    if (btn) btn.setAttribute('aria-label', en ? 'التبديل إلى العربية' : 'Switch to English');
    if (en) { walk(document.body); if (document.title) { var t = toEn(document.title); if (t) document.title = t; } }
    else { restore(document.body); document.title = 'صيدليات Blue'; }
  }

  function setLang(l) {
    LANG = l === 'en' ? 'en' : 'ar';
    try { localStorage.setItem(KEY, LANG); } catch (e) {}
    paint();
  }

  function build() {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'langBtn';
    btn.className = 'langbtn';
    btn.innerHTML = '<span class="l-ar">ع</span><span class="l-sep">|</span><span class="l-en">EN</span>';
    btn.onclick = function () { setLang(LANG === 'en' ? 'ar' : 'en'); };
    var tb = document.querySelector('.toolbar');
    if (tb) tb.appendChild(btn);
  }

  function start() {
    build();
    paint();
    if (typeof MutationObserver === 'undefined') return;
    var mo = new MutationObserver(function (muts) {
      if (LANG !== 'en' || busy) return;
      busy = true;
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) walk(added[j]);
      }
      busy = false;
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
