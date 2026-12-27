/* The tajweed course: one rule a lesson, seven ways to teach it. Order follows «Jannat Al Quran» (Dina Essam), pictures and quoted definitions from «التجويد المصوّر» (Dr Ayman Suwaid, by permission, always named with the plate number).
   Explanations are our own words. Ayat come only from quran.js. en = easy English. */
window.TJL = {izhar: {
  ar: 'الإظهار الحلقي', en: 'Izhar: read the noon clearly', letters: ['ء', 'ه', 'ع', 'ح', 'غ', 'خ'], rule: 'izhar',
  easy: [
    {t: ['النون الساكنة', 'The still noon'], big: {n: 'نْ'}, p: ['نون عليها سكون. نقرؤها بلا فتحة ولا كسرة ولا ضمة.', 'A noon with a sukoon on it. It has no a, i or u sound.'], ex: ['tb', 'ع', 1]},
    {t: ['التنوين', 'Tanween'], big: {n: 'ـً  ـٍ  ـٌ'}, p: ['نون ساكنة نسمعها في آخر الكلمة، ولا نكتبها نونًا.', 'A still noon that we hear at the end of a word. We do not write it as a noon.'], ex: ['tb', 'ع', 2]},
    {t: ['ستة حروف من الحلق', 'Six letters from the throat'], letters: 1, p: ['هذه الحروف الستة تخرج من الحلق.', 'These six letters come from the throat.']},
    {t: ['القاعدة', 'The rule'], rule: 1, p: ['نون ساكنة أو تنوين، وبعدها حرف من هذه الستة: نقرأ النون واضحة، بلا تطويل.', 'A still noon or tanween, then one of these six letters: read the noon clearly. Do not stretch it.'], ex: ['tb', 'خ', 1]}],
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
  teach: 'ابدأ بسؤال: «أين تشعر بحرف الحاء؟» ودع الطالب يضع يده على حلقه. ثم اختر طريقة واحدة تناسبه. الهدف في هذه الحصة قاعدة واحدة فقط، والحصة القادمة تطبيق عليها.'
}};
