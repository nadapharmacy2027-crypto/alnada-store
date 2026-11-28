// عامل البحث: جلب أجزاء البيانات وتحليلها وترشيحها خارج الخيط الرئيسي حتى لا تتجمد الواجهة
self.onmessage = async e => {
  const { id, kind, jobs, q } = e.data;
  const tokens = (q || '').toUpperCase().split(/\s+/).filter(Boolean);
  const raw = (q || '').trim();
  const rows = [];
  const seen = new Set();
  let total = 0;
  for (const url of jobs) {
    try {
      const r = await fetch(url);
      if (!r.ok) continue;
      const arr = await r.json();
      for (const it of arr) {
        let ok;
        if (kind === 'sfda') {
          ok = !tokens.length || tokens.every(w => (it[0] + ' ' + (it[1] || '')).toUpperCase().includes(w));
          if (ok) {
            const k = it[0] + '|' + it[2];
            if (seen.has(k)) ok = false; else seen.add(k);
          }
        } else {
          ok = !raw || (it[0] + ' ' + (it[1] || '') + ' ' + (it[2] || '')).includes(raw);
        }
        if (ok) { total++; if (rows.length < 300) rows.push(it); }
      }
    } catch (_) {}
    await new Promise(res => setTimeout(res, 0));
  }
  self.postMessage({ id, rows, total });
};
