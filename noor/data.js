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
  L('letters','rule','قبل أن نبدأ','Before we start',{rule:'start', pg:[22,23]});
  ['ابتث','جحخد','ذرزس','شصضط','ظعغف','قكلم','نهوي'].forEach(g => { const l = g.split(''); L('letters','let', l.join(' '), 'Letters: ' + l.join(' '), {l, pg:[24]}); });
  L('letters','prac','كل الحروف','All 29 letters',{pg:[24,25,26,27,28], one:1});
  L('letters','rule','من أين يخرج الصوت؟','Where does the sound come from?',{rule:'place', pg:[29,30], one:1, sort:'place', map:1});
  L('letters','rule','حروف تعرفها وحروف جديدة','Sounds you know and new sounds',{rule:'engl', pg:[36,37], one:1, sort:'engl', how:1});
  L('letters','rule','المفخّم والمرقّق','Heavy and light letters',{rule:'heavy', pg:[31,32,33,35], one:1, sort:'heavy'});
  L('letters','rule','الحروف اللثوية: ث ذ ظ','Tongue-tip letters: ث ذ ظ',{rule:'lith', pg:[31,34,39], one:1, sort:'lith'});
  L('letters','pairs','أصوات متشابهة','Similar sounds',{pg:[38,40], pairs:['عهح','تدط','ضط','خغ','سص','قك']});   /* the book's six groups, p. 40 */
  L('join','rule','حروف تتصل وحروف لا تتصل','Letters that join, letters that do not',{rule:'join', pg:[41,42,43], forms:'بدس'});
  [['ابتث',[44,45]],['جحخ',[47]],['دذرز',[48,49]],['سشصض',[50,51]],['طظعغ',[52,53]],['فقك',[54]],['لمن',[55]],['هوي',[57,59]]].forEach(([f, pg]) =>
    L('join','forms','أشكال: ' + f.split('').join(' '), 'Shapes of: ' + f.split('').join(' '), {forms:f, pg}));
  L('join','rule','التاء المربوطة: ة','The tied tāʾ: ة',{rule:'tamar', pg:[46], look:'ة'});
  L('join','rule','لام ألف: لا','Lām with alif: لا',{rule:'lamalif', pg:[56], look:'لا'});
  L('join','rule','بيوت الهمزة','Where the hamza sits',{rule:'hamza', pg:[58], sort:'hamza'});
  L('join','rule','الحروف + الرموز','Letters + symbols',{rule:'symbols', pg:[60,61], look:''});
  /* harakat */
  const H = (kind, ar, en, pg, of, sort, x) => L('harakat', kind, ar, en, Object.assign({pg, of, sort}, x));
  H('rule','الفتح','Al-Fatḥ',[69],'a',null,{rule:'a', see:'a', three:1, mouth:'a', terms:'a'});   /* p. 65 three · p. 67 mouth · p. 68 terms */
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
  start:{n:['قبل أن نبدأ','Before we start'], p:[['نقرأ العربية من اليمين إلى اليسار.','Arabic is read from right to left.'],['أكثر حروف الكلمة تمسك بعضها.','Most letters in a word are joined.'],['لا حروف كبيرة وحروف صغيرة.','There are no capital letters.'],['نقرأ الكلمة كما هي مكتوبة.','Words are read just as they are written.'],['أكثر الأصوات العربية تعرفها من الإنجليزية.','You already know most Arabic sounds from English.']], ch:[], no:['لا تبدأ من اليسار، فالبداية دائمًا من اليمين.','Do not start from the left: always begin on the right.'],
    q:[[1,'نقرأ العربية من اليمين إلى اليسار.','We read Arabic from right to left.'],[0,'في العربية حروف كبيرة وحروف صغيرة.','Arabic has capital and small letters.'],[1,'أكثر الحروف في الكلمة متصلة.','Most letters in a word are joined.'],[0,'كل الأصوات العربية غريبة عنك.','All Arabic sounds are new to you.'],[1,'نقرأ الكلمة كما هي مكتوبة.','We read a word just as it is written.']]},
  place:{n:['مخرج الحرف','Where a letter is made'], p:[['لكل حرف مكان يخرج منه.','Every letter has a place where it is made.'],['إذا تغيّر المكان تغيّر الصوت، وقد يتغيّر المعنى.','Change the place and the sound changes, and maybe the meaning too.'],['ثلاثة أماكن: الشفتان، واللسان، والحلق.','Three places: the lips, the tongue and the throat.']], ch:[], no:['ضع يدك على حلقك لتشعر بحروف الحلق.','Put your hand on your throat to feel the throat letters.']},
  engl:{n:['حروف تعرفها وحروف جديدة','Sounds you know and new sounds'], p:[['حروف كثيرة صوتها موجود في الإنجليزية، مثل ب وس وم.','Many letters sound like English letters, such as ب (B), س (S), م (M).'],['ص وض: قريبان من S وD، لكن أثقل.','ص and ض are close to S and D, but heavier.'],['سبعة أصوات جديدة: ح خ ط ظ ع غ ق','Seven new sounds: ح خ ط ظ ع غ ق']], ch:[], no:['لا تستبدل الصوت الجديد بصوت إنجليزي قريب منه.','Do not swap a new sound for an English one that is near it.']},
  tamar:{n:['التاء المربوطة','The tied tāʾ'], p:[['شكل آخر للتاء، يأتي في آخر الكلمة فقط.','Another shape of tāʾ, only at the end of a word.'],['بعد حرف لا يتصل: ة، وبعد حرف يتصل: ـة','After a letter that does not join: ة. After one that joins: ـة'],['أكثر كلماتها مؤنثة.','Most of these words are feminine.']], ch:[['ت','ة'],['عد + ة','عدة'],['جن + ة','جنة']], no:['لها نقطتان. بلا نقطتين هي هاء: ه','It has two dots. Without dots it is hāʾ: ه']},
  lamalif:{n:['لام ألف','Lām with alif'], p:[['إذا جاءت الألف بعد اللام صار لهما شكل واحد: لا','When alif comes after lām, they share one shape: لا'],['هما حرفان، لا حرف واحد.','They are two letters, not one.'],['وفي وسط الكلمة وآخرها: ـلا','In the middle and at the end: ـلا']], ch:[['ل + ا','لا'],['س + ل + ا + م','سلام'],['م + ث + ل + ا','مثلا']], no:['لا ننسَ الألف عند القراءة.','Do not forget the alif when you read.']},
  symbols:{n:['الحروف + الرموز','Letters + symbols'], p:[['لنقرأ العربية نحتاج إلى الحروف والرموز معًا.','To read Arabic we need the letters and the symbols.'],['عرفت الحروف. الآن خمس عائلات من الرموز:','You know the letters. Now, five families of symbols:'],['الحركات، والمدود، والسكون، والتنوين، والتشديد.','Short vowels, long sounds, sukūn, tanwīn and shadda.']], ch:[['ب','بَ'],['بَ','بَا'],['أَب','أَبْ'],['بَ','بً'],['أَب','أَبَّ']], no:['نتعلّم عائلة واحدة في كل مرة.','We learn one family at a time.']},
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
/* the sound of each letter for a learner who does NOT know Arabic (book p. 30, 36, 37):
   k = same as an English sound | near | none; en = the English letter, w + pic = an ENGLISH word that starts with that sound (never an Arabic word),
   pl = where it is made (lips, tongue, throat), tip = how to make it, act = the picture of the tip */
