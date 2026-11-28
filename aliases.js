// بحث ثنائي اللغة: توحيد عربي/لاتيني، ترميز صوتي، وجدول مرادفات للأدوية والمواد والماركات
// يُستخدم في الصفحة وداخل عامل البحث (importScripts)
(function (root) {
'use strict';

function norm(t) {
  t = (t == null ? '' : String(t)).toLowerCase();
  t = t.replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); });
  t = t.replace(/[۰-۹]/g, function (d) { return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); });
  t = t.replace(/[ً-ْٰـ]/g, '');
  t = t.replace(/[أإآٱ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
  t = t.replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  t = t.replace(/[^\u0600-\u06FFa-z0-9%+&.\-\s]/g, ' ');
  t = t.replace(/\s+/g, ' ').trim();
  return t;
}

var AR2LAT_MAP = {
  'ا': 'a', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'h', 'خ': 'kh', 'د': 'd',
  'ذ': 'th', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd', 'ط': 't',
  'ظ': 'z', 'ع': 'a', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm',
  'ن': 'n', 'ه': 'h', 'و': 'o', 'ي': 'i', 'ء': '', 'ؤ': 'o', 'ئ': 'i', 'آ': 'a',
  'أ': 'a', 'إ': 'i', 'ى': 'a', 'ة': 'a'
};
function ar2lat(t) {
  var out = '';
  for (var i = 0; i < t.length; i++) {
    var c = t[i];
    out += (AR2LAT_MAP[c] !== undefined) ? AR2LAT_MAP[c] : c;
  }
  return out.replace(/\s+/g, ' ').trim();
}
function hasArabic(t) { return /[\u0600-\u06FF]/.test(t); }

// مجموعات مرادفات: كل صف مصطلحات مترادفة (عربي/إنجليزي) لنفس الدواء أو المادة أو الماركة
var GROUPS = [
['panadol','بنادول','بانادول'],
['panadol extra','بنادول اكسترا','بانادول اكسترا'],
['panadol night','بنادول نايت'],
['panadol cold','بنادول كولد'],
['paracetamol','باراسيتامول','براسيتامول','acetaminophen','اسيتامينوفين','استامينوفين'],
['adol','ادول','أدول'],
['fevadol','فيفادول'],
['panadrex','بانادركس'],
['ibuprofen','ايبوبروفين','ابيبروفين','brufen','بروفين','برووفين'],
['profinal','بروفينال'],
['ketofan','كيتوفان','ketoprofen','كيتوبروفين'],
['voltaren','فولتارين','diclofenac','ديكلوفيناك','ديكلوفين'],
['cataflam','كتافلام'],
['rapidus','رابيدوس'],
['aspirin','اسبرين','أسبرين','aspocid','اسبوسيد'],
['naproxen','نابروكسين'],
['ponstan','بونستان','mefenamic','ميفيناميك'],
['solpadeine','سولبادين'],
['tramadol','ترامادول','tramal','ترامال'],
['celebrex','سيليبريكس','celecoxib','سيليكوكسيب'],
['arcoxia','اركوكسيا','اركوسيا','etoricoxib','ايتوريكوكسيب'],
['mobic','موبيك','meloxicam','ميلوكسيكام'],
['tylenol','تايلينول'],
['flutab','فلوتاب'],
['123','١٢٣','one two three'],
['zyrtec','زيرتك','زيرتيك','cetirizine','سيتريزين','ستريزين'],
['claritin','كلاريتين','loratadine','لوراتادين'],
['telfast','تلفاست','allegra','اليجرا','اليجري','fexofenadine','فيكسوفينادين'],
['xyzal','زايزال','levocetirizine','ليفوسيتريزين'],
['aerius','ايريوس','desloratadine','ديسلوراتادين'],
['phenergan','فينيرجان','promethazine','بروميثازين'],
['avil','افيل'],
['histazine','هيستازين'],
['singulair','سينجولير','montelukast','مونتيلوكاست'],
['amoxil','اموكسيل','اموكسل','amoxicillin','اموكسيسيلين','اموكسسيلين'],
['augmentin','اوجمنتين','أوجمنتين'],
['klacid','كلاسيد','clarithromycin','كلاريثروميسين'],
['zithromax','زيثروماكس','azithromycin','ازيثروميسين','ازيثرومايسين'],
['ciprofloxacin','سيبروفلوكساسين','cipro','سيبرو'],
['flagyl','فلاجيل','metronidazole','ميترونيدازول','مترونيدازول'],
['doxycycline','دوكسيسيكلين','vibramycin','فيبراميسين'],
['keflex','كيفلكس','cephalexin','سيفالكسين'],
['suprax','سوبراكس','cefixime','سيفيكسيم'],
['zinnat','زينات','cefuroxime','سيفيوروكسيم'],
['bactrim','باكتريم','septrin','سيبترين'],
['nexium','نيكسيوم','esomeprazole','ايزوميبرازول','إيزوميبرازول'],
['omeprazole','اوميبرازول','أوميبرازول','losec','لوسيك'],
['pantoprazole','بانتوبرازول','controloc','كونترولوك'],
['gaviscon','جافيسكون','جافسكون'],
['zantac','زانتاك','ranitidine','رانيتيدين'],
['famotidine','فاموتيدين'],
['motilium','موتيليوم','domperidone','دومبيريدون'],
['imodium','ايموديوم','loperamide','لوبيراميد'],
['buscopan','بسكوبان','hyoscine','هيوسين'],
['smecta','سميكتا'],
['enterol','انتيرول'],
['duphalac','دوفالاك','lactulose','لاكتيلوز'],
['movicol','موفيكول'],
['ors','محلول الجفاف','محلول معالجة الجفاف','rehydration'],
['fucidin','فيوسيدين','fusidic','فيوسيديك'],
['bepanthen','بيبانثين'],
['sudocrem','سودوكريم','سودوكريم'],
['betadine','بيتادين','povidone','بوفيدون'],
['elica','ايليكا','mometasone','موميتازون'],
['hydrocortisone','هيدروكورتيزون'],
['lamisil','لاميسيل','terbinafine','تيربينافين'],
['canesten','كانستين','clotrimazole','كلوتريمازول'],
['daktarin','داكتارين','miconazole','ميكونازول'],
['diflucan','ديفلوكان','fluconazole','فلوكونازول'],
['roaccutane','رواكيوتان','روأكيوتان','isotretinoin','ايزوتريتينوين'],
['differin','ديفرين','adapalene','ادابالين'],
['zovirax','زوفيراكس','acyclovir','اسيكلوفير','اسيكلوفير'],
['tamiflu','تاميفلو'],
['centrum','سنتروم'],
['vitamin c','فيتامين سي','فيتامين ج','ascorbic','اسكوربيك'],
['vitamin d','فيتامين د','فيتامين دال','cholecalciferol','كوليكالسيفيرول'],
['vitamin b12','فيتامين ب12','فيتامين ب 12'],
['calcium','كالسيوم','caltrate','كالترات'],
['iron','حديد','feroglobin','فيروجلوبين','ferrous','فيروس'],
['folic acid','حمض الفوليك','فوليك اسيد'],
['omega 3','اوميغا 3','اوميجا 3','زيت السمك','fish oil'],
['jamieson','جاميسون'],
['pregnacare','بريجناكير','بريجناكير'],
['elevit','اليفيت','إليفيت'],
['biotin','بيوتين'],
['collagen','كولاجين'],
['magnesium','مغنيسيوم','ماغنيسيوم'],
['zinc','زنك'],
['multivitamin','مالتي فيتامين','فيتامينات متعدده','فيتامينات'],
['glucosamine','جلوكوزامين'],
['creatine','كرياتين'],
['whey protein','واي بروتين','بروتين'],
['protein shake','بروتين شيك','دايت شيك'],
['melatonin','ميلاتونين'],
['coq10','كوكيو 10','كيو 10'],
['glucophage','جلوكوفاج','metformin','ميتفورمين'],
['insulin','انسولين','أنسولين'],
['januvia','جانوفيا','sitagliptin','سيتاجلبتين'],
['amaryl','اماريل','glimepiride','جليميبيريد'],
['lipitor','ليبيتور','atorvastatin','اتورفاستاتين'],
['crestor','كريستور','rosuvastatin','روسوفاستاتين'],
['zocor','زوكور','simvastatin','سيمفاستاتين'],
['plavix','بلافيكس','clopidogrel','كلوبيدوجريل'],
['concor','كونكور','bisoprolol','بيسوبرولول'],
['norvasc','نورفاسك','amlodipine','املوديبين'],
['cozaar','كوزار','losartan','لوزارتان'],
['diovan','ديوفان','valsartan','فالسارتان'],
['atacand','اتاكاند','candesartan','كانديسارتان'],
['zestril','زيستريل','lisinopril','ليسينوبريل'],
['capoten','كابوتن','captopril','كابتوبريل'],
['lasix','لازيكس','furosemide','فيوروسيميد','فيروسيميد'],
['aldactone','الداكتون','spironolactone','سبيرونولاكتون'],
['euthyrox','يوثيروكس','eltroxin','التروكسين','levothyroxine','ليفوثيروكسين','ثيروكسين'],
['warfarin','وارفارين','marevan','ماريفان'],
['xarelto','زاريلتو','rivaroxaban','ريفاروكسابان'],
['eliquis','اليكيس','apixaban','ابيكسابان'],
['viagra','فياجرا','sildenafil','سيلدينافيل'],
['cialis','سياليس','tadalafil','تادالافيل'],
['lexapro','ليكسابرو','escitalopram','اسيتالوبرام'],
['cipralex','سيبرالكس'],
['prozac','بروزاك','fluoxetine','فلوكستين'],
['zoloft','زولوفت','sertraline','سيرترالين'],
['paxil','باكسيل','paroxetine','باروكستين'],
['effexor','ايفكسور','venlafaxine','فينلافاكسين'],
['xanax','زاناكس','alprazolam','البرازولام'],
['valium','فاليوم','diazepam','ديازيبام'],
['ativan','اتيفان','lorazepam','لورازيبام'],
['lyrica','ليريكا','pregabalin','بريجابالين'],
['neurontin','نيورونتين','gabapentin','جابابنتين'],
['tegretol','تيجريتول','carbamazepine','كاربامازيبين'],
['depakine','ديباكين','valproate','فالبروات'],
['seroquel','سيروكويل','quetiapine','كويتيابين'],
['zyprexa','زيبريكسا','olanzapine','اولانزابين'],
['risperdal','ريسبردال','risperidone','ريسبيريدون'],
['abilify','ابيليفاي','aripiprazole','اريبيبرازول'],
['stilnox','ستيلنوكس','zolpidem','زولبيديم'],
['ventolin','فينتولين','salbutamol','سالبوتامول'],
['symbicort','سيمبيكورت'],
['pulmicort','بولميكورت','budesonide','بوديزونيد'],
['seretide','سيريتايد'],
['spiriva','سبيريفا'],
['mucosolvan','ميوكوسولفان','ambroxol','امبروكسول'],
['bisolvon','بيسولفون','bromhexine','برومهيكسين'],
['otrivin','اوتريفين','xylometazoline','زيلوميتازولين'],
['flixonase','فليكسونيز','fluticasone','فلوتيكازون'],
['avamys','افاميس'],
['nasonex','نازونكس'],
['refresh','ريفريش','artificial tears','دموع صناعيه'],
['systane','سيستان'],
['tobrex','توبريكس','tobramycin','توبراميسين'],
['ciloxan','سيلوكسان','ciprofloxacin eye'],
['diane','ديان'],
['yasmin','ياسمين'],
['marvelon','مارفيلون'],
['duphaston','دوفاستون'],
['clomid','كلوميد'],
['aptamil','ابتاميل'],
['nan','نان'],
['similac','سيميلاك'],
['cerelac','سيريلاك'],
['pampers','بامبرز','حفاضات','حفائض'],
['baby milk','حليب اطفال','حليب رضع'],
['johnsons','جونسون','جونسونز'],
['sebamed','سيباميد'],
['cetaphil','سيتافيل'],
['cerave','سيرافي','سيرافيه'],
['la roche posay','لاروش بوزيه','لاروش','laroche','anthelios','انثيليوس','effaclar','افاكلار'],
['eucerin','يوسرين','hyaluron','هيالورون'],
['neutrogena','نيوتروجينا','hydro boost','هيدرو بوست'],
['nivea','نيفيا'],
['bioderma','بيوديرما','sensibio','سينسيبيو'],
['vichy','فيشي'],
['avene','افين'],
['uriage','يورياج'],
['himalaya','هيمالايا'],
['dettol','ديتول'],
['dove','دوف'],
['lux','لوكس'],
['pantene','بانتين'],
['head and shoulders','هيد اند شولدرز','هيد اند شولدر'],
['clear','كلير'],
['loreal','لوريال'],
['garnier','غارنييه','جارنييه'],
['maybelline','ميبيلين'],
['nuxe','نوكس'],
['olay','ولاي','اوليه'],
['aveeno','افينو'],
['vaseline','فازلين'],
['colgate','كولجيت'],
['sensodyne','سنسوداين'],
['listerine','ليسترين'],
['parodontax','بارودونتاكس'],
['sunscreen','واقي شمس','واقي الشمس','صن بلوك','sun block','sun screen'],
['moisturizer','مرطب','كريم مرطب'],
['cleanser','غسول','منظف'],
['shampoo','شامبو'],
['conditioner','بلسم'],
['perfume','عطر','عطور','fragrance'],
['makeup','مكياج'],
['lipstick','احمر شفاه','روج'],
['mascara','ماسكرا'],
['foundation','كريم اساس','فاونديشن'],
['retinol','ريتينول'],
['niacinamide','نياسيناميد'],
['hyaluronic','هيالورونيك','حمض الهيالورونيك'],
['l carnitine','كارنتين','ال كارنتين','ال-كارنتين','carnitine'],
['green tea','شاي اخضر','الشاي الاخضر'],
['chromium','كروميوم'],
['psyllium','سيليوم','سيليوم','الياف'],
['orlistat','اورليستات','xenical','زينيكال'],
['apple cider vinegar','خل التفاح'],
['whitening','تبييض','مبيض'],
['acne','حب الشباب'],
['hair loss','تساقط الشعر'],
['minoxidil','مينوكسيديل'],
['dermatitis','التهاب الجلد'],
['fever','خافض حراره','حراره','سخونه'],
['cough','كحه','سعال'],
['sore throat','التهاب الحلق','الم الحلق'],
['allergy','حساسيه'],
['antibiotic','مضاد حيوي'],
['painkiller','مسكن','مسكنات'],
['diarrhea','اسهال'],
['constipation','امساك'],
['vitamins','فيتامينات']
];

// فهرس: المصطلح الموحد -> مجموعة مرادفاته الموحدة + الترميز الصوتي للعربية
var ALIAS = {};
function regGroup(terms) {
  var norms = [];
  for (var i = 0; i < terms.length; i++) {
    var n = norm(terms[i]);
    if (!n) continue;
    norms.push(n);
    if (hasArabic(n)) {
      var tr = ar2lat(n);
      if (norms.indexOf(tr) < 0) norms.push(tr);
    }
  }
  for (var j = 0; j < norms.length; j++) {
    if (!ALIAS[norms[j]]) ALIAS[norms[j]] = norms;
  }
}
for (var g = 0; g < GROUPS.length; g++) regGroup(GROUPS[g]);

// تقريب إملائي خفيف: مسافة تحرير <= maxD مع خروج مبكر
function lev1(a, b, maxD) {
  var la = a.length, lb = b.length;
  if (Math.abs(la - lb) > maxD) return maxD + 1;
  var prev = [], cur = [], i, j;
  for (j = 0; j <= lb; j++) prev[j] = j;
  for (i = 1; i <= la; i++) {
    cur[0] = i;
    var rowMin = i;
    for (j = 1; j <= lb; j++) {
      var cost = a[i - 1] === b[j - 1] ? 0 : 1;
      var v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      cur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > maxD) return maxD + 1;
    var t = prev; prev = cur; cur = t;
  }
  return prev[lb];
}

// متغيرات التوكن: الأصل + الترميز الصوتي + المرادفات
function tokenVariants(tok) {
  var vs = [tok];
  var tr = hasArabic(tok) ? ar2lat(tok) : null;
  if (tr && tr !== tok) vs.push(tr);
  var grp = ALIAS[tok] || (tr ? ALIAS[tr] : null);
  if (grp) for (var i = 0; i < grp.length; i++) if (vs.indexOf(grp[i]) < 0) vs.push(grp[i]);
  // تقريب صوتي مقابل جدول المرادفات (لالتقاط كتابات صوتية مثل باراسيتامول -> paracetamol عبر المرادفات)
  if (tr) {
    for (var k in ALIAS) {
      if (k.length >= 4 && Math.abs(k.length - tr.length) <= 2 && lev1(tr, k, tr.length >= 8 ? 2 : 1) <= (tr.length >= 8 ? 2 : 1)) {
        var g2 = ALIAS[k];
        for (var m = 0; m < g2.length; m++) if (vs.indexOf(g2[m]) < 0) vs.push(g2[m]);
      }
    }
  }
  return vs;
}

// درجة توكن واحد ضد حقول سجل (موحّدة) + نسخها الصوتية
function fieldScore(variants, fields, fieldsTr) {
  var best = 0;
  for (var v = 0; v < variants.length; v++) {
    var tok = variants[v];
    if (!tok) continue;
    for (var f = 0; f < fields.length; f++) {
      var s = scoreOne(tok, fields[f]);
      if (s > best) best = s;
    }
    if (fieldsTr) for (var f2 = 0; f2 < fieldsTr.length; f2++) {
      var s2 = scoreOne(tok, fieldsTr[f2]);
      if (s2 > best) best = s2;
    }
  }
  return best;
}
function scoreOne(tok, field) {
  if (!field) return 0;
  var words = field.split(' ');
  for (var i = 0; i < words.length; i++) {
    if (words[i] === tok) return 3;
  }
  for (var j = 0; j < words.length; j++) {
    if (words[j].indexOf(tok) === 0) return 2;
  }
  if (field.indexOf(tok) >= 0) return 1;
  if (tok.length >= 4) {
    var maxD = tok.length >= 8 ? 2 : 1;
    for (var k = 0; k < words.length; k++) {
      var w = words[k];
      if (Math.abs(w.length - tok.length) <= maxD && lev1(tok, w, maxD) <= maxD) return 1;
    }
  }
  return 0;
}

// يبني حالة السجل مرة واحدة: الحقول الموحدة والنسخ الصوتية
function prepFields(texts) {
  var fields = [], fieldsTr = [];
  for (var i = 0; i < texts.length; i++) {
    if (!texts[i]) continue;
    var n = norm(texts[i]);
    if (!n) continue;
    fields.push(n);
    if (hasArabic(n)) fieldsTr.push(ar2lat(n));
  }
  return { fields: fields, fieldsTr: fieldsTr };
}

// درجة سجل كامل: يجب أن تتطابق كل التوكنات؛ المجموع يرتب النتائج
function scoreRecord(prep, rawQuery) {
  var toks = norm(rawQuery).split(' ').filter(Boolean);
  if (!toks.length) return 0;
  var total = 0;
  for (var i = 0; i < toks.length; i++) {
    var s = fieldScore(tokenVariants(toks[i]), prep.fields, prep.fieldsTr);
    if (!s) return 0;
    total += s;
  }
  return total;
}

root.SEARCHX = {
  norm: norm, ar2lat: ar2lat, hasArabic: hasArabic,
  tokenVariants: tokenVariants, prepFields: prepFields, scoreRecord: scoreRecord,
  firstLetters: function (rawQuery) {
    // أحرف أولى محتملة للبحث في الفهارس اللاتينية (من الاستعلام ومن المرادفات الإنجليزية)
    var toks = norm(rawQuery).split(' ').filter(Boolean);
    var letters = [];
    function addL(c) {
      c = (c || '').toUpperCase();
      if (/[A-Z]/.test(c) && letters.indexOf(c) < 0) letters.push(c);
    }
    for (var i = 0; i < toks.length && letters.length < 4; i++) {
      var vs = tokenVariants(toks[i]);
      for (var j = 0; j < vs.length && letters.length < 4; j++) {
        if (!hasArabic(vs[j])) addL(vs[j][0]);
      }
    }
    return letters;
  },
  arabicFirstLetters: function (rawQuery) {
    var toks = norm(rawQuery).split(' ').filter(Boolean);
    var letters = [];
    function addA(c) {
      c = ({'أ':'ا','إ':'ا','آ':'ا','ٱ':'ا','ة':'ه','ى':'ي'})[c] || c;
      if (/[\u0600-\u06FF]/.test(c) && letters.indexOf(c) < 0) letters.push(c);
    }
    for (var i = 0; i < toks.length && letters.length < 3; i++) {
      var vs = tokenVariants(toks[i]);
      for (var j = 0; j < vs.length && letters.length < 3; j++) {
        if (hasArabic(vs[j])) addA(vs[j][0]);
      }
    }
    return letters;
  }
};
})(typeof self !== 'undefined' ? self : window);
