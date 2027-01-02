# Tests for noor/ (run from the repo root, all data here is invented)
    python3 -m http.server 8765 &
    python3 tools/noor-test/steps.py              # opens every step of every lesson: EMPTY and ERR must be empty; "tall" = scrolls a little
    python3 tools/noor-test/play.py harakat14 x   # a bot plays every game alone and with 3 players ("rule", and "blend" on a one-letter lesson, always show STUCK: nothing is left to press; scene games are left to scenes.py)
    python3 tools/noor-test/scenes.py harakat7,letters3   # plays every scene game to its end, alone and as a group, all levels
    python3 tools/noor-test/book.py [site url]     # the book with its lessons: card, word correction, pen, map, group, link; look at /tmp/nr/KK.png and TM.png
    python3 tools/noor-test/live.py               # the published site: runs book.py on it
    python3 tools/noor-test/explain.py x          # plays every activity made from the book's explanation pages (without x: also as a group)
    python3 tools/noor-test/homework.py           # a game as homework: score comes back, and the teacher's send window
- `older.py <lessons> [games]`: plays the games for older learners (`scenes4.js`) to the end.
- `group.py <lessons> [games]`: plays the group games (`scenes5.js`) with 2, 3 and 6 students; `-s WxH lang` saves pictures.
- `tajweed.py [rule]`: all 30 rules (about 10 minutes; pass rule names to test some), every step in the five looks, the stories, the big examples, version, language and game of `tajweed/`, a whole lesson and the mistakes notebook; `-s WxH lang version rule` saves pictures.

`islam.py [looks] [langs] [lessons] [WxH]`: the Islamic Studies book, every screen and every game played to its end (about 7 minutes for one look and one language). It must print `notes 0`.
- `garden.py <rule> <look> <lang> <WxH> [good|bad]`: tajweed's deep game «بستان التلاوة», played to its end with drags; `bad` also makes mistakes. Pictures of every stage in /tmp/nr/g; no line may say over, wide or undef.
- `lamps.py` the ayah board after the merge with the class activities: «فوانيس الآيات» to its end (five sizes and ages), the twelve short games, «المزيد», old links (about 12 minutes; run it in the background).
- `today.py` «مراجعة اليوم»: mistakes from every source, good and bad answers, five sizes/ages, an empty student, and a mistake that is learned for good (about 6 minutes).
- `node mine.js`: the cases that `tajweed/mine.js` finds in any ayat against those of tools/tajweed_data*.py. `garden.py 105:1-5 kid both 1440x810 good` plays «أحكام آياتي».
- `fly7.py [lessons] [WxH] [lang]`: «رحلة المنطاد» to its end, with drags, presses and mistakes.
- `case.py [lessons] [WxH] [lang] [look]`: «المحقق الصغير», the seven cases to their end.