window.NOOR.snd = (function(){ const o = {}, S = (c, k, pl, en, w, pic, tip, act) => o[c] = {k, pl, en, w, pic, tip, act};
 S('ا','same','throat','A','Apple','abc/tuffaha'); S('ب','same','lips','B','Bear','abc/dubb'); S('ت','same','tongue','T','Tree','noor/s-tree'); S('ث','same','tongue','Th','Thumb','noor/s-thumb',['طرف اللسان بين الأسنان.','Tongue tip between the teeth, as in “thanks”.']);
 S('ج','same','tongue','J','Giraffe','abc/zarafa'); S('ح','none','throat','','','',['تنفّس على زجاج بارد: ههه، من وسط الحلق.','Breathe on a cold window: a warm, strong “hhh” from the throat.'],'fog'); S('خ','none','throat','','','',['مثل صوت الشخير الخفيف.','Like a soft snore, or “ch” in the Scottish “loch”.'],'snore');
 S('د','same','tongue','D','Duck','abc/batta'); S('ذ','same','tongue','Th','The',null,['طرف اللسان بين الأسنان مع صوت.','Tongue tip between the teeth with a buzz, as in “the”.']); S('ر','same','tongue','R','Rabbit','abc/arnab',['ضربة لسان واحدة خفيفة.','One light tap of the tongue.']); S('ز','same','tongue','Z','Zebra','noor/s-zebra');
 S('س','same','tongue','S','Sun','abc/shams'); S('ش','same','tongue','Sh','Sheep','abc/kharuf'); S('ص','near','tongue','S','Su-ddenly',null,['سين قوية: ارفع مؤخرة اللسان.','A strong S: lift the back of the tongue.'],'strong'); S('ض','near','tongue','D','D-ouble',null,['دال قوية من جانب اللسان.','A strong D, made with the side of the tongue.'],'strong');
 S('ط','none','tongue','','','',['تاء قوية: ارفع مؤخرة اللسان.','A strong T: lift the back of the tongue.'],'strong'); S('ظ','none','tongue','','','',['ذال قوية: طرف اللسان بين الأسنان، ومؤخرته مرفوعة.','A strong “the”: tongue tip out, back of the tongue up.'],'strong'); S('ع','none','throat','','','',['من وسط الحلق، كأنك تقول «آه» للطبيب وتضغط قليلًا.','From the middle of the throat: say “aah” for the doctor, and squeeze a little.'],'doctor'); S('غ','none','throat','','','',['مثل صوت الغرغرة بالماء.','Like gargling water.'],'gargle');
 S('ف','same','lips','F','Fish','abc/samaka'); S('ق','none','tongue','','','',['كاف من آخر اللسان، قريبة من الحلق.','A deep K from the very back of the tongue.'],'throat'); S('ك','same','tongue','K','Corn','abc/dhura'); S('ل','same','tongue','L','Lemon','abc/laymun'); S('م','same','lips','M','Moon','abc/qamar');
 S('ن','same','tongue','N','Nest','noor/s-nest'); S('ه','same','throat','H','Hand','abc/yad'); S('و','same','lips','W','Watermelon','noor/s-melon'); S('ي','same','tongue','Y','Yo-yo','noor/s-yoyo'); S('ء','same','throat','A','Apple','abc/tuffaha'); return o; })();
