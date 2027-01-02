# builds islam/ayat.js: the ayat used in the Islamic Studies book. Text, Saheeh International and Tafsir al-Muyassar from quran.com, never typed.
# run: node -e "…" is not needed: the refs are read from islam/book*.js, deep*.js and case.js ('3:19' or '3:19@0-5' = words 0 to 5 are shown)
import json,re,glob,html,urllib.request
get=lambda u:json.load(urllib.request.urlopen(urllib.request.Request('https://api.quran.com/api/v4/'+u,headers={'User-Agent':'Mozilla/5.0'})))
S=set()
for f in glob.glob('islam/book*.js')+glob.glob('islam/deep*.js')+['islam/case.js']: S|=set(re.findall(r"'(\d{1,3}:\d{1,3})(?:@\d+-\d+)?'",open(f).read()))
O={}
cl=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub(r'<sup.*?</sup>|<[^>]+>','',s))).strip()
for k in sorted(S,key=lambda x:[int(y) for y in x.split(':')]):
    v=get(f'verses/by_key/{k}?fields=text_qpc_hafs&translations=20&tafsirs=16')['verse']
    w=[t for t in re.split(r'[\s\u00a0]+',v['text_qpc_hafs']) if t and not re.fullmatch('[٠-٩]+',t) and t!='۞']
    t=v.get('tafsirs') or get(f'tafsirs/16/by_ayah/{k}')['tafsir']; t=t[0]['text'] if isinstance(t,list) else t['text']
    O[k]={'w':w,'en':cl(v['translations'][0]['text']),'ar':cl(t)}
open('islam/ayat.js','w').write('/* made by tools/islam_data.py from quran.com */\nwindow.ISQ = '+json.dumps(O,ensure_ascii=False,separators=(',',':'))+';\n'); print(len(O))
