# CLAUDE.md — دليل التشغيل

هذا الريبو هو مركز تطوير «ترتيل»: الموقع العام، ومنصة المعلم، والدروس، ومتابعة الطلاب. الشات المربوط بالريبو هو المسؤول عن كل ذلك.

## أول كل جلسة
1. اقرأ الدفتر الخاص من Supabase (مشروع `tarteel`): جدول `docs`، collection `claude`، id `brain` (حقل `md`).
   فيه حالة كل طالب، طريقة العمل، والمشاكل المفتوحة. **لا يُنسخ إلى الريبو** (الريبو عام).
2. لأي شغل على طالب: اقرأ `docs` collection `plans` id الطالب (`plan` + `log`)، وآخر تقرير في `reports`.
3. مواعيد الحصص مصدرها Google Calendar الخاص بمحمد (توقيت القاهرة)؛ روستر المولّد (`kv deskRoster`) يتظبط عليه.
4. بعد أي تغيير مهم: حدّث `claude/brain` (والخطة/السجل إن كان درسًا).

## الخصوصية
- ممنوع أسماء الطلاب أو بياناتهم أو لينكات بوابتهم في أي ملف بالريبو، وفي رسائل الكوميت.
- بيانات الطلاب مكانها Supabase فقط (RLS: المعلم وحده).

## بنية الريبو
- **غلاف كل درس/لعبة** في المكتبة: صورة 3D 800×450 في `assets/img/covers/` ومدخل في `window.COVERS` (`games.js`). الدرس العام من نوع tq-kit = نسخة في docs decks بـ id يبدأ `public-lesson-…` (بلا أسماء ولا لينكات واجب ولا ملاحظات)، و`file:'page.html?d=public-lesson-…'` في `LESSONS`؛ `series:[ar,en,رقم]` يجمع الحلقات.
- `index.html` الصفحة الرئيسية (مكتبة مجمّعة بالتخصص من `games.js`: `window.SUBJECTS`، `GAMES`، `LESSONS`، `DESC_EN`).
- `games/*.html` ألعاب، `lessons/*.html` دروس عامة، `teacher.html` «أدوات الحلقة».
- `tq-nav.js` الشريط العلوي + زر عائم في ملء الشاشة + اللغة (`localStorage tq-lang`، حدث `tq-lang`).
- `tq-i18n.js/.css` الترجمة: `TQI.dict`، القيم التي تبدأ بـ «§» تُبقي العربي وتضيف سطر ترجمة.
- `app/` منصة المعلم (Supabase): `index.html` المعلم، `hw.html` واجب الطالب، `student.html` البوابة الثابتة لكل طالب، `quran-data.js` السور والقرّاء، `config.js`.
- تقرير الحصة (المولّد): Artifact على claude.ai، ونسخة في Storage `private/generator.html`؛ `app/index.html` يحقن `genFixes()` لتصحيح المدة والتوقيع.

