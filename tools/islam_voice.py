# the English voice (Kokoro) of every idea in the Islamic Studies book -> assets/voice/george/lessons/islam/<lesson>-<n>.mp3 ; and the Arabic duas (gTTS, never Qur'an) -> assets/voice/ar/islam/<lesson>-<n>.mp3
# run: node tools/islam_lines.js > /tmp/il.json && python3 tools/islam_voice.py /tmp/il.json
import json,sys,os,re; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import voice
D=json.load(open(sys.argv[1])); R=voice.ROOT
o=os.path.join(R,'assets/voice/ar/islam'); os.makedirs(o,exist_ok=True); voice.make_ar({k:v for k,v in D['ar'].items() if not os.path.exists(f'{o}/{k}.mp3')},o)
e=os.path.join(R,'assets/voice/george/lessons/islam'); os.makedirs(e,exist_ok=True); voice.make({k:v for k,v in D['en'].items() if not os.path.exists(f'{e}/{k}.mp3')},e)
