/* the lines of islam/book*.js that need a voice, as JSON {en: {lesson-n: text}, ar: {lesson-n: text}} */
global.window = global; const p = require('path').join(__dirname, '..', 'islam'); require('fs').readdirSync(p).filter(f => /^book\d.*\.js$/.test(f)).sort().forEach(f => require(p + '/' + f));
const o = {en: {}, ar: {}}, W = {"rak‘ah": 'rakah', "rak‘ahs": 'rakahs', "mu’athin": 'moo-athin', 'du’a': 'dua', '…': ', '};
const c = s => { s = s.replace(/ﷺ/g, ', peace be upon him, ').replace(/[‘’]/g, "'").replace(/mu'athin/gi, 'mu-athin').replace(/rak'ah/g, 'rakah').replace(/^\d\. /, '').replace(/…/g, ', ').replace(/\(\w[^)]*\)/g, m => ', ' + m.slice(1, -1) + ',').replace(/^, /, '').replace(/ +/g, ' ').replace(/ ,/g, ',').replace(/,\s*([.!?:,])/g, '$1').trim(); return /[.!?]$/.test(s) ? s : s + '.'; };
for(const [id, L] of Object.entries(ISL)){ L.i.forEach((x, n) => o.en[id + '-' + (n + 1)] = [x[1].split('|')[1]].concat((x[2] || []).map(z => z.split('|')[2])).map(c).join(' ')); (L.say || []).forEach((s, n) => { if(!s[4]) o.ar[id + '-' + (n + 1)] = s[0]; }); }
console.log(JSON.stringify(o));