## طريقة بناء درس
- **التحضير بيتعمل من الاستخدام الأسبوعي** (محادثة Claude عادية/Cowork/مهمة مجدولة) كـ«بيانات» حسب `docs claude/lesson-protocol`: الدرس صف في `docs decks` ويتعرض على `lessons/deck.html?d=<id>`، والواجب صف في `docs hwpages` ويتعرض على `hw/play.html?h=<id>`. شات Claude Code ده لتطوير الموقع بس (رصيد محدود).
- كل الدروس والواجبات بتتعمل هنا وتتنشر على الموقع (مش Artifacts على claude.ai).
- اقرأ الخطة أولًا ← درس تفاعلي + واجب تفاعلي + ورقة عمل + وسام.
- **من 2026-11-12 كل درس جديد على `lessons/styles/tq-kit.html`** (صف decks `{style:'tq-kit', theme, lang, title, body}` ← `lessons/page.html?d=`؛ الثيمات kid-boy/kid-girl/teen/adult؛ المرجع بلوك BUILDERS في الملف والتفاصيل في `docs claude/lesson-protocol`). الستايلات القديمة للدروس القديمة بس.
- خطوات «اسمع ← ردّد ← اقرأ وحدك» رنّات جرس (`TQFX.cue('listen'|'repeat'|'alone')`)، مش صوت كلام (طلب محمد).
- **الدرس:** صفحة في `lessons/` (بدون أسماء طلاب) على **محرك الشرائح** `assets/deck/` (`window.DECK` = بيانات الشرائح؛ مثال كامل: `lessons/madd-asli-fari.html`) + `tq-fx.js` + GSAP + رسومات Fluent 3D (`assets/img/fluent/`)، والستايل حسب سن الطالب ومستواه (`th-night` للكبار؛ الكرتوني للصغار)، ويتسجل في `docs/lessons` (id `YYYY-MM-DD-<key>`، وفيه `url`) فيظهر في صفحة الطالب الثابتة (`app/student.html?k=`) وفي تنبيه الإرسال.
- **الواجب:** صفحة في `hw/` منسوخة من `hw/_template.html` وبتستخدم `app/hwkit.js`:
  `TQHW.result({score, max, done, details:[{q, a, ok}]})` بعد كل خطوة، و`TQHW.recordButton(el, label)` للتسجيل، و`TQHW.lang` / `TQHW.on('lang')` للغة، و`TQHW.name` لاسم الطالب. ممنوع `100vh`.
  بعدين يتعمل واجب في المنصة: «واجب جديد» ← «🧩 صفحة واجب تفاعلية» (لينك `hw/…html`) + أي أسئلة/تسميع/واجب قرآن، ويتحدد الطلاب.
  الطالب بيحل من لينكه، والدرجة والإجابات والتسجيلات بتوصل «📥 التسليمات»، ورد المعلم بيظهر للطالب في الواجب وفي صفحته.
- **الصوت والتفاعل (إلزامي في كل درس وواجب):** `tq-fx.js` — `TQFX.ok(el)` مع كل إجابة صح (رنّة + نجوم + «Great job!»)، `TQFX.bad(el)` مع الغلط (صوت «أوبس» + هزّة + «Oops! Try again»)، `TQFX.win()` في آخر لعبة/الدرس، `TQFX.ayah(سورة, آية)` زر 🔊 للحصري على كل آية، وزر 🔊 للتعليق الصوتي لكل محطة.
  الصوت المسجّل: رجل دافئ هادئ (Kokoro `bm_george`) — **ممنوع صوت المتصفح**. البنك المشترك في `assets/voice/george/`، وتعليق كل درس: `python3 tools/voice.py lesson <اسم> lines.json` ← `assets/voice/george/lessons/<اسم>/s1.mp3…`. الصوت إنجليزي فقط؛ العربي والقرآن من الحصري.
  رسومات: SVG متحركة داخل الصفحة (مثال: شجرة المد في `lessons/madd-asli-fari.html`). صور Canva بتتحمّل عادي (export ← curl؛ لو الـ sandbox منع الـ DNS شغّل الأمر برّه الـ sandbox) وبتتحط في `assets/img/lib/<موضوع>/` ويتسجل في `docs claude/image-library`.
- عناصر ثابتة: هوك، عبارات الحصة (Listen carefully ← Repeat after me ← Now read alone)، لعبة جديدة، زر لغة ع / ع+EN / EN لغير العرب.
- نص القرآن لا يُكتب من الذاكرة: يُراجع من الشاملة أو API المصحف. الصوت: الحصري المعلّم (EveryAyah).
- الفقه على المذهب الشافعي. القراءة بتسلسل Al-Menhaj L1 (ونور البيان لبعض الطلاب).
- بعد الدرس: حدّث «وقفنا عند» و«الدرس القادم» في الخطة وسطرًا في السجل، وأضف الدرس في `docs/lessons` (id `YYYY-MM-DD-<key>`) ليظهر تنبيه الإرسال في المنصة.

## الكود
- صفحات HTML مستقلة بلا build. اختبر بـ Playwright (Chromium مثبّت مسبقًا).
- العمل على فرع الجلسة ثم الدمج في `main` والنشر **على طول** بعد الاختبار — موافقة دائمة من محمد (2026-11-18): أي حاجة يطلبها تتنشر من غير ما يقول «انشر» (GitHub Pages ينشر من `main`).