/* the book's own example words for each letter at the start, middle and end (p. 44–59) */
window.NOOR.ex = {'ا':['','ماء','دنيا'],'ب':['بعد','قبل','عنب'],'ت':['تمر','متن','سبت'],'ث':['ثقة','فثم','حث'],'ج':['جمر','مجن','يلج'],'ح':['حتم','بحر','رمح'],'خ':['خير','نخل','شيخ'],'د':['دعا','عدم','يمد'],'ذ':['ذيل','نذر','يشذ'],'ر':['رجل','مرد','مطر'],'ز':['زوج','مزق','خبز'],'س':['سهم','مسن','يئس'],'ش':['شعر','حشر','يعش'],'ص':['صقر','مصر','ينص'],'ض':['ضوء','مضر','بيض'],'ط':['طرق','خطر','خيط'],'ظ':['ظمأ','حظر','غيظ'],'ع':['عيد','بعد','سبع'],'غ':['غرب','لغة','يصغ'],'ف':['فرق','تفد','زيف'],'ق':['قمر','بقر','فرق'],'ك':['كتب','مكر','ظنك'],'ل':['لبن','قلب','عمل'],'م':['ماء','قمر','يوم'],'ن':['نهر','سنة','عين'],'ه':['هرة','نهر','وجه'],'و':['وقت','موت','نحو'],'ي':['يزن','بيت','يفي']};
/* pages of the book whose explanation is already an activity here, and pages that hold only a title.
   Every other explanation page is shown as it is («شرح الكتاب») in its own lesson until it is turned into an activity: move it to DONE then. */
window.NOOR.DONE = [23,29,30,32,33,34,35,36,37,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,59,60,61, 64,65,67,68,122,123,126,182,183,185,211,212,214,262,263,265];   /* the second line of pages repeats the map of symbols (p. 60–61) */
/* the three vowels as the book draws them: sign colour, above or below the letter, name, sound for a learner who does not know Arabic (p. 65).
   mouth = how to say it (p. 67), terms = sign · state · letter (p. 68); the lines of at-Tibi are the ones printed on those pages (checked: Shamela, Fath Rabb al-Bariyya, p. 119-120) */
