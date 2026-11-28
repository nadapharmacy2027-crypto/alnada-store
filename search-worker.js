// عامل بحث خارج الخيط الرئيسي: جلب الشرائح وتحليلها وترشيحها وترتيبها هنا حتى لا تتجمد الواجهة
importScripts('aliases.js');

self.onmessage = async e => {
  const { id, jobs, q } = e.data;
  const X = self.SEARCHX;
  const sRows = [], cRows = [];
  const seen = new Set();
  let sTot = 0, cTot = 0;
  for (const job of jobs) {
    try {
      const r = await fetch(job.url);
      if (!r.ok) continue;
      const arr = await r.json();
      for (const it of arr) {
        if (q) {
          const prep = job.src === 'sfda' ? X.prepFields([it[0], it[1]]) : X.prepFields([it[0], it[1], it[2]]);
          const sc = X.scoreRecord(prep, q);
          if (!sc) continue;
          if (job.src === 'sfda') {
            const k = it[0] + '|' + it[2];
            if (seen.has(k)) continue; seen.add(k);
            sTot++; sRows.push({ it, sc });
          } else { cTot++; cRows.push({ it, sc }); }
        } else {
          // وضع التصفح (بلا استعلام): أول النتائج كما هي
          if (job.src === 'sfda') { sTot++; if (sRows.length < 300) sRows.push({ it, sc: 0 }); }
          else { cTot++; if (cRows.length < 300) cRows.push({ it, sc: 0 }); }
        }
      }
    } catch (_) {}
    await new Promise(res => setTimeout(res, 0)); // إتاحة استقبال رسالة جديدة بين الشرائح
  }
  sRows.sort((a, b) => b.sc - a.sc);
  cRows.sort((a, b) => b.sc - a.sc);
  self.postMessage({
    id,
    sfda: { rows: sRows.slice(0, 300).map(r => r.it), total: sTot },
    cosm: { rows: cRows.slice(0, 300).map(r => r.it), total: cTot }
  });
};
