/* Adhkar section data. Texts checked on al-Maktaba al-Shamela (links in src). Audio: tools/voice.py ar adhkar (gTTS). */
(function(){
const A = k => '../assets/voice/ar/adhkar/' + k + '.mp3';
const SH = (b, p) => 'https://shamela.ws/book/' + b + '/' + p;
const soon = (key, emoji, ar, en) => ({key, level:2, soon:true, emoji, title:{ar, en}, sub:{ar:'قريبًا إن شاء الله', en:'Coming soon'},
  img:'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#FDF1DC"/><text x="200" y="185" font-size="120" text-anchor="middle">${emoji}</text></svg>`)});
window.SEC = {
  key:'adhkar',
  title:{ar:'الأذكار', en:'Daily Adhkar'},
  sub:{ar:'أذكار اليوم والليلة: يسمعها الطفل، ويحفظها خطوة خطوة، ويعرف متى يقولها.', en:'Daily remembrances for kids: listen, memorise step by step, and learn when to say them.'},
  levels:[{id:1, t:{ar:'المستوى الأول · من ٥ إلى ٧ سنوات', en:'Level 1 · ages 5–7'}}, {id:2, t:{ar:'المستوى الثاني · من ٧ إلى ١٠ سنوات', en:'Level 2 · ages 7–10'}}],
  items:[
  {key:'sneeze', level:1, emoji:'🤧', img:'img/sneeze.jpg',
   title:{ar:'عطسة… وثلاث كلمات', en:'A sneeze… and three phrases'}, sub:{ar:'ماذا يقول من عطس، وماذا يقول من سمعه', en:'What the sneezer says, and what we answer'},
   story:{ar:'عطس عمر: «هاتشو!». قال: الحمد لله. فقالت أخته مريم: يرحمك الله. فردّ عمر: يهديكم الله ويصلح بالكم. ثلاث كلمات جميلة!', en:'Omar sneezed: “Achoo!” He said: Alhamdulillah. His sister Maryam said: Yarhamukallah. Omar answered: Yahdikumullah wa yuslihu balakum. Three beautiful phrases!'},
   lines:[{who:{ar:'من عطس يقول', en:'The one who sneezes says'}, t:'الْحَمْدُ لِلَّهِ', en:{ar:'الشكر كله لله.', en:'All praise is for Allah.'}, audio:A('sneeze1')},
          {who:{ar:'من سمعه يقول', en:'The one who hears says'}, t:'يَرْحَمُكَ اللَّهُ', en:{ar:'أدعو الله أن يرحمك.', en:'May Allah have mercy on you.'}, audio:A('sneeze2')},
          {who:{ar:'ثم يردّ من عطس', en:'Then the sneezer answers'}, t:'يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ', en:{ar:'أدعو الله أن يهديكم ويُصلح أحوالكم.', en:'May Allah guide you and set your affairs right.'}, audio:A('sneeze3')}],
   when:[{e:'🤧', t:{ar:'عطستَ الآن. ماذا تقول؟', en:'You just sneezed. What do you say?'}, o:['يَرْحَمُكَ اللَّهُ','الْحَمْدُ لِلَّهِ','بِسْمِ اللَّهِ'], a:1},
         {e:'👂', t:{ar:'عطس أبوك وقال: الحمد لله. ماذا تقول له؟', en:'Your dad sneezed and said Alhamdulillah. What do you say?'}, o:['يَرْحَمُكَ اللَّهُ','غُفْرَانَكَ','الْحَمْدُ لِلَّهِ'], a:0},
         {e:'😊', t:{ar:'قال لك صديقك: يرحمك الله. بماذا تردّ؟', en:'Your friend said Yarhamukallah to you. How do you answer?'}, o:['بِسْمِ اللَّهِ','يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ','يَرْحَمُكَ اللَّهُ'], a:1}],
   src:[{ar:'صحيح البخاري، كتاب الأدب (ط. السلطانية ٨/ ٤٩)', en:'Sahih al-Bukhari, Book of Manners (Sultaniyya ed. 8/49)', url:SH(1681, 9316)}]},

  {key:'food', level:1, emoji:'🍽️', img:'img/food.jpg',
   title:{ar:'بسم الله… والحمد لله', en:'Bismillah… and Alhamdulillah'}, sub:{ar:'ذكر الطعام: قبله، وإذا نسينا، وبعده', en:'Eating: before, if we forget, and after'},
   story:{ar:'جلس عمر ومريم إلى المائدة. قبل أول لقمة قالا: بسم الله، وأكلا باليد اليمنى. وبعد الأكل شكرا الله الذي رزقهما الطعام.', en:'Omar and Maryam sat at the table. Before the first bite they said Bismillah and ate with their right hand. After eating they thanked Allah who gave them the food.'},
   lines:[{who:{ar:'قبل الأكل', en:'Before eating'}, t:'بِسْمِ اللَّهِ', en:{ar:'أبدأ باسم الله.', en:'In the name of Allah.'}, audio:A('food1')},
          {who:{ar:'إذا نسيت في أوله', en:'If you forgot at the start'}, t:'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ', en:{ar:'باسم الله في أوله وفي آخره.', en:'In the name of Allah, at its beginning and its end.'}, audio:A('food2')},
          {who:{ar:'بعد الأكل', en:'After eating'}, t:'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ', en:{ar:'الشكر لله الذي أعطاني هذا الطعام، وأنا لا أقدر عليه إلا به.', en:'Praise be to Allah who fed me this and provided it for me, without any power or strength from me.'}, audio:A('food3')}],
   when:[{e:'🍞', t:{ar:'ستأكل أول لقمة. ماذا تقول؟', en:'You are about to take the first bite. What do you say?'}, o:['الْحَمْدُ لِلَّهِ','بِسْمِ اللَّهِ','غُفْرَانَكَ'], a:1},
         {e:'😮', t:{ar:'أكلتَ قليلًا ثم تذكّرت أنك لم تسمِّ الله!', en:'You ate a little, then remembered you did not say Bismillah!'}, o:['بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ','يَرْحَمُكَ اللَّهُ','بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا'], a:0},
         {e:'😋', t:{ar:'شبعتَ وانتهيت من الطعام.', en:'You are full and finished eating.'}, o:['بِسْمِ اللَّهِ','الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا','يَرْحَمُكَ اللَّهُ'], a:1}],
   src:[{ar:'«يا غلام، سمِّ الله، وكل بيمينك»: صحيح البخاري (٧/ ٦٨) وصحيح مسلم (٣/ ١٥٩٩)', en:'“Say Bismillah, eat with your right hand”: Bukhari (7/68) and Muslim (3/1599)', url:SH(1681, 8031)},
        {ar:'«بسم الله أوله وآخره»: سنن أبي داود (٣/ ٣٤٧)', en:'“Bismillah awwalahu wa akhirahu”: Sunan Abi Dawud (3/347)', url:SH(1726, 5216)},
        {ar:'دعاء بعد الطعام: سنن الترمذي (٥/ ٥٠٨)، وقال: «حديث حسن غريب»', en:'After eating: Sunan al-Tirmidhi (5/508); he said “hasan gharib”', url:SH(1435, 5705)}]},

  {key:'sleep', level:1, emoji:'🌙', img:'img/sleep.jpg',
   title:{ar:'أنام وأستيقظ مع الله', en:'I sleep and wake up with Allah'}, sub:{ar:'ذكر النوم وذكر الاستيقاظ', en:'Before sleeping and on waking up'},
   story:{ar:'في الليل نام عمر على جنبه الأيمن وقال: باسمك اللهم أموت وأحيا. وفي الصباح فتح عينيه وقال: الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور.', en:'At night Omar lay on his right side and said: Bismika Allahumma amutu wa ahya. In the morning he opened his eyes and said: Alhamdu lillahi alladhi ahyana…'},
   lines:[{who:{ar:'قبل النوم', en:'Before sleeping'}, t:'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', en:{ar:'باسمك يا ربّ أنام وأستيقظ.', en:'In Your name, O Allah, I die and I live.'}, audio:A('sleep1')},
          {who:{ar:'عند الاستيقاظ', en:'On waking up'}, t:'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ', en:{ar:'الشكر لله الذي أيقظنا بعد النوم، وإليه نرجع.', en:'Praise be to Allah who gave us life after He made us die, and to Him is the return.'}, audio:A('sleep2')}],
   when:[{e:'🛏️', t:{ar:'دخلت فراشك لتنام.', en:'You got into bed to sleep.'}, o:['بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا','بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ','غُفْرَانَكَ'], a:0},
         {e:'☀️', t:{ar:'فتحت عينيك في الصباح.', en:'You opened your eyes in the morning.'}, o:['يَرْحَمُكَ اللَّهُ','الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا','بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا'], a:1}],
   src:[{ar:'صحيح البخاري، كتاب الدعوات (ط. السلطانية ٨/ ٦٩ و٧١)', en:'Sahih al-Bukhari, Book of Supplications (8/69, 71)', url:SH(1681, 9484)}]},

  {key:'toilet', level:1, emoji:'🚪', img:'img/toilet.jpg',
   title:{ar:'قبل أن أدخل… وبعد أن أخرج', en:'Before I go in… after I come out'}, sub:{ar:'ذكر دخول الخلاء والخروج منه: نقوله خارج الباب', en:'Entering and leaving the toilet: said outside the door'},
   story:{ar:'وقف عمر أمام باب الحمّام، وقال قبل أن يدخل: اللهم إني أعوذ بك من الخبث والخبائث. ودخل برجله اليسرى. ولما خرج برجله اليمنى قال: غفرانك.', en:'Omar stood at the bathroom door and, before going in, said: Allahumma inni a‘udhu bika minal-khubuthi wal-khaba’ith. He went in with his left foot. When he came out with his right foot he said: Ghufranak.'},
   lines:[{who:{ar:'قبل الدخول (خارج الباب)', en:'Before going in (outside the door)'}, t:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ', en:{ar:'يا الله، احفظني من الشياطين.', en:'O Allah, I seek refuge in You from the evil ones.'}, audio:A('toilet1')},
          {who:{ar:'بعد الخروج', en:'After coming out'}, t:'غُفْرَانَكَ', en:{ar:'أطلب مغفرتك يا الله.', en:'I ask for Your forgiveness.'}, audio:A('toilet2')}],
   when:[{e:'🚪', t:{ar:'أنت أمام باب الحمّام، تريد أن تدخل.', en:'You are at the bathroom door and want to go in.'}, o:['غُفْرَانَكَ','اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ','الْحَمْدُ لِلَّهِ'], a:1},
         {e:'🧼', t:{ar:'خرجت من الحمّام.', en:'You came out of the bathroom.'}, o:['غُفْرَانَكَ','بِسْمِ اللَّهِ','يَرْحَمُكَ اللَّهُ'], a:0}],
   src:[{ar:'ذكر الدخول: صحيح البخاري (١/ ٤٠) وصحيح مسلم (١/ ٢٨٣)', en:'Entering: Bukhari (1/40) and Muslim (1/283)', url:SH(1681, 256)},
        {ar:'«غفرانك»: سنن الترمذي (١/ ١٢)، وقال: «حديث حسن غريب»', en:'“Ghufranak”: Sunan al-Tirmidhi (1/12); he said “hasan gharib”', url:SH(1435, 13)}]},

  {key:'out', level:1, emoji:'🎒', img:'img/out.jpg',
   title:{ar:'أخرج من بيتي متوكّلًا على الله', en:'I leave home trusting Allah'}, sub:{ar:'ذكر الخروج من البيت', en:'Leaving the house'},
   story:{ar:'حمل عمر حقيبته وخرج إلى المدرسة مع مريم. عند الباب قال: بسم الله، توكلت على الله، لا حول ولا قوة إلا بالله.', en:'Omar took his bag and left for school with Maryam. At the door he said: Bismillah, tawakkaltu ‘alallah, la hawla wa la quwwata illa billah.'},
   lines:[{who:{ar:'عند الخروج من البيت', en:'When leaving home'}, t:'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', en:{ar:'أخرج باسم الله، وأعتمد عليه، ولا أقدر على شيء إلا به.', en:'In the name of Allah, I trust in Allah; there is no power and no strength except with Allah.'}, audio:A('out1')}],
   when:[{e:'🎒', t:{ar:'ستخرج من البيت إلى المدرسة.', en:'You are leaving home for school.'}, o:['غُفْرَانَكَ','بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ','بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا'], a:1},
         {e:'🚗', t:{ar:'خرجت مع أهلك إلى السوق.', en:'You are going out with your family to the market.'}, o:['بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ','يَرْحَمُكَ اللَّهُ','الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا'], a:0}],
   src:[{ar:'سنن أبي داود (٤/ ٣٢٥)، وسنن الترمذي (٥/ ٤٩٠) وقال: «حديث حسن غريب»', en:'Sunan Abi Dawud (4/325) and Sunan al-Tirmidhi (5/490): “hasan gharib”', url:SH(1435, 5650)}]},

  {key:'libas', level:1, emoji:'👕', img:'img/libas.jpg',
   title:{ar:'ألبس ثوبي وأحمد الله', en:'I wear my clothes and thank Allah'}, sub:{ar:'ذكر لبس الثوب: نشكر الله الذي كسانا', en:'Getting dressed: thanking Allah who clothed us'},
   story:{ar:'لبست مريم سترتها الجديدة، ونظرت في المرآة فرحة، وقالت: الحمد لله الذي كساني هذا الثوب ورزقنيه من غير حول مني ولا قوة.', en:'Maryam put on her new cardigan, looked happily in the mirror and said: Alhamdu lillahi alladhi kasani hadha…'},
   lines:[{who:{ar:'عند لبس الثوب', en:'When getting dressed'}, t:'الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ', en:{ar:'الشكر لله الذي ألبسني هذا الثوب وأعطانيه، وأنا لا أقدر عليه إلا به.', en:'Praise be to Allah who clothed me with this and provided it for me, without any power or strength from me.'}, audio:A('libas1')}],
   when:[{e:'👕', t:{ar:'لبست ثوبك الجديد للعيد.', en:'You put on your new Eid clothes.'}, o:['الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ','بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ','غُفْرَانَكَ'], a:0},
         {e:'🧥', t:{ar:'لبست معطفك قبل الخروج في البرد.', en:'You put on your coat before going out in the cold.'}, o:['يَرْحَمُكَ اللَّهُ','الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ','بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا'], a:1}],
   src:[{ar:'سنن أبي داود، كتاب اللباس (٤/ ٤٢)', en:'Sunan Abi Dawud, Book of Clothing (4/42)', url:SH(1726, 5557)}]},

  soon('wudu', '💧', 'بعد الوضوء', 'After wudu'), soon('masjid', '🕌', 'أدخل المسجد وأخرج منه', 'Entering and leaving the masjid'),
  soon('adhan', '📢', 'حين أسمع الأذان', 'When I hear the adhan'), soon('anger', '😤', 'إذا غضبت', 'When I am angry'),
  soon('morning', '🌅', 'أذكار الصباح والمساء', 'Morning and evening'), soon('bedtime', '🤲', 'قبل النوم: كفّان وثلاث سور', 'Before sleep: two palms, three surahs')
  ]
};
})();
