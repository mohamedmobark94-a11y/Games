/* The tajweed course: one rule a lesson, a book of eight steps in three versions. Order and the «جنات القرآن» step from Dina Essam's books (by permission, always named), pictures and quoted definitions from «التجويد المصوّر» (Dr Ayman Suwaid, by permission, always named with the plate number).
   Explanations are our own words. Ayat come only from quran.js. en = easy English. */
window.TJL = {izhar: {
  ar: 'الإظهار الحلقي', en: 'Izhar: read the noon clearly', letters: ['ء', 'ه', 'ع', 'ح', 'غ', 'خ'], rule: 'izhar',
  /* the book: the steps we write (the Jannat step comes from L.jn), three versions of each (beg = beginner, old = older, acad = academic; a string means «same as»). A step is a list of spreads: [first page, facing page] made of blocks (see BL in tajweed.js), or {f: a ready spread}. */
  how: {
    'ء': ['نقطع الصوت من آخر الحلق ثم نفتحه.', 'Stop the sound low in your throat, then open. It is the catch in “uh-oh”.'],
    'ه': ['نَفَس خفيف من آخر الحلق.', 'A light breath from low in your throat, like h in “hat”.'],
    'ع': ['نضيّق وسط الحلق، والصوت مستمر.', 'Squeeze the middle of your throat and keep your voice on. English has no letter like it.'],
    'ح': ['نضيّق وسط الحلق ويخرج نَفَس قوي بلا صوت.', 'Squeeze the middle of your throat and push out breath only, as if you fog up a glass.'],
    'غ': ['من أول الحلق، والصوت مستمر.', 'From the top of your throat with your voice on, close to a soft gargle.'],
    'خ': ['من أول الحلق، نَفَس بلا صوت.', 'From the top of your throat with breath only, like ch in the Scottish word “loch”.']},
  pairs: [['ء', 'ع'], ['ه', 'ح'], ['ح', 'خ'], ['غ', 'خ']],
  ask: {r: '106:4', o: [[2, 3], [5, 6]], ok: 1, q: ['استمع إلى الآية. في أيّ الموضعين تسمع النون واضحة؟', 'Listen to the ayah. In which place do you hear a clear n?'], y: ['نعم! النون هنا واضحة. لماذا هنا وليس هناك؟ هذا درس اليوم.', 'Yes! The n is clear here. Why here and not there? That is today’s lesson.'], n: ['استمع مرة أخرى: النون هنا ليست واضحة.', 'Listen again: the n is not clear here.']},
  goal: {beg: [['أعرف النون الساكنة والتنوين.', 'I know a still noon and tanween.'], ['أعرف ستة حروف من الحلق.', 'I know six letters from the throat.'], ['أقرأ النون قبلها واضحة.', 'I read the noon before them clearly.']], old: [['أعرف متى أُظهر النون الساكنة والتنوين.', 'I know when to read a still noon or tanween clearly.'], ['أعرف السبب: الحلق بعيد عن طرف اللسان.', 'I know why: the throat is far from the tip of the tongue.'], ['أجد الإظهار في المصحف وأقرؤه.', 'I can find izhar in the mushaf and read it.']], acad: [['أعرّف الإظهار لغة واصطلاحًا.', 'I can define izhar in language and in tajweed.'], ['أذكر حروفه وسببه ودليله من المتن.', 'I can give its letters, its reason and its line from the poem.'], ['أستخرجه من الآيات وأقرؤه بلا زيادة في الغنّة.', 'I can find it in ayat and read it with no extra nasal sound.']]},
  book: {
    hear: {beg: [{f: 'ask'}], old: 'beg', acad: 'beg'},
    terms: {
      beg: [
        [[['h', 'النون الساكنة', 'The still noon'], ['big', 'نْ'], ['p', 'نون عليها سكون. لا نقرأ معها فتحة ولا كسرة ولا ضمة.', 'A noon with a sukoon on it. It has no a, i or u.'], ['say', 'noon saakinah', 'saakinah means “still”: the letter does not move to a vowel.']], [['fig', 'ن'], ['try', 'ضع طرف لسانك خلف أسنانك العليا وقل: نْ', 'Put the tip of your tongue behind your top teeth and hum: nnn']]],
        [[['h', 'التنوين', 'Tanween'], ['big', 'بً  بٍ  بٌ'], ['p', 'نون ساكنة نسمعها في آخر الكلمة، ولا نكتبها نونًا.', 'A still noon that we hear at the end of a word. We do not write a noon.'], ['say', 'tanween', 'Two marks in place of one. The second mark is the n sound.']], [['eq', [['بً', 'بَنْ', 'ban'], ['بٍ', 'بِنْ', 'bin'], ['بٌ', 'بُنْ', 'bun']]], ['tb', 'ع', 2], ['try', 'أين التنوين في هذه الكلمة؟', 'Where is the tanween in these words?']]],
        [[['h', 'ستة حروف من الحلق', 'Six letters from the throat'], ['letters'], ['p', 'هذه الحروف الستة تخرج من الحلق. اضغط الحرف لترى مكانه.', 'These six letters come from the throat. Tap one to see its place.']], [['fig', '0'], ['try', 'ضع يدك على حلقك وقل: عَ  حَ  خَ', 'Put your hand on your throat and say: عَ  حَ  خَ']]]],
      old: [
        [[['h', 'النون الساكنة', 'The still noon'], ['big', 'نْ'], ['p', 'نون لا حركة عليها. نكتبها ونقرؤها، في وسط الكلمة أو آخرها.', 'A noon with no vowel. We write it and read it, in the middle or at the end of a word.'], ['tb', 'ع', 0]], [['h', 'التنوين', 'Tanween'], ['big', 'بً  بٍ  بٌ'], ['p', 'نون ساكنة زائدة في آخر الاسم. نسمعها عند الوصل، ولا نكتبها.', 'An extra still noon at the end of a noun. We hear it when we join, but we do not write it.'], ['tb', 'ع', 2]]],
        [[['h', 'حروف الحلق الستة', 'The six throat letters'], ['letters'], ['places']], [['fig', '0'], ['p', 'اضغط الحرف لترى مخرجه.', 'Tap a letter to see its place.']]]],
      acad: [
        [[['h', 'النون الساكنة والتنوين', 'The still noon and tanween'], ['dl', [['النون الساكنة', 'Still noon', 'نون لا حركة لها، تثبت في اللفظ والخط، وفي الوصل والوقف.', 'A noon with no vowel. It stays in speech and in writing, when joining and when stopping.'], ['التنوين', 'Tanween', 'نون ساكنة تلحق آخر الاسم لفظًا لا خطًّا، ووصلًا لا وقفًا.', 'A still noon added to the end of a noun: heard, not written; when joining, not when stopping.', 272]]]], [['h', 'الفرق بينهما', 'How they differ'], ['cmp', [['', '', 'النون الساكنة', 'Still noon', 'التنوين', 'Tanween'], ['في الخط', 'In writing', 'تُكتب', 'Written', 'لا يُكتب', 'Not written'], ['في الوقف', 'When stopping', 'تثبت', 'Stays', 'لا يثبت', 'Drops'], ['موضعها', 'Where', 'وسط الكلمة وآخرها', 'Middle or end', 'آخر الكلمة فقط', 'End only'], ['في الكلام', 'In', 'اسم وفعل وحرف', 'Nouns, verbs, particles', 'الأسماء', 'Nouns']]]]],
        [[['h', 'حروف الإظهار', 'The letters of izhar'], ['letters'], ['places']], [['fig', '0'], ['p', 'للحلق ثلاثة مخارج، ومن كل مخرج حرفان من حروف الإظهار.', 'The throat has three places. Two izhar letters come from each.']]]]},
    rule: {
      beg: [
        [[['h', 'نقرأ النون واضحة', 'Read the noon clearly'], ['sum'], ['p', 'إذا جاء بعد النون الساكنة أو التنوين حرف من هذه الستة، نقرأ النون واضحة.', 'When one of these six letters comes after a still noon or tanween, read the n clearly.'], ['say', 'izhaar', 'It means “to make clear”.']], [['tb', 'ع', 1], ['p', 'لسانك يقول النون، ثم حلقك يقول العين. صوتان واضحان.', 'Your tongue says n, then your throat says ʿayn. Two clear sounds.'], ['try', 'قلها ببطء، ثم أسرع. لا تطوّل النون.', 'Say it slowly, then faster. Do not stretch the n.']]]],
      old: [
        [[['h', 'القاعدة', 'The rule'], ['sum'], ['p', 'نون ساكنة أو تنوين، وبعدها حرف من حروف الحلق: نقرأ النون واضحة بلا تطويل.', 'A still noon or tanween, then a throat letter: read the noon clearly and do not stretch it.'], ['row', [['ه', 0], ['خ', 1], ['ح', 2]]]], [['h', 'لماذا؟', 'Why?'], ['figs', 'ن', 'ع'], ['p', 'النون من طرف اللسان، وهذه الحروف من الحلق. المكانان بعيدان، فيخرج كل حرف وحده.', 'Noon is from the tip of the tongue and these letters are from the throat. The two places are far apart, so each letter is said on its own.']]]],
      acad: [
        [[['h', 'الإظهار الحلقي', 'Izhar'], ['dl', '=def', 0, 2]], [['h', 'الدليل من المتن', 'The proof from the poem'], ['matn']]],
        [[['h', 'شرطه وسببه', 'When and why'], ['dl', '=def', 2, 4]], [['figs', 'ن', 'ع'], ['p', 'النون من طرف اللسان، والعين من وسط الحلق.', 'Noon: the tip of the tongue. ʿAyn: the middle of the throat.']]],
        [[['h', 'أمثلة من القرآن', 'Examples from the Qur’an'], ['tab', ['ء', 'ه', 'ع']]], [['tab', ['ح', 'غ', 'خ']]]]]},
    see: {beg: [{f: 'letter'}, {f: 'compare'}], old: 'beg', acad: [{f: 'letter'}, {f: 'compare'}, {f: 'plates'}]},
    try: {beg: [{f: 'games'}], old: 'beg', acad: 'beg'},
    find: {
      beg: [[[['h', 'علامة النون الواضحة', 'The sign of a clear noon'], ['sign', 0]], [['h', 'علامة التنوين الواضح', 'The sign of a clear tanween'], ['sign', 1]]], {f: 'hunt', n: ['108:2', '106:4', '88:5', '96:2']}],
      old: [[[['h', 'علامة النون الواضحة', 'The sign of a clear noon'], ['sign', 0]], [['h', 'علامة التنوين الواضح', 'The sign of a clear tanween'], ['sign', 1]]], {f: 'hunt', n: ['106:4', '88:5', '101:11', '97:5', '105:3', '113:5', '80:19', '95:6']}],
      acad: [[[['h', 'ضبط النون المظهرة', 'How a clear noon is marked'], ['sign', 0]], [['h', 'ضبط التنوين المظهر', 'How a clear tanween is marked'], ['sign', 1]]], {f: 'hunt', n: '=apply'}]},
    read: {
      beg: [{f: 'read', n: ['108:2', '96:2', '106:4']}, {f: 'done'}],
      old: [[[['h', 'انتبه', 'Watch out'], ['err', 0]], [['h', 'وانتبه أيضًا', 'And this one'], ['err', 1]]], {f: 'read', n: ['106:4', '88:5', '105:3', '101:11']}, {f: 'done'}],
      acad: [[[['h', 'أخطاء ننتبه لها', 'Mistakes to watch for'], ['err', 0]], [['err', 1]]], {f: 'read', n: '=listen'}, {f: 'done'}]}},
  acad: {
    def: [['الإظهار في اللغة', 'The word izhar', 'البيان.', 'Making something clear.', 262], ['في الاصطلاح', 'In tajweed', 'إخراج كلِّ حرفٍ من مخرجه من غير زيادةٍ في الغُنَّة.', 'Saying each letter from its own place, with no extra nasal sound.', 262],
      ['متى؟', 'When?', 'إذا جاء بعد النون الساكنة أو التنوين حرف من حروف الحلق الستة، في كلمة أو في كلمتين.', 'When one of the six throat letters comes after a still noon or tanween, in one word or in two.', 275],
      ['لماذا؟', 'Why?', 'لأن المخرجين متباعدان: النون من طرف اللسان، وهذه الحروف من الحلق.', 'The two places are far apart: noon is from the tip of the tongue, these letters are from the throat.', 0, 'القول السديد في علم التجويد، ص ٥٦']],
    sign: [['علامة النون المظهرة في المصحف: رأس خاء صغيرة فوق النون.', 'In the mushaf, a clear noon has this small sukoon sign above it.', ['tb', 'ء', 1], 278], ['علامة التنوين المظهر: الحركتان متراكبتان، واحدة فوق الأخرى.', 'A clear tanween has its two marks stacked, one above the other.', ['tb', 'ء', 2], 279]],
    err: [['تطويل الغنّة أكثر من المطلوب.', 'Making the nasal sound too long.', ['tb', 'ه', 1], 306], ['إخفاء النون عند الغين والخاء. (الإخفاء عندهما قراءة أبي جعفر، ونحن نقرأ لحفص.)', 'Hiding the noon before غ and خ. (That is the reading of Abu Jaʿfar. We read Hafs.)', ['tb', 'خ', 1], 306]]},
  places: {
    aqsa: {ar: 'أقصى الحلق', en: 'Bottom of the throat', l: ['ء', 'ه'], plate: 98, at: [76, 92], d: ['منطقة الأوتار الصوتية', 'Where the vocal cords are']},
    wasat: {ar: 'وسط الحلق', en: 'Middle of the throat', l: ['ع', 'ح'], plate: 99, at: [85, 66], d: ['منطقة لسان المزمار', 'By the flap above the windpipe']},
    adna: {ar: 'أدنى الحلق', en: 'Top of the throat', l: ['غ', 'خ'], plate: 100, at: [82, 47], d: ['جذر اللسان مع الحنك اللحمي', 'The root of the tongue and the soft palate']}},
  fig: {'ء': 'f-aqsa', 'ه': 'f-aqsa', 'ع': 'f-ayn', 'ح': 'f-ha', 'غ': 'f-ghayn', 'خ': 'f-kha', 'ن': 'f-nun'},
  names: {'ء': ['الهمزة', 'Hamza'], 'ه': ['الهاء', 'Ha (soft h)'], 'ع': ['العين', 'ʿAyn'], 'ح': ['الحاء', 'Ḥa (strong h)'], 'غ': ['الغين', 'Ghayn'], 'خ': ['الخاء', 'Kha'], 'ن': ['النون', 'Noon']},
  plates: [272, 273, 275, 276, 277, 278, 279, 112, 97, 98, 99, 100, 262, 306],
  listen: ['108:2', '96:2', '106:4', '88:5', '105:3', '101:11'],
  matn: {src: ['تحفة الأطفال، سليمان الجمزوري', 'Tuhfat al-Atfal, by Sulayman al-Jamzuri'], v: [
    ['لِلنُّونِ إِنْ تَسْكُنْ وَلِلتَّنْوِينِ', 'أَرْبَعُ أَحْكَامٍ فَخُذْ تَبْيِينِي', 'للنون الساكنة وللتنوين أربعة أحكام، فخذ بيانها.', 'A still noon and tanween have four rules. Here they are.'],
    ['فَالأَوَّلُ الإظْهَارُ قَبْلَ أَحْرُفِ', 'لِلْحَلْقِ سِتٌّ رُتِّبَتْ فَلْتَعْرِفِ', 'الأول: الإظهار، قبل ستة حروف من الحلق مرتبة، فاعرفها.', 'The first is izhar, before six throat letters. Know them in order.'],
    ['هَمْزٌ فَهَاءٌ ثُمَّ عَيْنٌ حَاءُ', 'مُهْمَلَتَانِ ثُمَّ غَيْنٌ خَاءُ', 'الهمزة والهاء، ثم العين والحاء بلا نقط، ثم الغين والخاء.', 'Hamza and ha, then ʿayn and ḥa with no dots, then ghayn and kha.']]},
  apply: ['108:2', '106:4', '97:5', '88:5', '101:11', '96:2', '80:19', '99:7', '92:5', '113:5', '95:6', '105:3'],
  say: ['This is a still noon. It has no a, i or u.', 'Tanween is a still noon that we hear but do not write.', 'These six letters come from the throat.', 'Before these letters, read the noon clearly. Do not stretch it.'],
  teach: 'ابدأ بسؤال: «أين تشعر بحرف الحاء؟» ودع الطالب يضع يده على حلقه. ثم اختر نسخة الشرح التي تناسبه من أعلى الصفحة، وتستطيع تغييرها في أي خطوة. الهدف في هذه الحصة قاعدة واحدة فقط، والحصة القادمة تطبيق عليها.'
}};
/* the contents of the book; a rule with an id in TJL is ready, the others are on the way */
window.TJU = [
  {ar: 'النون الساكنة والتنوين', en: 'The still noon and tanween', r: [['izhar', 'الإظهار', 'Izhar'], ['idgham', 'الإدغام', 'Idgham'], ['iqlab', 'القلب', 'Iqlab'], ['ikhfa', 'الإخفاء', 'Ikhfa'], ['four', 'الأحكام الأربعة معًا', 'The four rules together']]},
  {ar: 'الميم الساكنة والمشدّدتان واللامات والقلقلة', en: 'Still meem, doubled noon and meem, laams, qalqalah'},
  {ar: 'المدود', en: 'The madd rules'},
  {ar: 'التفخيم والترقيق والراء', en: 'Heavy and light letters, and raa'},
  {ar: 'مخارج الحروف وصفاتها', en: 'Where letters come from, and their qualities'},
  {ar: 'الوقف والابتداء', en: 'Stopping and starting'}];
