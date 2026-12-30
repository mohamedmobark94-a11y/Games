/* TQOne: what every book of Mohamed's shares, so a student knows the place and the way of the lesson at once (Mohamed 2026-12-29).
   TQOne.brand(book, lang, base) → his emblem and name, and the subject's ribbon · book: 'noor' | 'taj' | 'isl' | 'quran'
   TQOne.steps(list, now, lang) → the steps of the lesson under the same five headings. list: [[heading, html, the step's own name], …] in order.
   Headings: s start · l learn · p practise · g games · m my mission. No step is added, removed or renamed here. */
window.TQOne = (() => {
  const B = {noor: ['نور البيان', 'Reading', '#1769A6'], taj: ['التجويد', 'Tajweed', '#6E45A3'], isl: ['الإسلاميات', 'Islamic Studies', '#12804A'], quran: ['القرآن', 'Qur’an', '#A56A12']},
    H = {s: ['نبدأ', 'Start'], l: ['نتعلّم', 'Learn'], p: ['نتدرّب', 'Practise'], g: ['ألعاب', 'Games'], m: ['مهمّتي', 'My mission']};
  const two = (a, lang) => lang === 'en' ? a[1] : a[0] + (lang === 'both' ? '<small>' + a[1] + '</small>' : '');
  return {
    brand: (k, lang, base) => '<span class="tq1"><img alt="" src="' + (base || '../') + 'assets/brand/emblem.svg"><b>' + two(['محمد مبارك', 'Mohamed Mobark'], lang) + '</b></span><span class="tq1r" style="--rb:' + B[k][2] + '"><span>' + two(B[k], lang) + '</span></span>',
    steps: (list, now, lang) => { const g = []; list.forEach((x, i) => { const l = g[g.length - 1]; if(l && l.h === x[0]) l.b.push([x[1], i]); else g.push({h: x[0], b: [[x[1], i]]}); });
      return '<div class="tq1g">' + g.map(z => { const a = z.b[0][1], b = z.b[z.b.length - 1][1]; return '<div style="flex:' + z.b.length + '" class="' + (now >= a && now <= b ? 'now' : now > b ? 'past' : '') + '"><b>' + (z.b.length === 1 && z.b[0][0].replace(/<i>.*?<\/i>/g, '').replace(/<span class="en2">.*?<\/span>/g, '').replace(/<[^>]+>/g, '').trim() === H[z.h][lang === 'en' ? 1 : 0] ? '&nbsp;' : H[z.h][lang === 'en' ? 1 : 0]) + '</b><div>' + z.b.map(x => x[0]).join('') + '</div></div>'; }).join('') + '</div>'; },
    /* noor keeps its row and only moves the mark */
    move: box => box.querySelectorAll('.tq1g>div').forEach((g, i, a) => { const on = [...a].findIndex(x => x.querySelector('.on')); g.className = i === on ? 'now' : i < on ? 'past' : ''; })
  };
})();
