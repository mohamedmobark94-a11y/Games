/* Idgham, iqlab, ikhfa, and the four rules side by side: same shape as izhar in lessons.js. Explanations are our own words; numbers are plates of «التجويد المصوّر» (Dr Ayman Suwaid), «ق» = «القول السديد في علم التجويد» with its page. Verses: Tuhfat al-Atfal, checked in Shamela (book 9632, p. 2–3). */
(function(){
const TOP = ['ـنْ', 'ـًـٍـٌ'];
/* every letter: name, picture, plate, place, how to say it */
const S = (ar, en, f, p, pa, pe, ha, he) => ({n: [ar, en], f, p, pl: [pa, pe], h: [ha, he]}), I = TJL.izhar, LET = window.TJLET = {
  'ن': S('النون', 'Noon', 'f-nun', 112, 'طرف اللسان مع لثة الأسنان العليا', 'tip of the tongue, on the gum behind the top teeth', 'طرف اللسان خلف الأسنان العليا، ومعه صوت من الأنف.', 'Tongue tip behind the top teeth, with sound through your nose: n in “no”.'),
  'ي': S('الياء', 'Yaa', 'f-ya', 105, 'وسط اللسان مع وسط الحنك الأعلى', 'middle of the tongue, close to the roof of the mouth', 'نرفع وسط اللسان نحو سقف الفم.', 'Lift the middle of your tongue: y in “yes”.'),
  'م': S('الميم', 'Meem', 'f-meem', 122, 'انطباق الشفتين، مع غنّة من الأنف', 'both lips closed, with sound through the nose', 'نطبق الشفتين، والصوت من الأنف.', 'Close your lips and hum through your nose: m in “me”.'),
  'و': S('الواو', 'Waw', 'f-waw', 120, 'انضمام الشفتين إلى الأمام', 'both lips rounded and pushed forward', 'نضمّ الشفتين إلى الأمام.', 'Round your lips: w in “we”.'),
  'ل': S('اللام', 'Laam', 'f-lam', 109, 'أدنى حافتي اللسان إلى طرفه', 'the front edge of the tongue', 'مقدّمة اللسان تلمس اللثة العليا.', 'The front of your tongue touches the gum: a light l in “leaf”.'),
  'ر': S('الراء', 'Raa', 'f-ra', 113, 'طرف اللسان مع اللثة، قريبًا من النون', 'tip of the tongue and the gum, close to noon', 'طرف اللسان يضرب اللثة ضربة خفيفة واحدة.', 'One quick tap of the tongue tip, like tt in the American “butter”.'),
  'ب': S('الباء', 'Baa', 'f-ba', 121, 'انطباق الشفتين', 'both lips closed', 'نطبق الشفتين ثم نفتحهما.', 'Close your lips, then open: b in “be”.'),
  'ص': S('الصاد', 'Saad (heavy s)', 'f-sad', 117, 'طرف اللسان خلف الأسنان السفلى', 'tip of the tongue behind the lower front teeth', 'مثل السين، لكن الصوت مفخّم يملأ الفم.', 'Like s, but heavy: fill your mouth with the sound.'),
  'س': S('السين', 'Seen', 'f-seen', 117, 'طرف اللسان خلف الأسنان السفلى', 'tip of the tongue behind the lower front teeth', 'صوت رقيق مع صفير.', 'A light s: “see”.'),
  'ز': S('الزاي', 'Zaay', 'f-seen', 117, 'طرف اللسان خلف الأسنان السفلى', 'tip of the tongue behind the lower front teeth', 'مثل السين، والصوت مستمر.', 'Like s with your voice on: z in “zoo”.'),
  'ذ': S('الذال', 'Dhaal', 'f-dhal', 118, 'طرف اللسان مع أطراف الأسنان العليا', 'tip of the tongue at the edges of the top front teeth', 'طرف اللسان بين الأسنان، والصوت مستمر.', 'Tongue tip between your teeth: th in “this”.'),
  'ث': S('الثاء', 'Thaa', 'f-dhal', 118, 'طرف اللسان مع أطراف الأسنان العليا', 'tip of the tongue at the edges of the top front teeth', 'طرف اللسان بين الأسنان، ونَفَس بلا صوت.', 'Tongue tip between your teeth, breath only: th in “think”.'),
  'ظ': S('الظاء', 'Zhaa (heavy)', 'f-za', 118, 'طرف اللسان مع أطراف الأسنان العليا', 'tip of the tongue at the edges of the top front teeth', 'مثل الذال، لكن الصوت مفخّم.', 'Like th in “this”, but heavy.'),
  'د': S('الدال', 'Daal', 'f-dal', 116, 'طرف اللسان مع أصول الأسنان العليا', 'tip of the tongue at the roots of the top front teeth', 'طرف اللسان يلمس أصول الأسنان العليا.', 'Tongue tip behind the top teeth: d in “day”.'),
  'ت': S('التاء', 'Taa', 'f-dal', 116, 'طرف اللسان مع أصول الأسنان العليا', 'tip of the tongue at the roots of the top front teeth', 'مثل الدال، ونَفَس بلا صوت.', 'Same place, breath only: t in “tea”.'),
  'ط': S('الطاء', 'Taa (heavy t)', 'f-ta', 116, 'طرف اللسان مع أصول الأسنان العليا', 'tip of the tongue at the roots of the top front teeth', 'مكان الدال، لكن الصوت مفخّم.', 'The place of t, but heavy and with no puff of air.'),
  'ك': S('الكاف', 'Kaaf', 'f-kaf', 102, 'أقصى اللسان مع الحنك', 'back of the tongue and the roof of the mouth', 'آخر اللسان يلمس الحنك.', 'k in “keep”.'),
  'ق': S('القاف', 'Qaaf', 'f-qaf', 101, 'أقصى اللسان مع الحنك اللحمي', 'the very back of the tongue and the soft palate', 'أبعد من الكاف إلى الداخل، والصوت مفخّم.', 'Like k, but much further back and heavy.'),
  'ج': S('الجيم', 'Jeem', 'f-jeem', 103, 'وسط اللسان مع وسط الحنك الأعلى', 'middle of the tongue and the roof of the mouth', 'وسط اللسان يلمس سقف الفم.', 'j in “jam”.'),
  'ش': S('الشين', 'Sheen', 'f-sheen', 104, 'وسط اللسان مع وسط الحنك الأعلى', 'middle of the tongue, close to the roof of the mouth', 'وسط اللسان قريب من سقف الفم، والهواء ينتشر.', 'sh in “ship”.'),
  'ف': S('الفاء', 'Faa', 'f-fa', 119, 'باطن الشفة السفلى مع أطراف الأسنان العليا', 'inside of the lower lip and the edges of the top teeth', 'الأسنان العليا تلمس الشفة السفلى.', 'f in “fan”.'),
  'ض': S('الضاد', 'Daad', 'f-dad', 107, 'حافة اللسان مع الأضراس العليا', 'side of the tongue and the upper back teeth', 'حافة اللسان تضغط على الأضراس العليا، والصوت مفخّم.', 'Press the side of your tongue on the upper back teeth. Heavy. English has no letter like it.')};
I.letters.forEach(l => { const p = Object.values(I.places).find(p => p.l.includes(l)); LET[l] = {n: I.names[l], f: I.fig[l], p: p.plate, pl: [p.ar, p.en.toLowerCase()], h: I.how[l]}; });
/* pictures that are not one letter */
window.TJFIG = {'0': ['f-throat', 97, 'مقطع جانبي يبيّن الحلق', 'Side view showing the throat'], ik: ['f-ikhfa', 301, 'الفم والأنف عند إخفاء النون قبل التاء والدال', 'Mouth and nose when noon is hidden before taa and daal'], ikq: ['f-ikhfa-q', 302, 'اللسان عند إخفاء النون قبل القاف', 'The tongue when noon is hidden before qaaf'], ikk: ['f-ikhfa-k', 302, 'اللسان عند إخفاء النون قبل الكاف', 'The tongue when noon is hidden before kaaf'], lips: ['f-lips', 292, 'شكل الشفتين عند الميم المنقلبة عن النون', 'The lips when noon turns into meem']};
/* the four rules */
window.TJRULE = {
  izhar: {n: ['إظهار', 'Izhar'], no: ['ليس إظهارًا', 'Not izhar'], m: ['نون واضحة', 'Clear noon'], sg: ['سكون فوق النون، وتنوين متراكب', 'A sukoon on the noon; tanween stacked'], x: 'ع', l: 'ء ه ع ح غ خ', c: '#127F7C'},
  idgham: {n: ['إدغام', 'Idgham'], no: ['ليس إدغامًا', 'Not idgham'], m: ['ندخل النون في الحرف بعدها', 'The noon goes into the next letter'], sg: ['لا سكون على النون، وتنوين متتابع. والشدّة على ن م ل ر', 'No sukoon; tanween side by side. Shadda on ن م ل ر'], x: 'ر', l: 'ي ر م ل و ن', c: '#1A7F3C'},
  iqlab: {n: ['قلب', 'Iqlab'], no: ['ليس قلبًا', 'Not iqlab'], m: ['نقلب النون ميمًا، مع غنّة', 'The noon turns into meem, with a nasal sound'], sg: ['ميم صغيرة', 'A small meem'], x: 'ب', l: 'ب', c: '#7A3EB1'},
  ikhfa: {n: ['إخفاء', 'Ikhfa'], no: ['ليس إخفاءً', 'Not ikhfa'], m: ['نخفي النون، وتبقى الغنّة', 'The noon is hidden; the nasal sound stays'], sg: ['لا سكون على النون، وتنوين متتابع، ولا شدّة بعدها', 'No sukoon; tanween side by side; no shadda after it'], x: 'س', l: 'ص ذ ث ك ج ش ق س د ط ز ف ت ض ظ', c: '#A8480A'}};
const MS = I.matn.src, T1 = I.matn.v[0];
Object.assign(I, {nm: ['الإظهار', 'izhar'], res: ['نون واضحة', 'Clear noon'], fam: ['حروف الحلق', 'throat letters'], next: 'idgham', knows: ['izhar'], focus: ['ركّز على النون الحمراء: هل هي واضحة؟', 'Focus on the red noon. Is it clear?'],
  g: {fish: ['اجمع حروف الحلق الستة', 'Collect the six throat letters'], next: ['أيّ كلمة نُظهر النون الساكنة قبلها؟', 'Before which word do we read a still noon clearly?'], race: ['بنون واضحة', 'with a clear noon']}, games: ['fish', 'place', 'chest', 'next', 'hunt', 'race']});

TJL.idgham = {
  ar: 'الإدغام', en: 'Idgham: the noon goes into the next letter', letters: ['ي', 'ر', 'م', 'ل', 'و', 'ن'], rule: 'idgham', nm: ['الإدغام', 'idgham'], res: ['حرف واحد', 'One letter'], fam: ['حروف «يرملون»', 'letters of “yarmaloon”'], next: 'iqlab', knows: ['izhar', 'idgham'],
  focus: ['لا تنطق النون الحمراء وحدها، وأطل الغنّة إلا عند اللام والراء.', 'Do not say the red noon on its own. Hold the nasal sound, but not with ل and ر.'],
  ghunna: ['ي', 'ن', 'م', 'و'], pairs: [['ن', 'م'], ['ي', 'و'], ['ل', 'ر']],
  groups: [{l: ['ي', 'ن', 'م', 'و'], ar: 'إدغام بغنّة: يبقى صوت من الأنف', en: 'With ghunnah: the nasal sound stays'}, {l: ['ل', 'ر'], ar: 'إدغام بلا غنّة: لا صوت من الأنف', en: 'No ghunnah: no nasal sound'}],
  g: {fish: ['اجمع حروف «يرملون» الستة', 'Collect the six letters of “yarmaloon”'], next: ['قبل أيّ كلمة ندغم النون الساكنة؟', 'Which word does a still noon go into?'], race: ['بإدغام صحيح', 'with the right idgham']}, games: ['fish', 'ghunna', 'mouth', 'chest', 'next', 'hunt', 'race'],
  ask: {r: '97:3', o: [[2, 3], [3, 4]], ok: 0, q: ['استمع إلى الآية. في أيّ الموضعين لا تسمع النون وحدها؟', 'Listen to the ayah. In which place can you NOT hear a separate n?'], y: ['نعم! دخلت النون في الميم. هذا درس اليوم.', 'Yes! The n went into the m. That is today’s lesson.'], n: ['استمع مرة أخرى: النون هنا واضحة، لأن بعدها همزة.', 'Listen again: the n is clear here, because hamza comes next.']},
  goal: {beg: [['أعرف حروف «يرملون» الستة.', 'I know the six letters of “yarmaloon”.'], ['أُدخل النون في الحرف بعدها.', 'I join the noon into the next letter.'], ['أُطيل صوت الأنف مع ي ن م و.', 'I hold the nasal sound with ي ن م و.']], old: [['أعرف متى أُدغم النون الساكنة والتنوين.', 'I know when a still noon or tanween goes into the next letter.'], ['أفرّق بين الإدغام بغنّة وبلا غنّة.', 'I can tell idgham with ghunnah from idgham without it.'], ['أعرف لماذا نقرأ «الدنيا» بنون واضحة.', 'I know why “ad-dunya” has a clear noon.']], acad: [['أعرّف الإدغام لغة واصطلاحًا.', 'I can define idgham in language and in tajweed.'], ['أفرّق بين الكامل والناقص، وعلامة كل منهما.', 'I can tell complete from incomplete idgham, and their signs.'], ['أذكر شرطه ودليله من المتن.', 'I can give its condition and its lines from the poem.']]},
  book: {
    hear: {beg: [{f: 'ask'}], old: 'beg', acad: 'beg'},
    terms: {
      beg: [
        [[['h', 'الإدغام', 'Idgham'], ['p', 'ندخل حرفًا في حرف، فننطقهما حرفًا واحدًا قويًّا.', 'We put one letter into the next and say them as one strong letter.'], ['say', 'idghaam', 'It means “to put something into something”.'], ['tb', 'ر', 1]], [['fig', 'ر'], ['try', 'لا تقل النون. ادخل في الراء مباشرة.', 'Skip the n. Go straight to the r.']]],
        [[['h', 'الغنّة', 'Ghunnah'], ['p', 'صوت جميل من الأنف. اضغط أنفك وأنت تقول: مم، فيتوقف الصوت.', 'A sound from your nose. Pinch your nose while you hum mmm, and the sound stops.'], ['say', 'ghunnah', 'The hum of n and m.']], [['fig', 'م'], ['try', 'أغلق شفتيك وقل: ممم', 'Close your lips and hum: mmm']]],
        [[['h', 'ستة حروف: يرملون', 'Six letters: yarmaloon'], ['letters'], ['places']], [['fig', 'ن'], ['p', 'اضغط الحرف لترى شكل الفم.', 'Tap a letter to see the shape of the mouth.']]]],
      old: [
        [[['h', 'الإدغام', 'Idgham'], ['p', 'إدخال النون الساكنة أو التنوين في الحرف بعدها، فينطقان حرفًا واحدًا.', 'A still noon or tanween goes into the letter after it, so the two are said as one.'], ['tb', 'ر', 1]], [['h', 'الغنّة', 'Ghunnah'], ['fig', 'م', 'sm'], ['p', 'صوت يخرج من الأنف مع النون والميم.', 'A sound that comes out of the nose with noon and meem.']]],
        [[['h', 'حروف «يرملون»', 'The letters of “yarmaloon”'], ['letters'], ['places']], [['fig', 'ن'], ['p', 'اضغط الحرف لترى مخرجه.', 'Tap a letter to see its place.']]]],
      acad: [[[['h', 'الإدغام', 'Idgham'], ['dl', '=def', 0, 2]], [['h', 'حروفه وأقسامه', 'Its letters and types'], ['letters'], ['places'], ['pl', 280]]]]},
    rule: {
      beg: [
        [[['h', 'مع غنّة: ي ن م و', 'With ghunnah: ي ن م و'], ['sum', 'ي ن م و', 'حرف واحد + غنّة', 'One letter + hum'], ['p', 'لا ننطق النون وحدها، ونطيل صوت الأنف.', 'Do not say the n on its own. Hold the hum in your nose.']], [['tb', 'ي', 1], ['tb', 'م', 1], ['try', 'أطل صوت الأنف، ثم أكمل الكلمة.', 'Hold the hum, then finish the word.']]],
        [[['h', 'بلا غنّة: ل ر', 'No ghunnah: ل ر'], ['sum', 'ل ر', 'حرف واحد', 'One letter'], ['p', 'تختفي النون تمامًا، ولا صوت من الأنف.', 'The n is completely gone. No sound from your nose.']], [['tb', 'ل', 1], ['tb', 'ر', 1], ['try', 'ضع أصبعك على أنفك: لا يهتزّ.', 'Put a finger on your nose. It does not buzz.']]]],
      old: [
        [[['h', 'القاعدة', 'The rule'], ['sum'], ['places'], ['p', 'يكون الإدغام بين كلمتين فقط.', 'Idgham only happens between two words.']], [['h', 'لماذا؟', 'Why?'], ['figs', 'ن', 'ل'], ['p', 'مخرج هذه الحروف هو مخرج النون أو قريب منه، أو تشترك معها في الغنّة. فإدخالها أسهل من نطقها وحدها.', 'These letters come from noon’s place or near it, or they share its nasal sound. Joining is easier than saying it alone.']]],
        [[['h', 'انتبه: كلمة واحدة', 'Careful: one word'], ['p', 'إذا كانت النون والياء أو الواو في كلمة واحدة نقرأ النون واضحة. في القرآن أربع كلمات: الدنيا، بنيان، قنوان، صنوان.', 'If noon meets yaa or waw inside one word, read the noon clearly. The Qur’an has four such words: dunya, bunyan, qinwan, sinwan.'], ['pl', 286]], [['h', 'السبب', 'The reason'], ['p', 'حتى لا يتغيّر شكل الكلمة ومعناها.', 'So that the word keeps its form and its meaning.'], ['plt', 286]]]],
      acad: [
        [[['h', 'أقسامه وشرطه', 'Types and condition'], ['dl', '=def', 2, 5]], [['h', 'الدليل من المتن', 'The proof from the poem'], ['matn']]],
        [[['h', 'الكامل والناقص', 'Complete and incomplete'], ['cmp', [['', '', 'كامل', 'Complete', 'ناقص', 'Incomplete'], ['حروفه', 'Letters', 'ن م ل ر', 'ن م ل ر', 'و ي', 'و ي'], ['أثر النون', 'Trace of noon', 'لا يبقى', 'None', 'تبقى الغنّة', 'The ghunnah stays'], ['في المصحف', 'In the mushaf', 'شدّة على الحرف', 'Shadda on the letter', 'بلا شدّة', 'No shadda']]], ['rf', 'القول السديد، ص ٥٩ و٦٢، واللوحات ٢٨٨–٢٩١', 'Al-Qawl as-Sadid, p. 59 and 62; plates 288–291']], [['h', 'تنبيه لحفص', 'A note for Hafs'], ['p', 'نُظهر النون عند الوصل في أول سورة يس وأول سورة القلم، من طريق الشاطبية.', 'At the start of Ya-Sin and of Al-Qalam we read the noon clearly when joining (Hafs, by way of ash-Shatibiyyah).'], ['plt', 287]]],
        [[['h', 'أمثلة من القرآن', 'Examples from the Qur’an'], ['tab', ['ي', 'ن', 'م']]], [['tab', ['و', 'ل', 'ر']]]]]},
    see: {beg: [{f: 'letter'}, {f: 'compare'}], old: 'beg', acad: [{f: 'letter'}, {f: 'compare'}, {f: 'plates'}]},
    try: {beg: [{f: 'games'}], old: 'beg', acad: 'beg'},
    find: {
      beg: [[[['h', 'كيف أعرفه في المصحف؟', 'How do I spot it?'], ['sign', 0]], [['h', 'مع الواو والياء', 'With waw and yaa'], ['sign', 2]]], {f: 'hunt', n: ['101:7', '88:8', '104:1', '99:7']}],
      old: [[[['h', 'علامة النون', 'The sign on noon'], ['sign', 0]], [['h', 'علامة التنوين', 'The sign on tanween'], ['sign', 1]]], [[['h', 'النون مع و ي', 'Noon with و ي'], ['sign', 2]], [['h', 'التنوين مع و ي', 'Tanween with و ي'], ['sign', 3]]], {f: 'hunt', n: ['99:7', '88:8', '104:1', '111:5', '80:38', '90:5']}],
      acad: [[[['h', 'الكامل: النون', 'Complete: noon'], ['sign', 0]], [['h', 'الكامل: التنوين', 'Complete: tanween'], ['sign', 1]]], [[['h', 'الناقص: النون', 'Incomplete: noon'], ['sign', 2]], [['h', 'الناقص: التنوين', 'Incomplete: tanween'], ['sign', 3]]], {f: 'hunt', n: '=apply'}]},
    read: {
      beg: [{f: 'read', n: ['101:7', '88:8', '104:1']}, {f: 'done'}],
      old: [[[['h', 'انتبه', 'Watch out'], ['err', 0]], [['h', 'وانتبه أيضًا', 'And this one'], ['err', 1]]], {f: 'read', n: ['101:7', '104:1', '99:7', '111:5']}, {f: 'done'}],
      acad: [[[['h', 'أخطاء ننتبه لها', 'Mistakes to watch for'], ['err', 0]], [['err', 1]]], {f: 'read', n: '=listen'}, {f: 'done'}]}},
  acad: {
    def: [['الإدغام في اللغة', 'The word idgham', 'الإدخال.', 'Putting something into something.', 230], ['في الاصطلاح', 'In tajweed', 'إيصال حرف ساكن بحرف متحرّك، بحيث يصيران حرفًا واحدًا مشدّدًا من جنس الثاني.', 'Joining a still letter to a moving one, so that both become one doubled letter like the second.', 231],
      ['قسماه', 'Two types', 'بغنّة في «ينمو»، وبلا غنّة في اللام والراء.', 'With ghunnah in ي ن م و; without it in ل and ر.', 280], ['شرطه', 'Its condition', 'أن يكون من كلمتين. فإن اجتمعا في كلمة واحدة وجب الإظهار، ويسمّى إظهارًا مطلقًا.', 'It needs two words. In one word the noon must be clear; this is called izhar mutlaq.', 286], ['لماذا؟', 'Why?', 'للتماثل مع النون، والتجانس مع الميم، والتقارب مع الياء والواو واللام والراء.', 'Noon is the same letter, meem shares its qualities, and the other four are close to it.', 0, 'القول السديد في علم التجويد، ص ٦٢', 'Al-Qawl as-Sadid fi ‘Ilm at-Tajwid, p. 62']],
    sign: [['لا سكون على النون، وعلى الحرف بعدها شدّة.', 'No sukoon on the noon, and a shadda on the next letter.', ['tb', 'ر', 1], 288], ['حركتا التنوين متتابعتان، وعلى الحرف بعدهما شدّة.', 'The two tanween marks follow each other, and the next letter has a shadda.', ['tb', 'ر', 2], 289], ['لا سكون على النون، ولا شدّة على الواو أو الياء.', 'No sukoon on the noon, and no shadda on waw or yaa.', ['tb', 'ي', 1], 290], ['حركتا التنوين متتابعتان، ولا شدّة بعدهما.', 'The two tanween marks follow each other, with no shadda after them.', ['tb', 'و', 2], 291]],
    err: [['نطق النون واضحة قبل حروف الإدغام.', 'Saying a clear noon before the idgham letters.', ['tb', 'ر', 1], 306], ['إدغامها في الواو والياء بلا غنّة.', 'Joining it into waw or yaa with no nasal sound.', ['tb', 'ي', 1], 306]]},
  plates: [230, 231, 280, 281, 282, 283, 284, 285, 286, 287, 288, 289, 290, 291],
  listen: ['101:7', '104:1', '88:8', '99:7', '111:5', '90:5'], apply: ['99:7', '88:8', '104:1', '111:5', '80:38', '90:5', '78:36', '97:3', '112:4', '83:15', '99:8', '111:1'],
  matn: {src: MS, v: [
    ['وَالثَّانِ إِدْغَامٌ بِسِتَّةٍ أَتَتْ', 'فِي يَرْمَلُونَ عِنْدَهُمْ قَدْ ثَبَتَتْ', 'الثاني: الإدغام، في ستة حروف مجموعة في «يرملون».', 'The second is idgham, in six letters: “yarmaloon”.'],
    ['لَكِنَّهَا قِسْمَانِ قِسْمٌ يُدْغَمَا', 'فِيهِ بِغُنَّةٍ بِيَنْمُو عُلِمَا', 'وهي قسمان: قسم بغنّة في حروف «ينمو».', 'They are two groups. One has ghunnah: ي ن م و.'],
    ['إِلَّا إِذَا كَانَا بِكِلْمَةٍ فَلَا', 'تُدْغِمْ كَدُنْيَا ثُمَّ صِنْوَانٍ تَلَا', 'إلا في كلمة واحدة، فلا ندغم، مثل: دنيا وصنوان.', 'But not inside one word, like dunya and sinwan.'],
    ['وَالثَّانِ إِدْغَامٌ بِغَيْرِ غُنَّهْ', 'فِي اللَّامِ وَالرَّا ثُمَّ كَرِّرَنَّهْ', 'والقسم الثاني بلا غنّة: اللام والراء. والراء حرف فيه تكرير.', 'The other has no ghunnah: laam and raa.']]},
  say: ['The noon goes into the next letter. We say one letter.', 'With yaa, noon, meem and waw, hold the sound in your nose.', 'With laam and raa, there is no sound from the nose.'],
  teach: 'راجع الإظهار بسؤال واحد، ثم ابدأ بـ«مِن رَّبِّكَ»: اطلب من الطالب أن يقرأها كما كتبت، ثم يسمعها من الحصري ويقول لك أين ذهبت النون. إن كان الدرس طويلًا على الطالب، فقسّمه: «ل ر» في حصة، و«ينمو» في حصة.'
};

TJL.iqlab = {
  ar: 'القلب', en: 'Iqlab: the noon turns into meem', letters: ['ب'], rule: 'iqlab', nm: ['القلب', 'iqlab'], res: ['ميم مع غنّة', 'Meem + hum'], fam: ['حرف القلب', 'the iqlab letter'], next: 'ikhfa', knows: ['izhar', 'idgham', 'iqlab'],
  focus: ['اقرأ النون الحمراء ميمًا، وأطل الغنّة.', 'Read the red noon as m, and hold the hum.'], pairs: [['ن', 'م'], ['م', 'ب']], groups: [{l: ['ب'], ar: 'حرف واحد فقط: الباء', en: 'One letter only: baa'}],
  g: {next: ['قبل أيّ كلمة نقلب النون ميمًا؟', 'Before which word does the noon turn into meem?'], race: ['بقلب صحيح', 'with the right iqlab']}, games: ['which', 'chest', 'next', 'hunt', 'race'],
  ask: {r: '90:2', o: [[0], [1, 2]], ok: 1, q: ['استمع إلى الآية. في أيّ الموضعين تسمع ميمًا بدل النون؟', 'Listen to the ayah. In which place do you hear m in place of n?'], y: ['نعم! صارت النون ميمًا. هذا درس اليوم.', 'Yes! The n turned into m. That is today’s lesson.'], n: ['استمع مرة أخرى: لا توجد ميم هنا.', 'Listen again: there is no m here.']},
  goal: {beg: [['أعرف أن القلب له حرف واحد: الباء.', 'I know that iqlab has one letter: baa.'], ['أقرأ النون قبل الباء ميمًا.', 'I read noon before baa as meem.'], ['أعرف الميم الصغيرة في المصحف.', 'I know the small meem in the mushaf.']], old: [['أعرف متى أقلب النون ميمًا، ولماذا.', 'I know when the noon turns into meem, and why.'], ['أُطيل الغنّة وشفتاي مطبقتان بلطف.', 'I hold the ghunnah with my lips gently closed.'], ['أجد القلب في المصحف وأقرؤه.', 'I can find iqlab in the mushaf and read it.']], acad: [['أعرّف القلب لغة واصطلاحًا.', 'I can define iqlab in language and in tajweed.'], ['أذكر أعماله الثلاثة وسببه.', 'I can give its three steps and its reason.'], ['أذكر علامته ودليله من المتن.', 'I can give its sign and its line from the poem.']]},
  book: {
    hear: {beg: [{f: 'ask'}], old: 'beg', acad: 'beg'},
    terms: {
      beg: [[[['h', 'القلب', 'Iqlab'], ['p', 'نغيّر النون إلى ميم.', 'We change the noon into a meem.'], ['say', 'iqlaab', 'It means “to turn”: n turns into m.'], ['tb', 'ب', 1]], [['fig', 'lips'], ['try', 'أطبق شفتيك بلطف وقل: ممم', 'Close your lips gently and hum: mmm']]],
        [[['h', 'حرف واحد: الباء', 'One letter: baa'], ['big', 'ب', 'l'], ['p', 'الباء والميم من الشفتين.', 'Baa and meem both come from the lips.']], [['figs', 'م', 'ب'], ['try', 'قل: ممم، ثم: بَ. الشفتان في المكان نفسه.', 'Say mmm, then ba. Your lips stay in the same place.']]]],
      old: [[[['h', 'القلب', 'Iqlab'], ['p', 'تحويل النون الساكنة أو التنوين إلى ميم قبل الباء، مع الغنّة.', 'A still noon or tanween turns into meem before baa, with ghunnah.'], ['tb', 'ب', 1]], [['fig', 'lips'], ['p', 'الشفتان مطبقتان بلطف، بلا فتحة بينهما وبلا ضغط شديد.', 'The lips are gently closed: no gap, and no hard pressing.']]]],
      acad: [[[['h', 'القلب', 'Iqlab'], ['dl', '=def', 0, 2]], [['fig', 'lips'], ['p', 'شكل الشفتين عند الميم المنقلبة عن النون.', 'The lips when noon turns into meem.']]]]},
    rule: {
      beg: [[[['h', 'النون قبل الباء تصير ميمًا', 'Noon before baa becomes meem'], ['sum'], ['p', 'إذا جاءت الباء بعد النون الساكنة أو التنوين، نقرأ ميمًا ونطيل صوت الأنف.', 'When baa comes after a still noon or tanween, read m and hold the hum.']], [['tb', 'ب', 1], ['tb', 'ب', 2], ['try', 'أغلق شفتيك، أطل الصوت، ثم افتح على الباء.', 'Close your lips, hold the hum, then open on the b.']]]],
      old: [[[['h', 'القاعدة', 'The rule'], ['sum'], ['p', 'يكون في كلمة واحدة وفي كلمتين.', 'It happens in one word and in two words.'], ['row', [['ب', 0], ['ب', 1], ['ب', 2]]]], [['h', 'لماذا؟', 'Why?'], ['figs', 'م', 'ب'], ['p', 'النون بعيدة عن الباء، والميم من مكان الباء وفيها غنّة مثل النون. فالميم هي الجسر بينهما.', 'Noon is far from baa. Meem is from baa’s place and has the same hum as noon, so meem is the bridge between them.']]]],
      acad: [[[['h', 'أعماله وسببه', 'Its steps and reason'], ['dl', '=def', 2, 4]], [['h', 'الدليل من المتن', 'The proof from the poem'], ['matn']]],
        [[['h', 'أمثلة من القرآن', 'Examples from the Qur’an'], ['tab', ['ب']], ['p', 'يسمّى القلب، ويسمّى الإقلاب أيضًا في كثير من الكتب والمتون.', 'It is called qalb, and also iqlab in many books and poems.']], [['plt', 292]]]]},
    see: {beg: [{f: 'compare'}], old: 'beg', acad: [{f: 'compare'}, {f: 'plates'}]},
    try: {beg: [{f: 'games'}], old: 'beg', acad: 'beg'},
    find: {
      beg: [[[['h', 'علامته: ميم صغيرة', 'Its sign: a small meem'], ['sign', 0]], [['h', 'ومع التنوين', 'And with tanween'], ['sign', 1]]], {f: 'hunt', n: ['90:2', '92:8', '81:9', '104:4']}],
      old: [[[['h', 'علامة النون', 'The sign on noon'], ['sign', 0]], [['h', 'علامة التنوين', 'The sign on tanween'], ['sign', 1]]], {f: 'hunt', n: ['90:2', '92:8', '80:16', '80:27', '91:12', '104:4']}],
      acad: [[[['h', 'ضبط النون', 'How noon is marked'], ['sign', 0]], [['h', 'ضبط التنوين', 'How tanween is marked'], ['sign', 1]]], {f: 'hunt', n: '=apply'}]},
    read: {
      beg: [{f: 'read', n: ['90:2', '92:8', '81:9']}, {f: 'done'}],
      old: [[[['h', 'انتبه', 'Watch out'], ['err', 0]], [['h', 'وانتبه أيضًا', 'And this one'], ['err', 1]]], {f: 'read', n: ['90:2', '92:8', '104:4', '96:15']}, {f: 'done'}],
      acad: [[[['h', 'أخطاء ننتبه لها', 'Mistakes to watch for'], ['err', 0]], [['err', 1]]], {f: 'read', n: '=listen'}, {f: 'done'}]}},
  acad: {
    def: [['القلب في اللغة', 'The word iqlab', 'تحويل الشيء عن وجهه.', 'Turning something away from the way it was.', 292], ['في الاصطلاح', 'In tajweed', 'قلب النون الساكنة أو التنوين عند الباء ميمًا مخفاة بغنّة.', 'Turning a still noon or tanween, before baa, into a hidden meem with ghunnah.', 292],
      ['ثلاثة أعمال', 'Three steps', 'قلب النون ميمًا في اللفظ لا في الخط، ثم إخفاء الميم عند الباء، مع الغنّة.', 'Turn the noon into meem in speech, not in writing; hide that meem at the baa; keep the ghunnah.', 0, 'القول السديد في علم التجويد، ص ٦٤', 'Al-Qawl as-Sadid fi ‘Ilm at-Tajwid, p. 64'], ['لماذا الميم؟', 'Why meem?', 'لأنها تشارك الباء في المخرج، وتشارك النون في الغنّة.', 'It shares its place with baa and its ghunnah with noon.', 0, 'القول السديد في علم التجويد، ص ٦٣–٦٤', 'Al-Qawl as-Sadid fi ‘Ilm at-Tajwid, p. 63–64']],
    sign: [['ميم صغيرة فوق النون بدل السكون.', 'A small meem above the noon, in place of the sukoon.', ['tb', 'ب', 1], 293], ['ميم صغيرة بدل الحركة الثانية من التنوين.', 'A small meem in place of the second tanween mark.', ['tb', 'ب', 2], 294]],
    err: [['ترك فتحة بين الشفتين عند الميم.', 'Leaving a gap between the lips on the meem.', ['tb', 'ب', 1], 306], ['نطق النون واضحة قبل الباء.', 'Saying a clear noon before baa.', ['tb', 'ب', 2], 306]]},
  plates: [292, 293, 294, 306], listen: ['90:2', '92:8', '81:9', '104:4', '91:12', '96:15'], apply: ['90:2', '92:8', '80:16', '80:27', '81:9', '86:7', '91:12', '104:4', '96:15', '89:23', '98:4'],
  matn: {src: MS, v: [['وَالثَّالِثُ الإِقْلَابُ عِنْدَ الْبَاءِ', 'مِيمًا بِغُنَّةٍ مَعَ الإِخْفَاءِ', 'الثالث: قلب النون ميمًا عند الباء، مع الغنّة والإخفاء.', 'The third is iqlab at baa: into meem, with ghunnah and hiding.']]},
  say: ['Before baa, the noon turns into meem.', 'Close your lips gently and hold the sound in your nose.', 'Look for the small meem in the mushaf.'],
  teach: 'هذا أسهل حكم: حرف واحد وعلامة واضحة، فيصلح لحصة قصيرة مع مراجعة ما سبق. في هيئة الشفتين خلاف مشهور بين المعلمين: الدكتور أيمن سويد على إطباق الشفتين بلا فتحة (اللوحتان ٢٩٢ و٣٠٦)، وفي بعض الكتب، ومنها «القول السديد» ص ٦٤، ترك فرجة يسيرة. الدرس مكتوب على ما في «التجويد المصوّر»، فإن كنت تقرئ بالوجه الآخر فنبّه الطالب.'
};

TJL.ikhfa = {
  ar: 'الإخفاء', en: 'Ikhfa: the noon is hidden', letters: [...'صذثكجشقسدطزفتضظ'], rule: 'ikhfa', nm: ['الإخفاء', 'ikhfa'], res: ['نون مخفاة + غنّة', 'Hidden noon + hum'], fam: ['حروف الإخفاء', 'ikhfa letters'], next: 'four', knows: ['izhar', 'idgham', 'iqlab', 'ikhfa'], lt: 'س',
  focus: ['لا يلمس لسانك مكان النون. جهّز فمك للحرف بعدها وأطل الغنّة.', 'Your tongue does not touch noon’s place. Get your mouth ready for the next letter and hold the hum.'],
  pairs: [['س', 'ص'], ['ت', 'ط'], ['ذ', 'ظ'], ['ك', 'ق']], groups: [{l: ['ص', 'ض', 'ط', 'ظ', 'ق'], ar: 'غنّة مفخّمة', en: 'A heavy hum'}, {l: ['ذ', 'ث', 'ك', 'ج', 'ش', 'س', 'د', 'ز', 'ف', 'ت'], ar: 'غنّة مرقّقة', en: 'A light hum'}],
  g: {fish: ['اجمع حروف الإخفاء', 'Collect the ikhfa letters'], next: ['قبل أيّ كلمة نخفي النون؟', 'Before which word do we hide the noon?'], race: ['بإخفاء صحيح', 'with the right ikhfa']}, games: ['fish', 'mouth', 'which', 'chest', 'next', 'hunt', 'race'],
  ask: {r: '96:2', o: [[1], [2, 3]], ok: 0, q: ['استمع إلى الآية. في أيّ الموضعين النون مخفاة، ليست واضحة؟', 'Listen to the ayah. In which place is the n hidden, not clear?'], y: ['نعم! النون هنا بين الواضحة والمدغمة. هذا درس اليوم.', 'Yes! The n is half hidden here. That is today’s lesson.'], n: ['استمع مرة أخرى: النون هنا واضحة، لأن بعدها عينًا.', 'Listen again: the n is clear here, because ʿayn comes next.']},
  goal: {beg: [['أعرف معنى الإخفاء.', 'I know what ikhfa means.'], ['أُخفي النون وأُطيل صوت الأنف.', 'I hide the noon and hold the hum.'], ['أجهّز فمي للحرف التالي.', 'I get my mouth ready for the next letter.']], old: [['أعرف حروف الإخفاء الخمسة عشر.', 'I know the fifteen ikhfa letters.'], ['أعرف لماذا نخفي النون.', 'I know why the noon is hidden.'], ['أُفخّم الغنّة وأُرقّقها حسب الحرف بعدها.', 'I make the hum heavy or light, like the next letter.']], acad: [['أعرّف الإخفاء لغة واصطلاحًا.', 'I can define ikhfa in language and in tajweed.'], ['أشرح كيف يكون بين الإظهار والإدغام.', 'I can explain how it stands between izhar and idgham.'], ['أذكر حروفه من بيت «صف ذا ثنا».', 'I can give its letters from the line “sif dha thana”.']]},
  book: {
    hear: {beg: [{f: 'ask'}], old: 'beg', acad: 'beg'},
    terms: {
      beg: [[[['h', 'الإخفاء', 'Ikhfa'], ['p', 'نخفي النون: لا يلمس اللسان مكانها، ويبقى صوت من الأنف.', 'We hide the noon: the tongue does not touch its place, but the hum stays in your nose.'], ['say', 'ikhfaa', 'It means “to hide”. Think of ng in “sing”: you hear a hum, but no full n.']], [['fig', 'ik'], ['try', 'قل: ن، ثم أبعد لسانك واترك الصوت في أنفك.', 'Say nnn, then move your tongue away and keep the hum.']]],
        [[['h', 'خمسة عشر حرفًا', 'Fifteen letters'], ['letters'], ['p', 'هي كل الحروف الباقية بعد حروف الإظهار والإدغام والقلب.', 'They are all the letters left after izhar, idgham and iqlab.']], [['fig', 'س'], ['p', 'اضغط الحرف لترى شكل الفم.', 'Tap a letter to see the shape of the mouth.']]]],
      old: [[[['h', 'الإخفاء', 'Ikhfa'], ['p', 'نطق النون بين الإظهار والإدغام، بلا شدّة، مع بقاء الغنّة.', 'The noon is said between clear and joined, with no shadda, and the ghunnah stays.'], ['tb', 'س', 0]], [['fig', 'ik'], ['p', 'الفم جاهز للحرف التالي، والصوت من الأنف.', 'The mouth is ready for the next letter; the sound is in the nose.']]],
        [[['h', 'خمسة عشر حرفًا', 'Fifteen letters'], ['letters'], ['places']], [['fig', 'س'], ['p', 'اضغط الحرف لترى مخرجه.', 'Tap a letter to see its place.']]]],
      acad: [[[['h', 'الإخفاء', 'Ikhfa'], ['dl', '=def', 0, 2]], [['h', 'حروفه', 'Its letters'], ['letters'], ['vl', 'صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا', 'دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا'], ['p', 'أول حرف من كل كلمة في البيت حرف إخفاء.', 'The first letter of every word in this line is an ikhfa letter.'], ['pl', 295]]]]},
    rule: {
      beg: [[[['h', 'نخفي النون', 'Hide the noon'], ['sum'], ['p', 'إذا جاء بعد النون الساكنة أو التنوين حرف من هذه الحروف، نخفي النون ونطيل صوت الأنف.', 'When one of these letters comes after a still noon or tanween, hide the noon and hold the hum.']], [['tb', 'س', 0], ['tb', 'ش', 1], ['try', 'جهّز فمك للحرف التالي، ثم أطل الصوت من أنفك.', 'Get your mouth ready for the next letter, then hold the hum in your nose.']]]],
      old: [[[['h', 'القاعدة', 'The rule'], ['sum'], ['p', 'في كلمة واحدة وفي كلمتين.', 'In one word and in two words.'], ['row', [['ت', 0], ['ق', 1], ['ك', 2]]]], [['h', 'لماذا؟', 'Why?'], ['p', 'هذه الحروف ليست بعيدة عن النون مثل حروف الحلق، ولا قريبة جدًّا مثل حروف الإدغام. فصار نطقها وسطًا.', 'These letters are not as far from noon as the throat letters, and not as close as the idgham letters. So the noon is said in between.'], ['idea']]],
        [[['h', 'الغنّة تتبع الحرف بعدها', 'The hum follows the next letter'], ['places'], ['pl', 303]], [['tb', 'ق', 1], ['p', 'مفخّمة: قبل القاف.', 'Heavy, before qaaf.'], ['tb', 'س', 0], ['p', 'مرقّقة: قبل السين.', 'Light, before seen.']]]],
      acad: [[[['h', 'سببه وكيفيته', 'Reason and method'], ['dl', '=def', 2, 5]], [['h', 'الدليل من المتن', 'The proof from the poem'], ['matn']]],
        [[['h', 'بين الإظهار والإدغام', 'Between izhar and idgham'], ['idea'], ['pl', 300]], [['figs', 'ikq', 'ikk'], ['p', 'عند القاف والكاف ينغلق الفم تمامًا، فيخرج الصوت كله من الأنف.', 'At qaaf and kaaf the mouth is fully closed, so all the sound goes through the nose.']]],
        [[['h', 'أمثلة من القرآن', 'Examples from the Qur’an'], ['tab', ['ص', 'ذ', 'ث', 'ك']]], [['tab', ['ج', 'ش', 'ق', 'س']]]], [[['tab', ['د', 'ط', 'ز', 'ف']]], [['tab', ['ت', 'ض', 'ظ']]]]]},
    see: {beg: [{f: 'letter'}, {f: 'compare'}], old: 'beg', acad: [{f: 'letter'}, {f: 'compare'}, {f: 'plates'}]},
    try: {beg: [{f: 'games'}], old: 'beg', acad: 'beg'},
    find: {
      beg: [[[['h', 'كيف أعرفه في المصحف؟', 'How do I spot it?'], ['sign', 0]], [['h', 'ومع التنوين', 'And with tanween'], ['sign', 1]]], {f: 'hunt', n: ['113:2', '94:7', '78:34', '97:1']}],
      old: [[[['h', 'علامة النون', 'The sign on noon'], ['sign', 0]], [['h', 'علامة التنوين', 'The sign on tanween'], ['sign', 1]]], {f: 'hunt', n: ['113:2', '88:12', '81:28', '98:3', '101:6', '79:43', '105:4', '96:2']}],
      acad: [[[['h', 'ضبط النون', 'How noon is marked'], ['sign', 0]], [['h', 'ضبط التنوين', 'How tanween is marked'], ['sign', 1]]], {f: 'hunt', n: '=apply'}]},
    read: {
      beg: [{f: 'read', n: ['94:7', '97:1', '113:2']}, {f: 'done'}],
      old: [[[['h', 'انتبه', 'Watch out'], ['err', 0]], [['h', 'وانتبه أيضًا', 'And this one'], ['err', 1]]], {f: 'read', n: ['94:7', '101:6', '98:3', '88:12']}, {f: 'done'}],
      acad: [[[['h', 'أخطاء ننتبه لها', 'Mistakes to watch for'], ['err', 0]], [['err', 1]]], {f: 'read', n: '=listen'}, {f: 'done'}]}},
  acad: {
    def: [['الإخفاء في اللغة', 'The word ikhfa', 'السَّتر.', 'Covering something.', 260], ['في الاصطلاح', 'In tajweed', 'نطق بحرف بصفة بين الإظهار والإدغام، عارٍ عن التشديد، مع بقاء الغنّة في الحرف الأول.', 'Saying a letter in a way between izhar and idgham, with no doubling, while its ghunnah stays.', 260],
      ['كيف؟', 'How?', 'نهيّئ الفم على مخرج الحرف الآتي، مع غنّة كاملة من الخيشوم.', 'Set the mouth on the place of the next letter, with a full ghunnah from the nose.', 301], ['لماذا؟', 'Why?', 'لم تقرب النون من حروفه كقربها من حروف الإدغام، ولم تبعد عنها كبعدها عن حروف الحلق.', 'Noon is not as close to these letters as to those of idgham, nor as far as from the throat letters.', 0, 'القول السديد في علم التجويد، ص ٦٦', 'Al-Qawl as-Sadid fi ‘Ilm at-Tajwid, p. 66'], ['تفخيم الغنّة', 'Heavy or light', 'الغنّة مفخّمة إن جاء بعدها حرف مفخّم، ومرقّقة إن جاء بعدها حرف مرقّق.', 'The ghunnah is heavy before a heavy letter and light before a light one.', 303]],
    sign: [['لا سكون على النون، ولا شدّة على الحرف بعدها.', 'No sukoon on the noon, and no shadda on the next letter.', ['tb', 'ش', 1], 304], ['حركتا التنوين متتابعتان، ولا شدّة على الحرف بعدهما.', 'The two tanween marks follow each other, with no shadda on the next letter.', ['tb', 'ج', 2], 305]],
    err: [['جعل الفم على شكل واحد مع كل حروف الإخفاء.', 'Keeping the mouth in one shape for all the ikhfa letters.', ['tb', 'ص', 0], 306], ['نطق النون واضحة قبل حروف الإخفاء.', 'Saying a clear noon before the ikhfa letters.', ['tb', 'س', 0], 306]]},
  plates: [260, 295, 296, 297, 298, 299, 300, 301, 302, 303, 304, 305], listen: ['94:7', '97:1', '113:2', '101:6', '98:3', '88:12'], apply: ['113:2', '94:7', '78:34', '88:12', '97:1', '81:28', '98:3', '92:3', '101:6', '79:43', '105:4', '96:2', '95:4'],
  matn: {src: MS, v: [
    ['وَالرَّابِعُ الإِخْفَاءُ عِنْدَ الْفَاضِلِ', 'مِنَ الحُرُوفِ وَاجِبٌ لِلْفَاضِلِ', 'الرابع: الإخفاء عند الحروف الباقية.', 'The fourth is ikhfa, at the letters that are left.'],
    ['فِي خَمْسَةٍ مِنْ بَعْدِ عَشْرٍ رَمْزُهَا', 'فِي كِلْمِ هَذَا البَيْتِ قَد ضَّمَّنْتُهَا', 'وهي خمسة عشر حرفًا، في أوائل كلمات البيت التالي.', 'Fifteen letters: the first letters of the words in the next line.'],
    ['صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا', 'دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا', 'ص ذ ث ك ج ش ق س د ط ز ف ت ض ظ', 'ص ذ ث ك ج ش ق س د ط ز ف ت ض ظ']]},
  say: ['Hide the noon. Your tongue does not touch the gum.', 'Get your mouth ready for the next letter.', 'Hold the sound in your nose.'],
  teach: 'لا تبدأ بحفظ الحروف الخمسة عشر. ابدأ بـ«ٱلۡإِنسَٰنَ» وكرّرها، ثم اسأل: هل لمس لسانك مكان النون؟ الحروف تُعرف بالاستبعاد: كل ما ليس من حروف الإظهار والإدغام والباء. وللأجنبي قرّب المعنى بـ ng في sing، مع التنبيه أن شكل الفم يتغيّر مع كل حرف.'
};

TJL.four = {
  ar: 'الأحكام الأربعة معًا', en: 'The four rules together', letters: [], rule: 'all', nm: ['حكم النون', 'a noon rule'], next: '', knows: ['izhar', 'idgham', 'iqlab', 'ikhfa'], pairs: [],
  focus: ['قبل كل نون حمراء اسأل نفسك: ما الحرف بعدها؟', 'At every red noon ask yourself: which letter comes next?'], g: {race: ['بالحكم الصحيح', 'with the right rule']}, games: ['sort', 'which', 'hunt', 'race'],
  ask: {r: '80:37', o: [[1, 2], [2], [3, 4]], ok: 2, q: ['استمع إلى الآية. في أيّ موضع النون مخفاة؟', 'Listen to the ayah. In which place is the n hidden?'], y: ['نعم! وفي الآية نفسها إدغام وإظهار أيضًا. اليوم نجمع الأحكام الأربعة.', 'Yes! The same ayah has idgham and izhar too. Today we put the four rules together.'], n: ['استمع مرة أخرى، وانظر إلى الحرف بعد النون.', 'Listen again, and look at the letter after the noon.']},
  goal: {beg: [['أنظر إلى الحرف بعد النون أولًا.', 'I look at the letter after the noon first.'], ['أعرف حكم كل حرف.', 'I know the rule for every letter.'], ['أقرأ كل نون بحكمها.', 'I read every noon by its rule.']], old: [['أقارن بين الأحكام الأربعة.', 'I can compare the four rules.'], ['أعرف كل حكم من علامته في المصحف.', 'I know each rule by its sign in the mushaf.'], ['أقرأ كل نون بحكمها بلا مساعدة.', 'I read every noon by its rule without help.']], acad: [['أقارن بين الأحكام الأربعة في الحروف والسبب والعلامة.', 'I can compare the four rules: letters, reason and sign.'], ['أفرّق بين الإخفاء والإدغام.', 'I can tell ikhfa from idgham.'], ['أستخرج حكم كل نون في الآية.', 'I can name the rule of every noon in an ayah.']]},
  book: {
    hear: {beg: [{f: 'ask'}], old: 'beg', acad: 'beg'},
    terms: {beg: [[[['card', 'izhar'], ['card', 'idgham']], [['card', 'iqlab'], ['card', 'ikhfa']]]], old: 'beg', acad: 'beg'},
    rule: {
      beg: [[[['h', 'سؤال واحد: ما الحرف بعدها؟', 'One question: what comes next?'], ['p', 'انظر إلى الحرف بعد النون الساكنة أو التنوين، فتعرف الحكم.', 'Look at the letter after the still noon or tanween. It tells you the rule.'], ['row', [['ع', 1], ['ر', 1], ['ب', 1], ['ش', 1]]]], [['map']]]],
      old: [[[['h', 'الحروف كلها', 'All the letters'], ['map']], [['h', 'لماذا أربعة أحكام؟', 'Why four rules?'], ['p', 'الحرف البعيد عن النون: إظهار. القريب منها: إدغام. وما بينهما: إخفاء. والباء وحدها: قلب.', 'Letters far from noon: izhar. Close to it: idgham. In between: ikhfa. And baa alone: iqlab.'], ['idea']]]],
      acad: [[[['h', 'الحروف كلها', 'All the letters'], ['map']], [['h', 'النون لها جزآن', 'Noon has two parts'], ['idea'], ['p', 'جزء من اللسان وجزء من الأنف. والحكم يغيّر أحدهما أو كليهما.', 'One part is on the tongue and one is in the nose. A rule changes one of them, or both.'], ['pl', 300]]],
        [[['h', 'الفرق بين الإخفاء والإدغام', 'Ikhfa and idgham compared'], ['cmp', [['', '', 'الإخفاء', 'Ikhfa', 'الإدغام', 'Idgham'], ['التشديد', 'Doubling', 'لا تشديد', 'None', 'فيه تشديد', 'Yes'], ['موضعه', 'Where', 'كلمة أو كلمتان', 'One word or two', 'كلمتان فقط', 'Two words only'], ['الحروف', 'Letters', '١٥', '15', '٦', '6']]], ['rf', 'القول السديد في علم التجويد، ص ٦٦', 'Al-Qawl as-Sadid fi ‘Ilm at-Tajwid, p. 66']], [['h', 'من المتن', 'From the poem'], ['matn']]]]},
    see: {beg: [[[['h', 'العلامة في المصحف', 'The sign in the mushaf'], ['sgs', 'izhar'], ['sgs', 'idgham']], [['sgs', 'iqlab'], ['sgs', 'ikhfa']]]], old: 'beg', acad: [[[['h', 'العلامة في المصحف', 'The sign in the mushaf'], ['sgs', 'izhar'], ['sgs', 'idgham']], [['sgs', 'iqlab'], ['sgs', 'ikhfa']]], {f: 'plates'}]},
    try: {beg: [{f: 'games'}], old: 'beg', acad: 'beg'},
    find: {beg: [{f: 'name', n: ['106:4', '99:7', '80:37', '113:5']}], old: [{f: 'name', n: ['106:4', '80:37', '96:15', '89:23', '92:19', '78:36']}], acad: [{f: 'name', n: '=apply'}]},
    read: {beg: [{f: 'read', n: ['106:4', '99:7', '96:2']}, {f: 'done'}], old: [{f: 'read', n: ['106:4', '80:37', '96:15', '92:19']}, {f: 'done'}], acad: [{f: 'read', n: '=listen'}, {f: 'done'}]}},
  acad: {def: [], sign: [], err: []}, plates: [274, 285, 300, 306], listen: ['106:4', '80:37', '96:15', '92:19', '89:23', '78:36'], apply: ['106:4', '80:37', '96:15', '89:23', '92:19', '78:36', '97:3', '86:6', '99:8', '113:3', '84:19', '90:2'],
  matn: {src: MS, v: [T1]},
  say: ['Look at the letter after the noon. It tells you the rule.', 'Clear, joined, turned into meem, or hidden?'],
  teach: 'هذه حصة تطبيق، بلا معلومة جديدة. اجعل الطالب يقول قبل كل نون: الحرف بعدها كذا، فالحكم كذا. وإن أخطأ مرتين في حكم واحد فارجع إلى درسه من الفهرس. أخطاؤه تُحفظ في «دفتر الأخطاء» لتراجعها أول الحصة القادمة.'
};
})();
