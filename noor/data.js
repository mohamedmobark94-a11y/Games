/* «رحلة نور البيان» — the path. Words are never typed here: every lesson reads them from book/data/books.js by page
   (pg = the pages it teaches, all their words are used; practice + Qur'an words of the same pages come along).
   kind: let (meet letters) · pairs (similar sounds) · forms (letter shapes) · rule (ONE new rule) · prac (practice, nothing new) · read (book pages to read)
   Every rule lesson is followed by practice lessons on that same rule. */
window.NOOR = {
 worlds: [
  {k:'letters', img:'orchard', ar:'بستان الحروف', en:'Letters orchard', sa:'أسماء الحروف وأصواتها', se:'Letter names and sounds'},
  {k:'join', img:'station', ar:'محطة الاتصال', en:'Joining station', sa:'كيف تمسك الحروف بعضها', se:'How letters hold hands'},
  {k:'harakat', img:'hills', ar:'تلال الحركات', en:'Vowel hills', sa:'الفتح والكسر والضم', se:'Fatḥ, kasr and ḍamm'},
  {k:'madd', img:'river', ar:'نهر المدود', en:'River of long sounds', sa:'نمدّ الصوت زمنين', se:'Stretch the sound: two beats'},
  {k:'sukun', img:'lake', ar:'بحيرة السكون', en:'Sukūn lake', sa:'الحرف الهادئ', se:'The quiet letter'},
  {k:'tanween', img:'valley', ar:'وادي التنوين', en:'Tanwīn valley', sa:'نون نسمعها ولا نكتبها', se:'An “n” we hear but do not write'},
  {k:'shadda', img:'fort', ar:'قلعة الشدّة', en:'Shadda fortress', sa:'الحرف القوي: حرفان في واحد', se:'The strong letter: two in one'},
  {k:'final', img:'library', ar:'مكتبة القارئ', en:'The reader’s library', sa:'نقرأ نصوصًا كاملة', se:'Reading whole texts'}],
 /* L(world, kind, ar, en, {pg, rule, …}) */
 lessons: (function(){ const o = [], n = {}; const L = (w, kind, ar, en, x) => { n[w] = (n[w] || 0) + 1; o.push(Object.assign({id: w + n[w], w, kind, ar, en}, x)); };
  ['ابتث','جحخد','ذرزس','شصضط','ظعغف','قكلم','نهوي'].forEach(g => { const l = g.split(''); L('letters','let', l.join(' '), 'Letters: ' + l.join(' '), {l, pg:[24]}); });
  L('letters','prac','كل الحروف','All 29 letters',{pg:[24,25,26,27,28], one:1});
  L('letters','rule','المفخّم والمرقّق','Heavy and light letters',{rule:'heavy', pg:[31], one:1, sort:'heavy'});
  L('letters','rule','الحروف اللثوية: ث ذ ظ','Tongue-tip letters: ث ذ ظ',{rule:'lith', pg:[31], one:1, sort:'lith'});
  L('letters','pairs','أصوات متشابهة','Sounds that are close',{pg:[37,38,39,40], pairs:['تط','سص','دض','ذظ','حه','كق','ءع','ثس','خغ','زظ']});
  L('join','rule','حروف تتصل وحروف لا تتصل','Letters that join, letters that do not',{rule:'join', pg:[43], forms:'بدسروم'});
  [['بتث',[45,46]],['جحخ',[47]],['دذرز',[48,49]],['سشصض',[50,51]],['طظعغ',[52,53]],['فقك',[54]],['لمن',[55,56]],['هوي',[57,59]]].forEach(([f, pg]) =>
    L('join','forms','أشكال: ' + f.split('').join(' '), 'Shapes of: ' + f.split('').join(' '), {forms:f, pg}));
  L('join','rule','بيوت الهمزة','Where the hamza sits',{rule:'hamza', pg:[58], sort:'hamza'});
  /* harakat */
  const H = (kind, ar, en, pg, of, sort, x) => L('harakat', kind, ar, en, Object.assign({pg, of, sort}, x));
  H('rule','الفتح','Al-Fatḥ',[69],'a',null,{rule:'a', see:'a'});
  H('prac','حرفان بالفتح: مرقّق ومفخّم','Two letters: light and heavy',[70,71],'a','heavy1');
  H('prac','المرقّق أمام المفخّم','Light meets heavy',[72,73],'a','heavy1');
  H('prac','المرقّق أمام المفخّم ٢','Light meets heavy 2',[74,75],'a','heavy1');
  H('prac','كلمات متصلة: من الألف إلى الخاء','Joined words: alif to khāʾ',[76,79],'a','heavy1');
  H('prac','كلمات متصلة: من الدال إلى الضاد','Joined words: dāl to ḍād',[80,81],'a','heavy1');
  H('prac','كلمات متصلة: من الطاء إلى الياء','Joined words: ṭāʾ to yāʾ',[82,83,84,85],'a','heavy1');
  H('prac','قارئ الفتح','Fatḥ reader',[86,87],'a','heavy1');
  H('rule','المقاطع: نصفّق للكلمة','Syllables: clap the word',[88,89,90],'a','beats',{rule:'syl'});
  H('prac','كلمات أطول بالفتح','Longer fatḥ words',[91],'a','beats');
  H('rule','الكسر','Al-Kasr',[95],'ai',null,{rule:'i', see:'i'});
  H('prac','حرفان: فتح وكسر','Two letters: fatḥ and kasr',[96,97],'ai','last');
  H('prac','كلمات بالكسر','Words with kasr',[98],'ai','hasi');
  H('prac','كلمات بالكسر ٢','Words with kasr 2',[99,100],'ai','last');
  H('prac','كلمات أطول بالكسر','Longer kasr words',[101],'ai','beats');
  H('rule','الضم','Aḍ-Ḍamm',[105],'aiu',null,{rule:'u', see:'u'});
  H('prac','حرفان: الحركات الثلاث','Two letters: all three vowels',[106,107],'aiu','last');
  H('prac','كلمات بالضم','Words with ḍamm',[108],'aiu','last');
  H('prac','كلمات بالضم ٢','Words with ḍamm 2',[109,110,111],'aiu','beats');
  H('prac','كلمات أطول بالضم','Longer ḍamm words',[112],'aiu','beats');
  H('prac','مراجعة الحركات الثلاث','The three vowels: review',[86,98,108,113,114,115,116],'aiu','last',{mix:1});
  H('prac','جمل قصيرة','Short sentences',[118,119],'aiu');
  H('prac','جمل قصيرة ٢','Short sentences 2',[120,121],'aiu');
  /* madd */
  const MADD = (ar, en, r, a, b) => { L('madd','rule','المدّ ' + ar,'Long sound: ' + en,{rule:r, pg:[a[0]], see:r, of:'aiu'}); L('madd','prac','قصير أم طويل؟ المدّ ' + ar,'Short or long? ' + en,{pg:a.slice(1), of:'aiu', sort:'long'});
    b.forEach(([pg, x, y, z]) => L('madd', z ? 'rule' : 'prac', x, y, Object.assign({pg, of:'aiu', sort:'beats'}, z ? {rule:z} : {}))); };
  MADD('بالألف','alif','aa',[132,133,134,135],[[[136],'كلمات بمدّ الألف','Words with long ā'],[[137],'الألف التي فوقها مدّة: آ','The letter آ','aamad'],[[139,140],'كلمات بمدّ الألف ٢','Words with long ā 2'],[[141],'كلمات أطول بالألف','Longer words with ā'],[[143],'الألف المقصورة: ى','The alif written ى','maq'],[[144],'كلمات بالألف المقصورة','Words with ى']]);
  MADD('بالياء','yāʾ','ii',[149,150,151,152],[[[153],'كلمات بمدّ الياء','Words with long ī'],[[154,155],'كلمات بمدّ الياء ٢','Words with long ī 2'],[[156],'كلمات أطول بالياء','Longer words with ī']]);
  MADD('بالواو','wāw','uu',[161,162,163,164],[[[165],'كلمات بمدّ الواو','Words with long ū'],[[166,167],'كلمات بمدّ الواو ٢','Words with long ū 2'],[[168],'كلمات أطول بالواو','Longer words with ū']]);
  L('madd','prac','مراجعة المدود الثلاثة','The three long sounds: review',{pg:[136,155,167,170,171,172,173,174,175], of:'aiu', sort:'madd3', mix:1});
  L('madd','prac','جمل بالمدود','Sentences with long sounds',{pg:[177,178], of:'aiu'});
  L('madd','prac','جمل بالمدود ٢','Sentences with long sounds 2',{pg:[179,180,181], of:'aiu'});
  /* sukun */
  L('sukun','rule','السكون','As-Sukūn',{rule:'suk', pg:[188], see:'suk', of:'aiu'});
  L('sukun','prac','مقطع واحد','One syllable',{pg:[189,190], of:'aiu', sort:'first'});
  L('sukun','prac','كلمات بالسكون','Words with sukūn',{pg:[191], of:'aiu', sort:'beats'});
  L('sukun','prac','كلمات بالسكون ٢','Words with sukūn 2',{pg:[192,193], of:'aiu', sort:'beats'});
  L('sukun','prac','كلمات أطول بالسكون','Longer sukūn words',{pg:[194,195], of:'aiu', sort:'beats'});
  L('sukun','rule','الراء: مرّة مفخّمة ومرّة مرقّقة','Rāʾ: sometimes heavy, sometimes light',{rule:'ra', pg:[191,193,194,195,198,199], of:'aiu', sort:'ra', only:'ر'});
  [[201,202],[203,204],[205,206],[207,208],[209,210]].forEach((pg, i) => L('sukun','prac','جمل بالسكون ' + '١٢٣٤٥'[i],'Sentences with sukūn ' + (i + 1),{pg, of:'aiu'}));
  /* tanween + shadda: the rule, words, sentences */
  const SET = (w, name, nameE, rows, srt) => rows.forEach(([r, ar, en, a, b, s]) => { L(w,'rule',name + ar,nameE + en,{rule:r, pg:a, see:r, of:'aiu'});
    b.forEach((pg, i) => L(w,'prac','كلمات: ' + name + ar + (i ? ' ' + '٠١٢٣٤'[i + 1] : ''),'Words: ' + nameE + en + (i ? ' ' + (i + 1) : ''),{pg, of:'aiu', sort:srt(r, i)}));
    if(s) L(w,'prac','جمل: ' + name + ar,'Sentences: ' + nameE + en,{pg:s, of:'aiu'}); });
  SET('tanween','التنوين ','Tanwīn ',[['an','بالفتح','with fatḥ',[220],[[221],[222,223,224],[225]],[226,227]],['in','بالكسر','with kasr',[231],[[232],[233,234,235],[236]],[237,238,239]],['un','بالضم','with ḍamm',[243],[[244],[245,246,247],[248]],null]], (r, i) => r === 'in' && i === 1 ? 'tan' : 'beats');
  L('tanween','prac','مراجعة التنوين','Tanwīn: review',{pg:[224,235,247,250,251,252,253,254], of:'aiu', sort:'tan', mix:1});
  [[256,257],[258,259],[260,261]].forEach((pg, i) => L('tanween','prac','جمل بالتنوين ' + '١٢٣'[i],'Sentences with tanwīn ' + (i + 1),{pg, of:'aiu'}));
  SET('shadda','الشدّة ','Shadda ',[['sa','مع الفتح','with fatḥ',[271],[[272,273],[274],[275,276,277],[278]],[279]],['si','مع الكسر','with kasr',[283],[[284,285],[286],[287,288,289],[290]],[291,292]],['su','مع الضم','with ḍamm',[296],[[297,298],[299],[300,301,302],[303]],null]], (r, i) => i ? 'beats' : 'heavy1');
  L('shadda','prac','جمل بالشدّة','Sentences with shadda',{pg:[309,310], of:'aiu'});
  L('shadda','rule','الشدّة مع التنوين','Shadda with tanwīn',{rule:'st', pg:[316], see:'st', of:'aiu', sort:'tan'});
  [[317],[318],[319]].forEach((pg, i) => L('shadda','prac','كلمات: شدّة وتنوين ' + '١٢٣'[i],'Words: shadda and tanwīn ' + (i + 1),{pg, of:'aiu', sort:'tan'}));
  L('shadda','prac','جمل: شدّة وتنوين','Sentences: shadda and tanwīn',{pg:[320,321,322], of:'aiu'});
  /* the reader's library: the book's own long texts, page by page */
  [['المراجعة النهائية ١','Final revision 1',323,330],['المراجعة النهائية ٢','Final revision 2',331,338],['تمارين نهائية','Final exercises',339,343],['كلمات عن عقيدتنا','Words about our faith',344,346],['شعر أدبي','Literary poetry',347,354],['اقتباسات أدبية','Literature quotes',355,360],['مقال قصير','Short article',361,362],['شعر للحفظ','Poetry to memorise',363,365],['مأثورات نبوية','Prophetic sayings',366,367],['آيات قرآنية','Verses of the Qurʾan',368,371]]
   .forEach(([ar, en, a, b]) => L('final','read',ar,en,{pg:Array.from({length:b - a + 1}, (_, i) => a + i)}));
  return o; })(),
 /* rules: name, mouth picture (open | smile | round), 3 short lines, the change to watch (from → to), the usual mistake */
 rules: {
  heavy:{n:['التفخيم','Heavy letters'], p:[['سبعة أحرف مفخّمة دائمًا: خ ص ض ط ظ غ ق','Seven letters are always heavy: خ ص ض ط ظ غ ق'],['مؤخرة اللسان ترتفع، فيمتلئ الفم بالصوت.','The back of the tongue goes up and the sound fills the mouth.'],['الصوت مع الحروف المرقّقة خفيف.','With light letters the sound is thin.']], ch:[['ت','ط'],['س','ص'],['ذ','ظ']], no:['لا ندوّر الشفتين مع المفخّم، فالتفخيم من اللسان.','Do not round the lips: heaviness comes from the tongue.']},
  lith:{n:['الحروف اللثوية','Tongue-tip letters'], p:[['ثلاثة أحرف: ث ذ ظ','Three letters: ث ذ ظ'],['طرف اللسان يخرج قليلًا بين الأسنان.','The tip of the tongue comes out a little between the teeth.'],['ث مثل think، وذ مثل this، وظ مثل ذ لكنها مفخّمة.','ث as in “think”, ذ as in “this”, ظ like ذ but heavy.']], ch:[['س','ث'],['ز','ذ'],['ذ','ظ']], no:['إذا بقي اللسان في الداخل صارت الثاء سينًا.','If the tongue stays inside, ث turns into س.']},
  join:{n:['اتصال الحروف','Joining letters'], p:[['أكثر الحروف تمسك جارها من الجهتين.','Most letters hold hands on both sides.'],['ستة أحرف لا تمسك ما بعدها: ا د ذ ر ز و','Six letters never hold the next one: ا د ذ ر ز و'],['يتغيّر شكل الحرف حسب مكانه: أول، وسط، آخر.','A letter changes shape: start, middle, end.']], ch:[['ك ت ب','كتب'],['د ر س','درس'],['م ل ك','ملك']], no:['النقاط لا تتغيّر أبدًا، فانظر إليها أولًا.','The dots never change, so look at them first.']},
  hamza:{n:['بيوت الهمزة','The hamza’s seats'], p:[['الهمزة حرف صغير يجلس في أماكن كثيرة.','The hamza is a small letter with many seats.'],['مع الألف: أ إ، وعلى الواو: ؤ، وعلى الياء: ئ، ووحدها: ء','With alif أ إ, on wāw ؤ, on yāʾ ئ, or alone ء'],['صوتها واحد في كل البيوت.','Its sound is the same in every seat.']], ch:[['ء','أ'],['ء','ؤ'],['ء','ئ']], no:['نقرأ الهمزة، ولا نقرأ الكرسي الذي تحتها.','Read the hamza, not the seat under it.']},
  a:{n:['الفتح','Al-Fatḥ'], m:'open', p:[['خط صغير فوق الحرف.','A small line above the letter.'],['نفتح الفم.','We open the mouth.'],['الصوت قصير: زمن واحد.','A short sound: one beat.']], ch:[['ب','بَ'],['س','سَ'],['ق','قَ']], no:['لا نطيل الصوت: بَ وليس بَا.','Do not stretch it: بَ, not بَا.']},
  i:{n:['الكسر','Al-Kasr'], m:'smile', p:[['خط صغير تحت الحرف.','A small line under the letter.'],['ينزل الفك إلى أسفل كأننا نبتسم.','The jaw drops, as if we smile.'],['الصوت قصير: زمن واحد.','A short sound: one beat.']], ch:[['بَ','بِ'],['سَ','سِ'],['قَ','قِ']], no:['لا نقرؤها مثل e في bed، بل كسرة واضحة.','Not like “e” in “bed”: make it a clear “i”.']},
  u:{n:['الضم','Aḍ-Ḍamm'], m:'round', p:[['واو صغيرة فوق الحرف.','A tiny wāw above the letter.'],['نضم الشفتين إلى الأمام.','We round the lips forward.'],['الصوت قصير: زمن واحد.','A short sound: one beat.']], ch:[['بِ','بُ'],['سَ','سُ'],['قِ','قُ']], no:['لا نقرؤها مثل o، والشفتان مضمومتان جيدًا.','Not like “o”: keep the lips well rounded.']},
  syl:{n:['المقطع','The syllable'], p:[['كل حرف عليه حركة يبدأ مقطعًا جديدًا.','Every letter with a vowel starts a new syllable.'],['نصفّق مرة لكل مقطع.','Clap once for each syllable.'],['الحرف الساكن يلتصق بما قبله.','A quiet letter sticks to the one before it.']], ch:[['كَ تَ بَ','كَتَبَ'],['وَ جَ لَ سَ','وَجَلَسَ']], no:['لا نقف بين المقاطع عند قراءة الكلمة كاملة.','No stops between syllables when you read the whole word.']},
  aa:{n:['المدّ بالألف','Long ā'], m:'open', p:[['فتح، ثم ألف بلا حركة.','A fatḥ, then an alif with no vowel.'],['الفم كما في الفتح، لكن الصوت أطول.','The mouth is the same as fatḥ, but longer.'],['نمدّ زمنين.','Stretch it for two beats.']], ch:[['بَ','بَا'],['نَ','نَا'],['قَ','قَا']], no:['لا نقصّر المدّ، فقد يتغيّر المعنى.','Do not cut it short: the meaning may change.']},
  aamad:{n:['آ','The letter آ'], m:'open', p:[['همزة بعدها ألف مدّ، كُتبتا في حرف واحد.','A hamza and a long alif written as one letter.'],['آ تُقرأ مثل ءَا','آ is read like ءَا'],['نمدّ زمنين.','Two beats.']], ch:[['ءَا','آ'],['أَ','آ']], no:['لا نقرؤها قصيرة مثل أَ.','Do not read it short like أَ.']},
  maq:{n:['الألف المقصورة','Alif maqṣūra'], m:'open', p:[['شكلها ياء بلا نقطتين: ى','It looks like a yāʾ without dots: ى'],['تأتي في آخر الكلمة، وقبلها فتح.','It comes at the end of a word, after a fatḥ.'],['نقرؤها ألفًا: زمنين.','Read it as alif: two beats.']], ch:[['مَ تَا','مَتَى'],['رَ مَا','رَمَى']], no:['لا نقرؤها ياء.','Do not read it as yāʾ.']},
  ii:{n:['المدّ بالياء','Long ī'], m:'smile', p:[['كسر، ثم ياء بلا حركة.','A kasr, then a yāʾ with no vowel.'],['الفم كما في الكسر، لكن الصوت أطول.','The mouth is the same as kasr, but longer.'],['نمدّ زمنين.','Two beats.']], ch:[['بِ','بِي'],['نِ','نِي'],['قِ','قِي']], no:['إذا كان على الياء حركة فهي حرف عادي وليست مدًّا.','If the yāʾ has a vowel, it is a normal letter, not a long sound.']},
  uu:{n:['المدّ بالواو','Long ū'], m:'round', p:[['ضم، ثم واو بلا حركة.','A ḍamm, then a wāw with no vowel.'],['الشفتان كما في الضم، لكن الصوت أطول.','The lips are the same as ḍamm, but longer.'],['نمدّ زمنين.','Two beats.']], ch:[['بُ','بُو'],['نُ','نُو'],['قُ','قُو']], no:['إذا كان على الواو حركة فهي حرف عادي وليست مدًّا.','If the wāw has a vowel, it is a normal letter, not a long sound.']},
  suk:{n:['السكون','As-Sukūn'], p:[['دائرة صغيرة فوق الحرف.','A small circle above the letter.'],['الحرف هادئ، لا حركة له.','The letter is quiet: it has no vowel.'],['يلتصق بالحرف الذي قبله في مقطع واحد.','It sticks to the letter before it, in one syllable.']], ch:[['قُ مْ','قُمْ'],['مَ نْ','مَنْ'],['هَ لْ','هَلْ']], no:['لا نضيف حركة بعد الساكن: قُمْ وليس قُمُ.','Do not add a vowel after it: قُمْ, not قُمُ.']},
  ra:{n:['أحوال الراء','The two faces of rāʾ'], p:[['مع الفتح والضم: مفخّمة.','With fatḥ or ḍamm: heavy.'],['مع الكسر: مرقّقة.','With kasr: light.'],['والساكنة تتبع ما قبلها غالبًا: بعد الفتح والضم مفخّمة، وبعد الكسر مرقّقة.','With sukūn it usually follows the vowel before it: heavy after fatḥ or ḍamm, light after kasr.']], ch:[['رِ','رَ'],['إِرْ','أَرْ'],['رِ','رُ']], no:['لا نكرّر الراء كثيرًا، ضربة لسان واحدة خفيفة.','Do not roll it many times: one light tap.']},
  an:{n:['تنوين الفتح','Tanwīn with fatḥ'], m:'open', p:[['فتحتان فوق الحرف.','Two fatḥas above the letter.'],['نسمع نونًا في الآخر ولا نكتبها.','We hear an “n” at the end but do not write it.'],['تأتي بعدها ألف غالبًا، ولا نقرأ هذه الألف عند الوصل.','An alif often follows; we do not read it when we continue.']], ch:[['بَنْ','بًا'],['مَثَلَ','مَثَلًا']], no:['لا نمدّ الألف وننطق النون معًا.','Do not stretch the alif and say the “n” together.']},
  in:{n:['تنوين الكسر','Tanwīn with kasr'], m:'smile', p:[['كسرتان تحت الحرف.','Two kasras under the letter.'],['نسمع نونًا في الآخر ولا نكتبها.','We hear an “n” but do not write it.'],['لا ألف بعدها.','No alif after it.']], ch:[['بِنْ','بٍ'],['بَيْتِ','بَيْتٍ']], no:['لا نقف قبل النون.','Do not stop before the “n”.']},
  un:{n:['تنوين الضم','Tanwīn with ḍamm'], m:'round', p:[['ضمتان فوق الحرف.','Two ḍammas above the letter.'],['نسمع نونًا في الآخر ولا نكتبها.','We hear an “n” but do not write it.'],['لا ألف بعدها.','No alif after it.']], ch:[['بُنْ','بٌ'],['شَيْخُ','شَيْخٌ']], no:['نضم الشفتين جيدًا، ثم ننطق النون.','Round the lips well, then say the “n”.']},
  sa:{n:['الشدّة مع الفتح','Shadda with fatḥ'], m:'open', p:[['الشدّة مثل رأس السين فوق الحرف.','The shadda looks like a tiny “w” above the letter.'],['حرفان في حرف: الأول ساكن والثاني مفتوح.','Two letters in one: the first is quiet, the second has fatḥ.'],['نضغط على الحرف، ثم نتركه.','Press on the letter, then let go.']], ch:[['رَدْ دَ','رَدَّ'],['مَسْ سَ','مَسَّ']], no:['لا نقرؤه خفيفًا كحرف واحد.','Do not read it lightly like one letter.']},
  si:{n:['الشدّة مع الكسر','Shadda with kasr'], m:'smile', p:[['الأول ساكن والثاني مكسور.','The first is quiet, the second has kasr.'],['قد تُكتب الكسرة تحت الشدّة، فوق الحرف.','The kasra may be written just under the shadda, above the letter.'],['نضغط على الحرف، ثم نتركه.','Press, then let go.']], ch:[['رَبْ بِ','رَبِّ'],['حَقْ قِ','حَقِّ']], no:['انظر جيدًا: كسرة تحت الشدّة، وليست فتحة.','Look carefully: a kasra under the shadda, not a fatḥa.']},
  su:{n:['الشدّة مع الضم','Shadda with ḍamm'], m:'round', p:[['الأول ساكن والثاني مضموم.','The first is quiet, the second has ḍamm.'],['الضمة فوق الشدّة.','The ḍamma sits on top of the shadda.'],['نضغط على الحرف، ثم نضم الشفتين.','Press, then round the lips.']], ch:[['كُلْ لُ','كُلُّ'],['حَقْ قُ','حَقُّ']], no:['لا نترك الضغط على الحرف الأول.','Do not skip the press on the first letter.']},
  st:{n:['الشدّة مع التنوين','Shadda with tanwīn'], p:[['نضغط على الحرف أولًا.','First press on the letter.'],['ثم ننطق نون التنوين.','Then say the “n” of the tanwīn.'],['نجمع بين شيئين تعلّمناهما.','We join two things we already know.']], ch:[['حَقُّ','حَقٌّ'],['حَظَّ','حَظًّا'],['شَكِّ','شَكٍّ']], no:['لا ننسى النون، ولا ننسى الشدّة.','Do not lose the “n” or the shadda.']}
 }
};
/* 28 letters: [key, letter, name, name-en, picture, word, meaning]; sounds assets/voice/ar/zero1, pictures assets/img/abc */
window.NOOR.abc = [["alif", "ا", "أَلِف", "Alif", "arnab", "أَرْنَب", "rabbit"], ["ba", "ب", "بَاء", "Bāʾ", "batta", "بَطَّة", "duck"], ["ta", "ت", "تَاء", "Tāʾ", "tuffaha", "تُفَّاحَة", "apple"], ["tha", "ث", "ثَاء", "Thāʾ", "thalab", "ثَعْلَب", "fox"], ["jim", "ج", "جِيم", "Jīm", "jamal", "جَمَل", "camel"], ["ha", "ح", "حَاء", "Ḥāʾ", "hisan", "حِصَان", "horse"], ["kha", "خ", "خَاء", "Khāʾ", "kharuf", "خَرُوف", "sheep"], ["dal", "د", "دَال", "Dāl", "dubb", "دُبّ", "bear"], ["dhal", "ذ", "ذَال", "Dhāl", "dhura", "ذُرَة", "corn"], ["ra", "ر", "رَاء", "Rāʾ", "rumman", "رُمَّان", "pomegranate"], ["zay", "ز", "زَاي", "Zāy", "zarafa", "زَرَافَة", "giraffe"], ["sin", "س", "سِين", "Sīn", "samaka", "سَمَكَة", "fish"], ["shin", "ش", "شِين", "Shīn", "shams", "شَمْس", "sun"], ["sad", "ص", "صَاد", "Ṣād", "sunduq", "صُنْدُوق", "box"], ["dad", "ض", "ضَاد", "Ḍād", "difda", "ضِفْدَع", "frog"], ["taa", "ط", "طَاء", "Ṭāʾ", "taira", "طَائِرَة", "plane"], ["zaa", "ظ", "ظَاء", "Ẓāʾ", "zarf", "ظَرْف", "envelope"], ["ayn", "ع", "عَيْن", "ʿAyn", "inab", "عِنَب", "grapes"], ["ghayn", "غ", "غَيْن", "Ghayn", "ghazal", "غَزَال", "gazelle"], ["fa", "ف", "فَاء", "Fāʾ", "fil", "فِيل", "elephant"], ["qaf", "ق", "قَاف", "Qāf", "qamar", "قَمَر", "moon"], ["kaf", "ك", "كَاف", "Kāf", "kitab", "كِتَاب", "book"], ["lam", "ل", "لَام", "Lām", "laymun", "لَيْمُون", "lemon"], ["mim", "م", "مِيم", "Mīm", "mawz", "مَوْز", "bananas"], ["nun", "ن", "نُون", "Nūn", "nahla", "نَحْلَة", "bee"], ["hha", "ه", "هَاء", "Hāʾ", "hadiyya", "هَدِيَّة", "gift"], ["waw", "و", "وَاو", "Wāw", "warda", "وَرْدَة", "rose"], ["ya", "ي", "يَاء", "Yāʾ", "yad", "يَد", "hand"]];
