"""Genera los audios de las voces con Kokoro-82M (modelo abierto, licencia Apache 2.0), en este computador.
Es gratis, no usa claves ni servicios en la nube y el navegador nunca hace nada de esto: el juego solo
reproduce los MP3 que quedan en public/voice/.

Requisitos (una vez):
  pip install kokoro-onnx soundfile
  descargar kokoro-v1.0.int8.onnx y voices-v1.0.bin de
  https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0  (y ffmpeg instalado)

Uso:
  npm run build:test && node tools/voice/build-manifest.mjs     # lista de frases
  python3 tools/voice/kokoro_generate.py --models /ruta/a/los/modelos [--all]

Solo genera las frases que no tienen audio de Kokoro (o todas con --all) y actualiza el manifiesto.
"""
import argparse, json, os, re, subprocess, sys, tempfile, time

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
MANIFEST = os.path.join(ROOT, 'public', 'voice', 'manifest.json')

# one native English voice per character (American English, except the British exporter and airline agent)
VOICES = {'juan': ('am_michael', 'en-us', 0.97), 'interviewer': ('af_heart', 'en-us', 1.0), 'airline': ('bf_emma', 'en-gb', 1.0),
          'exporter': ('bm_george', 'en-gb', 1.0), 'narrator': ('af_bella', 'en-us', 1.0),
          'narr_es': ('em_alex', 'es', 1.0)}

# the same spoken forms the game uses for the device voice (src/voice/pronounce.js), so acronyms read well
LETTERS = {'AWB': 'A W B', 'DEX': 'D E X', 'HS': 'H S', 'ICA': 'I C A', 'ULD': 'U L D', 'ETA': 'E T A', 'ETD': 'E T D', 'PO': 'P O',
           'BOG': 'B O G', 'MIA': 'M I A', 'LAX': 'L A X', 'JFK': 'J F K', 'MAD': 'M A D', 'AMS': 'A M S'}
