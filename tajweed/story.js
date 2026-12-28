/* The moving stories of the children's and young people's looks: every rule of the book is shown by letters that act it out, one tap at a time.
   TJSTORY[lesson] = {a: actors, b: beats}. Actor: name: ['b', letter, colour] a letter (colour '' red, u blue, g green, y yellow, v violet) or ['p', picture] a thing.
   Beat: [Arabic, English, {actor: {x, y in % of the scene (x from the left, y from the ground), s size, p pose hi|up|shy|long, t new letter, c new colour, f movement hum|bo|BO|wig|flick|drive, o: 0 hides}}, {w: [table key, example], k: counts, n: a sound note}].
   bg: [world for children, world for young people] when the story needs another place.
   An actor stays as it was until a beat changes it. Our own words; examples are keys of quran.js, never typed here. */
(function(){
const S = window.TJSTORY = {}, B = (t, c) => ['b', t, c || ''], P = (f, m) => ['p', f, m];
S.izhar = {a: {d: P('door1'), n: B('نْ'), l: B('ع', 'u')}, b: [
  ['هذه نون ساكنة. بيتها عند طرف اللسان.', 'This is a still noon. Its home is the tip of the tongue.', {n: {x: 62, y: 6}}],
  ['وجاءت العين. بيتها بعيد، في الحلق.', 'Here comes ع. Its home is far away, in the throat.', {d: {x: 18, y: 6, s: 1.5}, l: {x: 30, y: 6}}],
  ['البيتان بعيدان، فلا يختلط الصوتان.', 'The two homes are far apart, so the sounds do not mix.', {n: {x: 70}, l: {x: 26}}],
  ['كل حرف يقول صوته بوضوح. هذا هو الإظهار.', 'Each letter says its own sound clearly. This is izhar.', {n: {x: 58, p: 'up', f: 'bo'}, l: {x: 36, p: 'up', f: 'bo'}}, {w: ['ع', 0]}]]};
S.idgham = {bg: [1, 2], a: {b: P('boat', 1), n: B('نْ'), l: B('م', 'u')}, b: [
  ['النون الساكنة تقف على الشاطئ.', 'A still noon is waiting on the shore.', {n: {x: 66, y: 6}}],
  ['جاء قارب، وفيه الميم.', 'A boat comes, and meem is in it.', {b: {x: 32, y: 2, s: 1.7}, l: {x: 38, y: 18, s: .8}}],
  ['قفزت النون إلى القارب، ودخلت في الميم!', 'Noon jumps into the boat and goes inside meem!', {n: {x: 38, y: 24, s: .2, o: 0}, l: {p: 'up', f: 'BO'}}],
  ['صارا حرفًا واحدًا مشدّدًا. هذا هو الإدغام.', 'They became one doubled letter. This is idgham.', {l: {t: 'مّ', s: 1.1, f: 'hum'}}, {w: ['م', 1]}],
  ['مع ي ن م و يبقى صوت الأنف. ومع ل ر لا صوت من الأنف.', 'With ي ن م و the nose sound stays. With ل ر there is no nose sound.', {l: {t: 'لّ', c: 'g', f: ''}}, {w: ['ل', 1]}]]};
S.iqlab = {a: {n: B('نْ'), c: P('cape'), l: B('ب', 'u')}, b: [
  ['النون الساكنة تنظر أمامها. من القادم؟', 'A still noon looks ahead. Who is coming?', {n: {x: 62, y: 6}}],
  ['إنها الباء! النون لا ترتاح قبل الباء.', 'It is baa! Noon is not comfortable before baa.', {l: {x: 28, y: 6}, n: {p: 'shy', f: 'wig'}}],
  ['فلبست النون ثوبًا جديدًا…', 'So noon puts on a costume…', {c: {x: 62, y: 8, s: 1.35}}],
  ['وصارت ميمًا! هذا هو القلب.', 'And it turned into a meem! This is iqlab.', {c: {o: 0, s: 1.8}, n: {t: 'مْ', c: 'y', p: 'up', f: 'BO'}}],
  ['نقرأ ميمًا، ونطيل صوت الأنف حركتين، وبين الشفتين فرجة صغيرة.', 'Read m and hold the hum for two counts, with a small gap between the lips.', {n: {p: 'hi', f: 'hum'}}, {w: ['ب', 1], k: 2}]]};
S.ikhfa = {a: {n: B('نْ'), l: B('س', 'u'), b: P('bush')}, b: [
  ['النون الساكنة تلعب لعبة الاختباء.', 'A still noon is playing hide and seek.', {n: {x: 58, y: 6}, b: {x: 46, y: 2, s: 1.3}}],
  ['جاءت السين تبحث عنها.', 'Seen comes to look for it.', {l: {x: 22, y: 6}, n: {p: 'shy'}}],
  ['اختبأت النون! أين هي؟', 'Noon hides! Where is it?', {n: {x: 47, y: 8, s: .8}}],
  ['لا نرى النون، لكن نسمع صوتها من الأنف. هذا هو الإخفاء.', 'We cannot see noon, but we hear its hum in the nose. This is ikhfa.', {b: {f: 'hum'}, l: {p: 'up'}}, {w: ['س', 0], k: 2}]]};
S.four = {a: {n: B('نْ'), a: B('ع', 'u'), r: B('ل', 'g'), b: B('ب', 'y'), s: B('ش', 'v'), t: P('boat', 1), c: P('cape'), h: P('bush')}, b: [
  ['النون الساكنة تسأل سؤالًا واحدًا: من بعدي؟', 'A still noon asks one question: who is after me?', {n: {x: 66, y: 6, p: 'up'}}],
  ['حرف من الحلق؟ تظهر النون.', 'A throat letter? Noon is clear.', {a: {x: 34, y: 6}, n: {f: 'bo'}}, {w: ['ع', 1]}],
  ['حرف من «يرملون»؟ تركب النون معه.', 'A letter of “yarmaloon”? Noon gets in with it.', {a: {o: 0}, t: {x: 32, y: 2, s: 1.6}, r: {x: 38, y: 18, s: .8}, n: {x: 50, y: 18, s: .5}}, {w: ['ل', 1]}],
  ['الباء؟ تلبس النون ثوب الميم.', 'Baa? Noon wears the meem costume.', {t: {o: 0}, r: {o: 0}, n: {x: 60, y: 6, s: 1, t: 'مْ', c: 'y'}, c: {x: 74, y: 10, s: .9}, b: {x: 32, y: 6}}, {w: ['ب', 1]}],
  ['أيّ حرف آخر؟ تختبئ النون.', 'Any other letter? Noon hides.', {c: {o: 0}, b: {o: 0}, h: {x: 56, y: 2, s: 1.3, f: 'hum'}, n: {t: 'نْ', c: '', p: 'shy', x: 57, y: 8, s: .8}, s: {x: 28, y: 6}}, {w: ['ش', 1]}]]};
S.mikhfa = {a: {n: B('مْ', 'y'), l: B('ب', 'u'), c: P('cloud')}, b: [
  ['هذه ميم ساكنة. تخرج من الشفتين.', 'This is a still meem. It comes from the lips.', {n: {x: 60, y: 6}}],
  ['جاءت الباء، وهي من الشفتين أيضًا. إنهما جارتان.', 'Baa comes. It is from the lips too. They are neighbours.', {l: {x: 28, y: 6}}],
  ['سترت سحابةٌ الميمَ قليلًا.', 'A soft cloud covers meem a little.', {c: {x: 58, y: 6, s: 1.35}, n: {p: 'shy'}}],
  ['لا نضغط الشفتين، ونسمع صوت الأنف حركتين. هذا هو الإخفاء الشفوي.', 'Do not press the lips. Hold the hum for two counts. This is ikhfa shafawi.', {c: {f: 'hum'}}, {w: ['ب', 1], k: 2}]]};
S.midgham = {a: {n: B('مْ', 'y'), l: B('م', 'y')}, b: [
  ['ميم ساكنة في آخر الكلمة.', 'A still meem at the end of a word.', {n: {x: 66, y: 6}}],
  ['والكلمة التالية تبدأ بميم! إنهما أختان.', 'The next word begins with meem! They are sisters.', {l: {x: 26, y: 6, p: 'up'}, n: {p: 'up'}}],
  ['جرت الأولى إلى أختها، ودخلت فيها.', 'The first one runs to its sister and goes inside.', {n: {x: 42, y: 8, s: .3, o: 0}, l: {x: 42, f: 'BO'}}],
  ['ميم واحدة مشدّدة، وصوت الأنف حركتان. هذا هو الإدغام الشفوي.', 'One doubled meem, with a hum of two counts. This is idgham shafawi.', {l: {t: 'مّ', s: 1.2, f: 'hum'}}, {w: ['م', 1], k: 2}]]};
S.mizhar = {a: {n: B('مْ', 'y'), a: B('ت', 'u'), b: B('ك', 'g'), c: B('ل', 'v'), w: B('و', 'u'), f: B('ف', 'g')}, b: [
  ['الميم الساكنة واقفة. الباء لها حكم، والميم لها حكم.', 'A still meem is standing. Baa has its rule, and meem has its rule.', {n: {x: 64, y: 6}}],
  ['وبقية الحروف؟ ستة وعشرون حرفًا!', 'And the other letters? There are twenty-six!', {a: {x: 44, y: 6, s: .8}, b: {x: 27, y: 6, s: .8}, c: {x: 10, y: 6, s: .8}}],
  ['معها كلها نقول الميم واضحة وقصيرة. هذا هو الإظهار الشفوي.', 'With all of them, say a clear, short m. This is izhar shafawi.', {n: {p: 'up', f: 'bo'}}, {w: ['ت', 1]}],
  ['انتبه مع الواو والفاء! هما قريبتان من الميم، فلا تخفِ الميم.', 'Careful with waw and faa! They are near meem, so do not hide the meem.', {a: {o: 0}, b: {o: 0}, c: {o: 0}, w: {x: 40, y: 6}, f: {x: 16, y: 6}, n: {p: 'hi', f: 'wig'}}, {w: ['و', 1]}]]};
S.ghunna = {a: {n: B('نَ'), m: B('مَ', 'y'), b: P('bee', 1)}, b: [
  ['نون وميم. صوتهما من الأنف، وهو قصير.', 'Noon and meem. Their sound comes from the nose, and it is short.', {n: {x: 58, y: 6}, m: {x: 28, y: 6}}],
  ['وضعنا على كل واحدة شدّة.', 'Now we put a shadda on each one.', {n: {t: 'نَّ', f: 'BO'}, m: {t: 'مَّ', f: 'BO'}}],
  ['صارتا مثل النحلة: صوت طويل من الأنف!', 'They became like a bee: a long hum in the nose!', {b: {x: 43, y: 46, s: .9, f: 'fly'}, n: {f: 'hum'}, m: {f: 'hum'}}],
  ['نعدّ حركتين: واحد، اثنان. ثم نكمل الكلمة.', 'Count two: one, two. Then finish the word.', {b: {x: 72, y: 42}}, {w: ['م', 1], k: 2}]]};
S.lam = {a: {m: P('moon'), s: P('sun'), n: B('لْ', 'v'), l: B('ق', 'u'), h: B('ش', 'y')}, b: [
  ['هذه لام «الـ». أحيانًا نسمعها، وأحيانًا لا.', 'This is the laam of “al”. Sometimes we hear it, sometimes we do not.', {n: {x: 58, y: 6}}],
  ['في ضوء القمر ترى النجوم. وهنا اللام ظاهرة، فننطقها.', 'In moonlight you can see the stars. Here laam shows, so we say it.', {m: {x: 14, y: 46, s: 1.1}, l: {x: 32, y: 6}, n: {p: 'up', f: 'bo'}}, {w: ['ق', 0]}],
  ['طلعت الشمس، فاختفت النجوم.', 'The sun comes up, and the stars disappear.', {m: {o: 0}, l: {o: 0}, s: {x: 14, y: 44, s: 1.3, f: 'spin'}, h: {x: 32, y: 6}, n: {p: 'shy'}}],
  ['واختفت اللام أيضًا! لا ننطقها، ونشدّد الحرف بعدها.', 'Laam disappears too! We do not say it. We double the letter after it.', {n: {o: .15, s: .7}, h: {t: 'شّ', p: 'up', f: 'BO', x: 40}}, {w: ['ش', 0]}]]};
S.qalqala = {a: {t: P('tramp'), n: B('قْ', 'u'), a: B('دْ', 'g')}, b: [
  ['القاف الساكنة على الترامبولين. إذا سكنت انحبس صوتها.', 'A still qaaf on the trampoline. When it is still, its sound gets stuck.', {t: {x: 46, y: 2, s: 1.7}, n: {x: 46, y: 22}}],
  ['فنعطيها قفزة صغيرة، ليخرج الصوت. هذه هي القلقلة.', 'So we give it a small bounce to let the sound out. This is qalqalah.', {n: {p: 'up', f: 'bo'}}, {w: ['ق', 0]}],
  ['وإذا وقفنا على الحرف، فالقفزة أكبر!', 'When we stop on the letter, the bounce is bigger!', {n: {o: 0}, a: {x: 46, y: 22, p: 'up', f: 'BO'}}, {w: ['د', 1]}],
  ['خمسة حروف تقفز: ق ط ب ج د. اجمعها في «قطب جد».', 'Five letters bounce: ق ط ب ج د. Remember: “qutbu jad”.', {n: {o: 1, x: 24, y: 6, f: 'bo'}, a: {x: 68, y: 6, f: 'bo'}}]]};
S.tabii = {a: {n: B('قَ', 'y'), l: B('ا', 'u')}, b: [
  ['القاف عليها فتحة، وصوتها قصير.', 'Qaaf has a fathah. Its sound is short.', {n: {x: 66, y: 6}}],
  ['جاءت الألف. الألف تحب أن تتمدّد!', 'Here comes alif. Alif loves to stretch!', {l: {x: 40, y: 6}}],
  ['تمدّدت حركتين فقط: واحد، اثنان.', 'It stretches for two counts only: one, two.', {l: {p: 'long', x: 34, s: 1.1}}, {k: 2}],
  ['هذا هو المدّ الطبيعي. والواو والياء تتمدّدان مثل الألف.', 'This is the natural madd. Waw and yaa stretch in the same way.', {n: {p: 'up'}}, {w: ['tabii', 0]}]]};
S.muttasil = {a: {w: P('wagon', 1), e: P('engine', 1), l: B('ا', 'u'), h: B('ء', 'v')}, b: [
  ['جاء القطار. كل عربة كلمة.', 'Here is the train. Every wagon is one word.', {w: {x: 55, y: 2, s: 2}, e: {x: 14, y: 2, s: 1.6}}],
  ['ركبت الألف، وركبت معها الهمزة في العربة نفسها.', 'Alif gets in, and hamza sits in the same wagon.', {l: {x: 63, y: 28, s: .72}, h: {x: 45, y: 28, s: .72, p: 'up'}}],
  ['الهمزة صعبة، فتتمدّد الألف قبلها أكثر: أربع حركات أو خمسًا.', 'Hamza is hard to say, so alif stretches more before it: four or five counts.', {l: {p: 'long', x: 61, s: .8}, h: {x: 42, f: 'bo'}}, {k: 4}],
  ['المدّ والهمزة في كلمة واحدة. هذا هو المدّ المتّصل.', 'The madd and the hamza are in one word. This is muttasil.', {e: {f: 'drive'}}, {w: ['muttasil', 0]}]]};
S.munfasil = {a: {w: P('wagon', 1), v: P('wagon', 1), l: B('ا', 'u'), h: B('أَ', 'v')}, b: [
  ['في هذا القطار عربتان، أي كلمتان.', 'This train has two wagons: two words.', {w: {x: 58, y: 2, s: 1.6}, v: {x: 20, y: 2, s: 1.6}}],
  ['الألف آخر من ركب في العربة الأولى.', 'Alif is the last one in the first wagon.', {l: {x: 57, y: 23, s: .72}}],
  ['والهمزة أول من ركب في العربة الثانية.', 'Hamza is the first one in the second wagon.', {h: {x: 22, y: 23, s: .72, p: 'up'}}],
  ['رأت الألف الهمزة من بعيد، فتمدّدت أربع حركات أو خمسًا.', 'Alif sees hamza from its own wagon, so it stretches for four or five counts.', {l: {p: 'long', x: 52, s: .8}, h: {f: 'bo'}}, {w: ['munfasil', 0], k: 4}],
  ['وإذا وقفنا على الكلمة الأولى، ذهبت الهمزة، وعاد المدّ حركتين.', 'If we stop on the first word, the hamza is gone, and the madd goes back to two counts.', {v: {x: -30}, h: {x: -30, o: 0}, l: {p: 'hi', x: 57, s: .72}}, {k: 2}]]};
S.lazim = {a: {l: B('ا', 'u'), s: P('safe', 1), h: B('خّ', '')}, b: [
  ['الألف تتمدّد في هدوء.', 'Alif is stretching quietly.', {l: {x: 60, y: 6}}],
  ['وأمامها حرف مشدّد، مثل خزنة ثقيلة لا تتحرّك.', 'In front of it is a doubled letter, like a heavy safe that does not move.', {s: {x: 22, y: 4, s: 1.3}, h: {x: 22, y: 12, s: .6}}],
  ['السكون فيه لازم: لا يذهب إذا وصلت، ولا إذا وقفت.', 'Its sukoon is fixed: it stays when you join and when you stop.', {h: {f: 'wig'}}],
  ['فتتمدّد الألف أطول مدّ: ستّ حركات دائمًا. هذا هو المدّ اللازم.', 'So alif makes the longest stretch: always six counts. This is lazim.', {l: {p: 'long', x: 54, s: 1.3}}, {w: ['lazim', 0], k: 6}]]};
S.aarid = {a: {l: B('ي', 'u'), n: B('نَ', ''), s: P('sign')}, b: [
  ['الياء حرف مدّ، وبعدها نون عليها حركة.', 'Yaa is a madd letter. After it is a noon with a vowel.', {l: {x: 62, y: 6}, n: {x: 36, y: 6}}],
  ['إذا أكملنا القراءة، نمدّ حركتين.', 'If we keep reading, we stretch for two counts.', {l: {p: 'long', x: 62, s: .9}}, {k: 2}],
  ['وصلنا إلى آخر الآية. قف!', 'We reach the end of the ayah. Stop!', {s: {x: 12, y: 4, s: 1.2}, n: {p: 'shy'}}],
  ['صارت النون ساكنة لأننا وقفنا. فنمدّ حركتين، أو أربعًا، أو ستًّا.', 'Noon became still because we stopped. So we stretch for 2, 4 or 6 counts.', {n: {t: 'نْ', p: 'hi', x: 32}, l: {s: 1.15, x: 60}}, {w: ['aarid', 1], k: 4}],
  ['اختر مقدارًا واحدًا، وابقَ عليه في قراءتك كلها.', 'Choose one length and keep it for all your reading.', {n: {p: 'up'}, l: {f: 'bo'}}]]};
S.silah = {a: {h: B('هُ', 'v'), a: B('نَّ', ''), b: B('عَ', 'u'), w: B('و', 'y'), z: B('أَ', 'g')}, b: [
  ['هذه هاء الضمير، ومعناها «هو». مثل: لَهُ، بِهِ.', 'This is the haa that means “him”, as in lahu and bihi.', {h: {x: 48, y: 6}}],
  ['قبلها حرف عليه حركة، وبعدها حرف عليه حركة.', 'The letter before it has a vowel, and so does the letter after it.', {a: {x: 68, y: 6, s: .85}, b: {x: 14, y: 6, s: .85}}],
  ['فولد معها حرف مدّ صغير: واو أو ياء صغيرة. نمدّ حركتين.', 'So a tiny madd letter joins it: a small waw or yaa. Stretch for two counts.', {w: {x: 32, y: 6, s: .55, p: 'up', f: 'bo'}}, {w: ['hs', 0], k: 2}],
  ['وإذا كان بعدها همزة، كبر المدّ: أربع حركات أو خمس.', 'If a hamza comes next, the madd grows: four or five counts.', {b: {o: 0}, z: {x: 12, y: 6, s: .85}, w: {p: 'long', x: 31, s: .7, f: ''}}, {w: ['hk', 0], k: 4}]]};
S.madds = {a: {a: B('ا', 'g'), b: B('ا', 'u'), c: B('ا', 'v'), d: B('ا', '')}, b: [
  ['المدّ الطبيعي: لا همزة بعده ولا سكون. حركتان.', 'Natural madd: no hamza and no sukoon after it. Two counts.', {a: {x: 62, y: 4, s: .8}}, {w: ['tabii', 0], k: 2}],
  ['جاءت همزة؟ أربع حركات أو خمس: المتّصل في كلمة، والمنفصل في كلمتين.', 'A hamza comes? Four or five counts: muttasil in one word, munfasil in two.', {b: {x: 38, y: 4, s: .9, p: 'long'}}, {w: ['muttasil', 0], k: 4}],
  ['وقفنا، فسكن الحرف الأخير؟ العارض: حركتان أو أربع أو ستّ.', 'We stopped, and the last letter became still? Aarid: 2, 4 or 6 counts.', {c: {x: 60, y: 34, s: 1, p: 'long'}}, {w: ['aarid', 1], k: 4}],
  ['شدّة أو سكون ثابت؟ اللازم، أطول المدود: ستّ حركات.', 'A shadda or a fixed sukoon? Lazim, the longest: six counts.', {d: {x: 24, y: 36, s: 1.25, p: 'long'}}, {w: ['lazim', 0], k: 6}]]};
S.heavy = {a: {e: P('elephant'), f: P('feather'), n: B('ص', ''), l: B('س', 'u')}, b: [
  ['بعض الحروف كبيرة الصوت، مثل الفيل.', 'Some letters have a big sound, like an elephant.', {e: {x: 58, y: 4, s: 1.5}}],
  ['الصاد منها: يرتفع آخر اللسان، فيمتلئ الفم. هذا هو التفخيم.', 'Saad is one: the back of the tongue rises and the sound fills the mouth. This is tafkheem.', {n: {x: 36, y: 6, s: 1.2, f: 'BO'}}, {w: ['ص', 0]}],
  ['وبعضها خفيف، مثل الريشة.', 'Other letters are light, like a feather.', {e: {o: 0}, n: {x: 66, s: 1.1, f: ''}, f: {x: 16, y: 40, s: .9, f: 'float'}, l: {x: 32, y: 6, s: .85}}],
  ['سبعة حروف مفخّمة دائمًا: خ ص ض غ ط ق ظ. اجمعها في «خص ضغط قظ».', 'Seven letters are always heavy: خ ص ض غ ط ق ظ. Remember: “khussa daghtin qiz”.', {n: {p: 'up', f: 'bo'}}, {w: ['ق', 0]}]]};
S.lamallah = {a: {n: B('ل', 'v'), a: B('ـَ ـُ', ''), k: B('ـِ', 'u'), e: P('elephant'), f: P('feather')}, b: [
  ['اللام في اسم الله تسأل: ما الحركة قبلي؟', 'The laam in the name of Allah asks: which vowel is before me?', {n: {x: 42, y: 6}}],
  ['قبلها فتحة أو ضمة؟ لام مفخّمة، يمتلئ بها الفم.', 'A fathah or a dammah before it? A heavy laam that fills the mouth.', {a: {x: 66, y: 6, s: .85}, n: {s: 1.35, f: 'BO'}, e: {x: 15, y: 4, s: 1.1}}, {w: ['aheavy', 0]}],
  ['قبلها كسرة؟ لام مرقّقة خفيفة.', 'A kasrah before it? A light laam.', {a: {o: 0}, e: {o: 0}, k: {x: 66, y: 6, s: .85}, n: {s: .9, f: ''}, f: {x: 16, y: 34, s: .8, f: 'float'}}, {w: ['alight', 0]}]]};
S.raa = {a: {n: B('رَ', ''), u: B('رُ', 'v'), i: B('رِ', 'u'), s: B('رْ', 'y'), e: P('elephant'), f: P('feather'), l: P('lens', 1)}, b: [
  ['الراء حرف عجيب: مرة ثقيلة، ومرة خفيفة.', 'Raa is a special letter: sometimes heavy, sometimes light.', {n: {x: 60, y: 6}, i: {x: 30, y: 6}}],
  ['عليها فتحة أو ضمة؟ ثقيلة، مثل الفيل.', 'A fathah or a dammah on it? Heavy, like an elephant.', {i: {o: 0}, u: {x: 40, y: 6, f: 'BO'}, n: {f: 'BO'}, e: {x: 14, y: 4, s: 1.1}}, {w: ['rheavy', 0]}],
  ['عليها كسرة؟ خفيفة، مثل الريشة.', 'A kasrah on it? Light, like a feather.', {n: {o: 0}, u: {o: 0}, e: {o: 0}, i: {o: 1, x: 50}, f: {x: 20, y: 34, s: .9, f: 'float'}}, {w: ['rlight', 0]}],
  ['ساكنة؟ انظر إلى الحركة قبلها: كسرة خفيفة، وفتحة أو ضمة ثقيلة.', 'Still? Look at the vowel before it: kasrah is light; fathah or dammah is heavy.', {i: {o: 0}, f: {o: 0}, s: {x: 42, y: 6}, l: {x: 66, y: 16, s: .9, f: 'wig'}}, {w: ['rheavy', 2]}],
  ['وانتبه! إذا جاء بعدها حرف مفخّم في الكلمة نفسها، فخّمها.', 'Careful! If a heavy letter comes after it in the same word, make it heavy.', {s: {p: 'up', f: 'BO'}}, {w: ['rheavy', 7]}]]};
S.makharij = {a: {a: P('door0'), b: P('door0'), c: P('door0'), d: P('door0'), j: B('ا', 'u'), h: B('ح', 'g'), l: B('ل', 'v'), m: B('ب', 'y'), n: B('ن', '')}, b: [
  ['لكل حرف بيت يخرج منه. اسم البيت: المخرج.', 'Every letter has a home it comes out of. The home is called a makhraj.', {a: {x: 66, y: 4, s: 1}, b: {x: 48, y: 4, s: 1}, c: {x: 29, y: 4, s: 1}, d: {x: 10, y: 4, s: 1}}],
  ['البيت الأول: الجوف، وهو فراغ الفم والحلق. منه حروف المدّ.', 'Home one: the jawf, the empty space of the mouth and throat. The madd letters live here.', {a: {t: 'door1'}, j: {x: 66, y: 5, s: .62, p: 'up'}}],
  ['البيت الثاني: الحلق. منه ستة حروف، مثل الحاء.', 'Home two: the throat. Six letters live here, like ح.', {b: {t: 'door1'}, h: {x: 48, y: 5, s: .62, p: 'up'}}],
  ['البيت الثالث: اللسان. منه ثمانية عشر حرفًا، مثل اللام.', 'Home three: the tongue. Eighteen letters live here, like ل.', {c: {t: 'door1'}, l: {x: 29, y: 5, s: .62, p: 'up'}}],
  ['البيت الرابع: الشفتان. منهما أربعة حروف، مثل الباء.', 'Home four: the lips. Four letters live here, like ب.', {d: {t: 'door1'}, m: {x: 10, y: 5, s: .62, p: 'up'}}],
  ['والخامس: الأنف. منه صوت الغنّة، لا حرف كامل.', 'And the fifth: the nose. The hum comes from it, not a whole letter.', {n: {x: 39, y: 46, s: .8, f: 'hum'}}]]};
S.lisan = {a: {k: B('ق', ''), j: B('ج', 'g'), d: B('ض', 'v'), n: B('ن', 'u')}, b: [
  ['اللسان بيت كبير، وفيه أربع غرف.', 'The tongue is a big home with four rooms.', {k: {x: 66, y: 6, s: .85}, j: {x: 48, y: 6, s: .85}, d: {x: 29, y: 6, s: .85}, n: {x: 10, y: 6, s: .85}}],
  ['آخر اللسان: ق ك.', 'The back of the tongue: ق ك.', {k: {p: 'up', f: 'BO'}}],
  ['وسط اللسان: ج ش ي.', 'The middle: ج ش ي.', {j: {p: 'up', f: 'BO'}, k: {f: ''}}],
  ['حافة اللسان، أي جانبه: ض ل.', 'The side: ض ل.', {d: {p: 'up', f: 'BO'}, j: {f: ''}}],
  ['وطرف اللسان: فيه بقية الحروف، وهي أحد عشر حرفًا.', 'The tip: all the others live here, eleven letters.', {n: {p: 'up', f: 'BO'}, d: {f: ''}}]]};
S.hams = {a: {c: P('candle'), s: B('ف', 'u'), z: B('ب', '')}, b: [
  ['أمامنا شمعة. من يحرّك لهبها؟', 'Here is a candle. Who can move its flame?', {c: {x: 28, y: 6, s: 1.2}}],
  ['الفاء يخرج معها هواء كثير، فيهتزّ اللهب! هذا هو الهمس.', 'A lot of air comes out with faa, so the flame shakes! This is hams.', {s: {x: 60, y: 6, p: 'up'}, c: {f: 'flick'}}],
  ['والباء يقف معها الهواء، فلا يتحرّك اللهب. هذا هو الجهر.', 'With baa the air is held, so the flame stays still. This is jahr.', {s: {o: 0}, z: {x: 60, y: 6}, c: {f: ''}}],
  ['حروف الهمس عشرة، والباقي حروف جهر.', 'Ten letters are hams. All the others are jahr.', {s: {o: 1, x: 68, s: .8}, z: {x: 50, s: .8}, c: {x: 22}}]]};
S.shidda = {a: {d: P('door0'), a: B('بْ', ''), b: B('سْ', 'u'), c: B('لْ', 'y')}, b: [
  ['الصوت يريد أن يمرّ من الباب.', 'The sound wants to pass through the door.', {d: {x: 26, y: 4, s: 1.7}}],
  ['مع الباء يُغلق الباب، ويقف الصوت تمامًا. هذه هي الشدّة.', 'With baa the door shuts, and the sound stops completely. This is shiddah.', {a: {x: 60, y: 6, f: 'wig'}}],
  ['مع السين يُفتح الباب، ويجري الصوت. هذه هي الرخاوة.', 'With seen the door opens, and the sound flows. This is rakhawah.', {a: {o: 0}, d: {t: 'door1'}, b: {x: 56, y: 6, p: 'long', s: .95}}],
  ['ومع اللام يمرّ بعض الصوت. هذه هي البينية، أي بين الاثنتين.', 'With laam only some sound passes. This is bayniyyah, in between.', {b: {o: 0}, c: {x: 58, y: 6, p: 'hi', f: 'bo'}}]]};
S.sifat = {a: {b: P('bird', 1), s: B('س', 'u'), t: P('tramp'), q: B('قْ', ''), c: P('cloud'), h: B('ش', 'g'), d: B('ض', 'v'), r: B('ر', 'y'), m: P('drum', 1), e: P('bee', 1), n: B('ن', '')}, b: [
  ['س ص ز: صوتها مثل صفير الطائر. هذا هو الصفير.', 'س ص ز: they sound like a bird’s whistle. This is safeer.', {s: {x: 58, y: 6, p: 'up'}, b: {x: 26, y: 30, s: .9, f: 'float'}}],
  ['ق ط ب ج د: تقفز إذا سكنت. هذه هي القلقلة.', 'ق ط ب ج د: they bounce when they are still. This is qalqalah.', {s: {o: 0}, b: {o: 0}, t: {x: 42, y: 2, s: 1.5}, q: {x: 42, y: 20, p: 'up', f: 'BO'}}],
  ['الشين: ينتشر صوتها في الفم مثل السحابة. هذا هو التفشّي.', 'ش: its sound spreads in the mouth like a cloud. This is tafashshi.', {t: {o: 0}, q: {o: 0}, c: {x: 30, y: 24, s: 1.8, f: 'float'}, h: {x: 60, y: 6}}],
  ['الضاد: يمتدّ مخرجها على حافة اللسان. هذه هي الاستطالة.', 'ض: its place stretches along the side of the tongue. This is istitaalah.', {c: {o: 0}, h: {o: 0}, d: {x: 44, y: 6, p: 'long', s: 1.2}}],
  ['الراء: يستعدّ لها طرف اللسان ليدقّ مثل الطبل، فلا تكرّر الدقّ. هذا هو التكرير.', 'ر: the tip of the tongue can tap like a drum, so do not tap again and again. This is takreer.', {d: {o: 0}, r: {x: 60, y: 6, f: 'wig'}, m: {x: 28, y: 4, s: 1}}],
  ['والنون والميم: صوتهما في الأنف، مثل النحلة. هذه هي الغنّة.', 'ن and م: their sound is in the nose, like a bee. This is ghunnah.', {r: {o: 0}, m: {o: 0}, n: {x: 58, y: 6, f: 'hum'}, e: {x: 28, y: 34, s: 1, f: 'fly'}}]]};
S.rel = {a: {a: B('دْ', 'u'), b: B('د', 'u'), g: P('magnet'), c: B('تْ', 'g'), d: B('ط', 'v'), e: B('قْ', ''), f: B('ك', 'y')}, b: [
  ['حرفان متشابهان تمامًا: دال ودال. اسمهما المتماثلان.', 'Two letters exactly the same: daal and daal. They are called mithlayn, twins.', {a: {x: 66, y: 6}, b: {x: 28, y: 6}}],
  ['الأول ساكن، فيجذبه الثاني مثل المغناطيس، ويصيران واحدًا.', 'The first is still, so the second pulls it like a magnet, and they become one.', {g: {x: 46, y: 40, s: .8, f: 'wig'}, a: {x: 34, s: .3, o: 0}, b: {t: 'دّ', f: 'BO', x: 32}}, {w: ['mithl', 2]}],
  ['تاء وطاء: من بيت واحد، وصفاتهما مختلفة. اسمهما المتجانسان.', 'Taa and Taa: one home, different qualities. They are called mutajaanisayn.', {b: {o: 0}, g: {o: 0}, c: {x: 58, y: 6}, d: {x: 28, y: 6, p: 'up'}}, {w: ['jins', 1]}],
  ['قاف وكاف: بيتان قريبان. اسمهما المتقاربان.', 'Qaaf and kaaf: two homes that are close. They are called mutaqaaribayn.', {c: {o: 0}, d: {o: 0}, e: {x: 58, y: 6}, f: {x: 28, y: 6, p: 'up'}}, {w: ['qarb', 1]}]]};
S.stopend = {a: {t: P('engine', 1), s: P('sign'), n: B('نَ', ''), h: B('ة', 'g'), a: B('بًا', 'v')}, b: [
  ['القطار يمشي، والكلمات تتّصل.', 'The train is moving, and the words are joined.', {t: {x: 44, y: 2, s: 1.8, f: 'drive'}}],
  ['وصلنا إلى المحطة. نقف!', 'We reach the station. Stop!', {t: {x: 16, s: 1.4, f: ''}, s: {x: 38, y: 4, s: 1.1}, n: {x: 62, y: 6}}],
  ['نزلت الحركة عن الحرف الأخير، فصار ساكنًا.', 'The vowel gets off the last letter, so it becomes still.', {n: {t: 'نْ', p: 'up', f: 'BO'}}, {w: ['ss', 0]}],
  ['والتاء المربوطة تصير هاءً ساكنة.', 'Round taa turns into a still haa.', {n: {o: 0}, h: {x: 62, y: 6, t: 'هْ', f: 'BO'}}, {w: ['sh', 0]}],
  ['وتنوين الفتح يصير ألفًا، نمدّها حركتين.', 'The ending -an turns into a long a, for two counts.', {h: {o: 0}, a: {x: 60, y: 6, t: 'بَا', p: 'long', s: 1}}, {w: ['sa', 1], k: 2}]]};
S.signs = {a: {l: P('light'), a: B('مـ', ''), b: B('قلى', 'y'), c: B('ج', 'u'), d: B('صلى', 'g')}, b: [
  ['في المصحف علامات صغيرة، مثل إشارات الطريق.', 'The mushaf has small signs, like road signs.', {l: {x: 16, y: 4, s: 1.6}}],
  ['ميم صغيرة: يلزم الوقف هنا.', 'A small meem: you must stop here.', {a: {x: 60, y: 6, f: 'BO'}}, {w: ['wm', 0]}],
  ['«قلى»: يجوز الاثنان، والوقف أولى.', '“qalaa”: both are allowed, but stopping is better.', {a: {o: 0}, b: {x: 60, y: 6, f: 'BO'}}, {w: ['wq', 0]}],
  ['جيم صغيرة: قف أو أكمل، كما تشاء.', 'A small jeem: stop or go on, as you like.', {b: {o: 0}, c: {x: 60, y: 6, f: 'BO'}}, {w: ['wj', 0]}],
  ['«صلى»: يجوز الاثنان، والوصل أولى.', '“salaa”: both are allowed, but going on is better.', {c: {o: 0}, d: {x: 60, y: 6, f: 'BO'}}, {w: ['ws', 0]}]]};
S.wasl = {a: {b: P('bridge'), n: B('ٱ', 'v'), l: B('ل', 'u')}, b: [
  ['همزة الوصل جسر، نبدأ به الكلمة التي أولها ساكن.', 'The joining hamza is a bridge. It helps us start a word whose first letter is still.', {b: {x: 44, y: 0, s: 2}, n: {x: 60, y: 22, s: .85}}],
  ['إذا جاءت كلمة قبلها، لا نحتاج إلى الجسر، فتنام الهمزة ولا ننطقها.', 'If a word comes before it, we do not need the bridge. The hamza sleeps and we do not say it.', {n: {p: 'shy', o: .35}}],
  ['وإذا بدأنا بها، استيقظت! في «الـ» نبدأ بالفتح.', 'If we start with it, it wakes up! In “al” we start with a.', {n: {o: 1, p: 'up', t: 'اَ', f: 'BO'}, l: {x: 34, y: 20, s: .8}}, {w: ['ba', 0]}],
  ['في الفعل، ننظر إلى الحرف الثالث: عليه ضمة أصلية؟ نبدأ بالضم.', 'In a verb, look at the third letter. It has an original dammah? Start with u.', {l: {o: 0}, n: {x: 48, t: 'اُ', f: 'bo'}}, {w: ['bu', 0]}],
  ['فتحة أو كسرة؟ نبدأ بالكسر.', 'A fathah or a kasrah? Start with i.', {n: {t: 'اِ', c: 'g', f: 'bo'}}, {w: ['bi', 0]}]]};
})();