window.NOOR.vow = {
 a:{m:'َ', c:'#8B5738', up:1, n:['فتحة','Fatḥa'], st:['الفتح','Al-Fatḥ'], l:'a', w:'a very short “a”',
  mouth:{do:['نفتح الفم','By opening the mouth'], b:['افتح الفم','Open the mouth'], bad:['خطأ شائع: لا نفتح الفم جيدًا.','Common mistake: not opening the mouth properly.'], ok:['أحسنت! الفم مفتوح، والصوت واضح.','Well done! The mouth is open and the sound is clear.'],
   q:['وَالْمَفْتُوحُ بِالْفَتْحِ افْهَمِ','A letter with fatḥ is said by opening the mouth: understand this.']},
  terms:{t:[['s','الفتحة','Al-Fatḥa','اسم الرمز','The name of the symbol'],['h','الفتح','Al-Fatḥ','اسم الحالة','The name of the state'],['l','المفتوح','Al-Maftūḥ','صفة الحرف الذي عليه فتحة','What we call the letter that has it']], see:['نفتح الفم مع الحرف','Opening the mouth with the letter'],
   q:['كَذَاكَ ذُو فَتْحٍ وَذُو كَسْرٍ يَجِبْ – إِتْمَامُ كُلٍّ مِنْهُمَا افْهَمْهُ تُصِبْ','The same for a letter with fatḥ and a letter with kasr: say each one fully. Understand this and you will be right.']}},
 i:{m:'ِ', c:'#1B8F4F', up:0, n:['كسرة','Kasra'], st:['الكسر','Al-Kasr'], l:'i', w:'a very short “i”, as in “sit”',
  mouth:{do:['نخفض الفك','By dropping the jaw'], b:['اخفض الفك','Drop the jaw'], bad:['خطأ شائع: لا نخفض الفك جيدًا.','Common mistake: not dropping the jaw properly.'], ok:['أحسنت! الفك منخفض، والصوت واضح.','Well done! The jaw is down and the sound is clear.'],
   q:['وَذُو انْخِفَاضٍ بِانْخِفَاضٍ لِلْفَمِ يَتِمُّ','A letter with kasr is said fully by lowering the jaw.']}},
 u:{m:'ُ', c:'#CF3F3A', up:1, n:['ضمّة','Ḍamma'], st:['الضم','Aḍ-Ḍamm'], l:'u', w:'a very short “u”, as in “put”',
  mouth:{do:['نضم الشفتين','By rounding the lips'], b:['ضمّ الشفتين','Round the lips'], bad:['خطأ شائع: لا نضم الشفتين جيدًا.','Common mistake: not rounding the lips properly.'], ok:['أحسنت! الشفتان مضمومتان، والصوت واضح.','Well done! The lips are round and the sound is clear.'],
   q:['وَكُلُّ مَضْمُومٍ فَلَنْ يَتِمَّا – إِلَّا بِضَمِّ الشَّفَتَيْنِ ضَمَّا','A letter with ḍamm is only complete when the two lips are rounded.']}}};
window.NOOR.TITLE = [22,38,41,62,63,66,92,102,113,117,124,125,128,145,157,170,176,184,197,200,213,215,217,228,240,250,255,264,266,268,280,293,304,308,312];
window.NOOR.abc = [["alif", "ا", "أَلِف", "Alif", "arnab", "أَرْنَب", "rabbit"], ["ba", "ب", "بَاء", "Bāʾ", "batta", "بَطَّة", "duck"], ["ta", "ت", "تَاء", "Tāʾ", "tuffaha", "تُفَّاحَة", "apple"], ["tha", "ث", "ثَاء", "Thāʾ", "thalab", "ثَعْلَب", "fox"], ["jim", "ج", "جِيم", "Jīm", "jamal", "جَمَل", "camel"], ["ha", "ح", "حَاء", "Ḥāʾ", "hisan", "حِصَان", "horse"], ["kha", "خ", "خَاء", "Khāʾ", "kharuf", "خَرُوف", "sheep"], ["dal", "د", "دَال", "Dāl", "dubb", "دُبّ", "bear"], ["dhal", "ذ", "ذَال", "Dhāl", "dhura", "ذُرَة", "corn"], ["ra", "ر", "رَاء", "Rāʾ", "rumman", "رُمَّان", "pomegranate"], ["zay", "ز", "زَاي", "Zāy", "zarafa", "زَرَافَة", "giraffe"], ["sin", "س", "سِين", "Sīn", "samaka", "سَمَكَة", "fish"], ["shin", "ش", "شِين", "Shīn", "shams", "شَمْس", "sun"], ["sad", "ص", "صَاد", "Ṣād", "sunduq", "صُنْدُوق", "box"], ["dad", "ض", "ضَاد", "Ḍād", "difda", "ضِفْدَع", "frog"], ["taa", "ط", "طَاء", "Ṭāʾ", "taira", "طَائِرَة", "plane"], ["zaa", "ظ", "ظَاء", "Ẓāʾ", "zarf", "ظَرْف", "envelope"], ["ayn", "ع", "عَيْن", "ʿAyn", "inab", "عِنَب", "grapes"], ["ghayn", "غ", "غَيْن", "Ghayn", "ghazal", "غَزَال", "gazelle"], ["fa", "ف", "فَاء", "Fāʾ", "fil", "فِيل", "elephant"], ["qaf", "ق", "قَاف", "Qāf", "qamar", "قَمَر", "moon"], ["kaf", "ك", "كَاف", "Kāf", "kitab", "كِتَاب", "book"], ["lam", "ل", "لَام", "Lām", "laymun", "لَيْمُون", "lemon"], ["mim", "م", "مِيم", "Mīm", "mawz", "مَوْز", "bananas"], ["nun", "ن", "نُون", "Nūn", "nahla", "نَحْلَة", "bee"], ["hha", "ه", "هَاء", "Hāʾ", "hadiyya", "هَدِيَّة", "gift"], ["waw", "و", "وَاو", "Wāw", "warda", "وَرْدَة", "rose"], ["ya", "ي", "يَاء", "Yāʾ", "yad", "يَد", "hand"]];