INCOTERMS = ['EXW', 'FCA', 'FAS', 'FOB', 'CFR', 'CIF', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP']

def money(a, word):
    n = float(a.replace(',', ''))
    whole, cents = int(n), round((n - int(n)) * 100)
    return f"{whole:,} {word}" + (f" and {cents} cents" if cents else '')

def pronounce(t):
    t = re.sub(r'USD\s?\$?\s?([\d,]+(?:\.\d+)?)', lambda m: money(m.group(1), 'dollars'), t)
    t = re.sub(r'US\$\s?([\d,]+(?:\.\d+)?)', lambda m: money(m.group(1), 'dollars'), t)
    t = re.sub(r'\$\s?([\d,]+(?:\.\d+)?)', lambda m: money(m.group(1), 'dollars'), t)
    t = re.sub(r'(-?\d+(?:\.\d+)?)\s?(?:–|-|to)\s?(-?\d+(?:\.\d+)?)\s?°\s?C\b', r'\1 to \2 degrees Celsius', t)
    t = re.sub(r'(-?\d+(?:\.\d+)?)\s?°\s?C\b', r'\1 degrees Celsius', t)
    t = re.sub(r'(\d)\s?x\s?(\d)', r'\1 by \2', t); t = re.sub(r'(\d)\s?cm\b', r'\1 centimeters', t); t = re.sub(r'/\s?kg\b', ' per kilo', t); t = re.sub(r'(\d)\s?kg\b', r'\1 kilos', t)
    for k, v in LETTERS.items(): t = re.sub(rf'\b{k}\b', v, t)
    for k in INCOTERMS: t = re.sub(rf'\b{k}\b', ' '.join(k), t)
    return re.sub(r'\s+', ' ', t.replace('–', ', ')).strip()

# Spanish narration: read codes digit by digit, dates and abbreviations in full
UNI = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve']
MESES = {'ene': 'enero', 'feb': 'febrero', 'mar': 'marzo', 'abr': 'abril', 'may': 'mayo', 'jun': 'junio', 'jul': 'julio', 'ago': 'agosto', 'sep': 'septiembre', 'oct': 'octubre', 'nov': 'noviembre', 'dic': 'diciembre'}
ROMAN = {'I': 'uno', 'II': 'dos', 'III': 'tres', 'IV': 'cuatro', 'XXI': 'veintiuno'}
def pronounce_es(t):
    t = re.sub(r'\b(\d{4})\.(\d{2})\.(\d{2})\.(\d{2})\b', lambda m: ', punto, '.join(' '.join(UNI[int(c)] for c in g) for g in m.groups()), t)
    t = re.sub(r'\b(\d{2})\.(\d{2})\b', lambda m: ' '.join(UNI[int(c)] for c in m.group(1)) + ' punto ' + ' '.join(UNI[int(c)] for c in m.group(2)), t)
    t = re.sub(r'\b(\d{1,2}) (ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic) (\d{4})\b', lambda m: f"{m.group(1)} de {MESES[m.group(2)]} de {m.group(3)}", t)
    t = re.sub(r'\b(Secci[oó]n|secci[oó]n) (I|II|III|IV|XXI)\b', lambda m: m.group(1) + ' ' + ROMAN[m.group(2)], t)
    for a, b in [('S.A.S.', 'ese a ese'), ('EE. UU.', 'Estados Unidos'), ('TLC', 'te ele ce'), ('°C', ' grados'), ('→', ', luego, '), ('·', ','), ('ICA', 'ica'), ('NIT', 'nit'), ('RUT', 'rut'), ('VUCE', 'vuce'), ('HTS', 'hache te ese'), ('APC', 'a pe ce'), ('SA', 'ese a')]:
        t = re.sub(r'(?<![\w])' + re.escape(a) + r'(?![\w])', b, t)
    return re.sub(r'\s+', ' ', t.replace('«', '').replace('»', '')).strip()

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--models', default=os.environ.get('KOKORO_MODELS', '.')); ap.add_argument('--all', action='store_true'); ap.add_argument('--limit', type=int, default=0)
    a = ap.parse_args()
    from kokoro_onnx import Kokoro
    import soundfile as sf
    k = Kokoro(os.path.join(a.models, 'kokoro-v1.0.int8.onnx'), os.path.join(a.models, 'voices-v1.0.bin'))
    m = json.load(open(MANIFEST, encoding='utf8'))
    todo = [e for e in m['entries'] if a.all or e.get('provider') != 'kokoro' or not e.get('file')]
    if a.limit: todo = todo[:a.limit]
    print(f'{len(todo)} frases por generar', flush=True)
    t0 = time.time()
    for i, e in enumerate(todo):
        voice, lang, speed = VOICES.get(e['who'], VOICES['juan'])
        samples, sr = k.create(pronounce_es(e['text']) if lang == 'es' else pronounce(e['text']), voice=voice, speed=speed, lang=lang)
        rel = f"voice/{e['pack']}/{e['id']}.mp3"; out = os.path.join(ROOT, 'public', rel); os.makedirs(os.path.dirname(out), exist_ok=True)
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tmp: sf.write(tmp.name, samples, sr)
        # trim the silence at both ends, mono MP3 at 48 kbps
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp.name, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.12',
                        '-ac', '1', '-ar', '24000', '-b:a', '48k', out], check=True)
        os.unlink(tmp.name)
        e['file'] = rel; e['dur'] = round(len(samples) / sr, 2); e['provider'] = 'kokoro'; e['voice'] = voice
        if i % 10 == 9 or i == len(todo) - 1:
            m['updated'] = time.strftime('%Y-%m-%d'); m['note'] = 'Audios generados con Kokoro-82M (Apache 2.0) por tools/voice/kokoro_generate.py'
            json.dump(m, open(MANIFEST, 'w', encoding='utf8'), indent=1, ensure_ascii=False)
            print(f'{i+1}/{len(todo)}  {time.time()-t0:.0f}s', flush=True)

if __name__ == '__main__':
    main()
