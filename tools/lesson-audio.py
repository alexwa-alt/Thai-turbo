#!/usr/bin/env python3
"""Say-it-first lessons: the timetable, and finished sound files.

  python3 tools/lesson-audio.py plan          work out when each line comes back; writes MORE.lessonPlan in data/lessons.js
  python3 tools/lesson-audio.py list 3        the lines lesson 3 needs, with the file name each recording should have
  python3 tools/lesson-audio.py make 1 --lines FOLDER --english-model FOLDER          one lesson from recorded lines
  python3 tools/lesson-audio.py make all --lines FOLDER                               all ten, English recorded too
  python3 tools/lesson-audio.py make 1 --thai-model FOLDER --english-model FOLDER     a computer voice for the Thai, for trials only

Sound files go to game/snd/lesson-N.mp3, or to --out. Recordings can be any format ffmpeg reads, named by lesson and line:
  1-05.wav        the Thai                     always needed, unless there is a Thai model
  1-05-en.wav     the meaning, in English      optional, if there is an English model
  1-05-ask.wav    "Tell her you're late"       optional, if there is an English model
Lesson 2 and later also use a few lines from earlier lessons, so give it the whole folder.

plan needs Python and Node.js. make also needs ffmpeg and:  pip install numpy scipy "sherpa-onnx<2"  (version 2 no longer reads English text by itself)
Voice models for sherpa-onnx: https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models
"""
import argparse, glob, json, math, os, random, re, subprocess, sys, tempfile, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'data', 'lessons.js')
TURNS = 5           # times each new line comes up in its own lesson
RATE = 22050


def load():
    """The lessons, with each line as [ask, Thai, romanised, meaning, comes back later], and the timetables."""
    js = "const MORE={},L=(th,rom,en)=>[th,rom,en];eval(require('fs').readFileSync(process.argv[1],'utf8'));for(const x of MORE.lessons)x.l=x.l.map(([ask,l,again])=>[ask,...l,again?1:0]);console.log(JSON.stringify([MORE.lessons,MORE.lessonPlan]))"
    return json.loads(subprocess.run(['node', '-e', js, DATA], capture_output=True, text=True, check=True).stdout)


# ---------- the timetable ----------
def old_lines(lessons, n):
    """Lines from earlier lessons to bring back in lesson n (counted from 0): both marked ones from the lesson before, one from three before, one from six before."""
    marked = lambda k: [f'{k+1}.{i+1}' for i, l in enumerate(lessons[k]['l']) if l[4]] if k >= 0 else []
    return marked(n-1) + marked(n-3)[-1:] + marked(n-6)[:1]


def line_cost(at):
    """How far one line's places are from ideal: about 2 turns, then 4, 8, 14 before it comes back. A gap that doesn't grow costs most."""
    g = [b - a for a, b in zip(at, at[1:])]
    return (30 * (g[0] < 2) + sum(30 for a, b in zip(g, g[1:]) if b <= a) + sum(2 for a, b in zip(g, g[1:]) if a < b < a * 1.4)
            + 2 * abs(g[0] - 2) + sum(abs(x - want) / want * 2 for x, want in zip(g[1:], (4, 8, 14))))


def timetable(count, old, seed):
    """Starts from lines spread evenly, then swaps two turns at a time, keeping what helps. New lines stay in their written order."""
    rnd = random.Random(seed); total = count * TURNS + len(old); keys = list(range(1, count + 1))
    rough = [((i - 1) * (total - 16) / (count - 1) + d + rnd.random(), i) for i in keys for d in (0, 2, 6, 14, 28)] + [(rnd.uniform(4, total - 4), x) for x in old]
    home = {x: (k + .5) * total / len(old) for k, x in enumerate(old)}  # old lines are spread through the lesson
    seq = [x for _, x in sorted(rough, key=lambda r: r[0])]; at = {}
    for k, x in enumerate(seq): at.setdefault(x, []).append(k)

    def cost(xs):
        c = sum(line_cost(at[x]) for x in xs if x in keys)
        for x in {y for x in xs if x in keys for y in (x, x + 1)}:
            if 1 < x <= count: d = at[x][0] - at[x-1][0]; c += 200 * (d < 1) + 4 * (d == 1 and x > 2)
        return c + sum(40 * (at[x][0] < 3 or at[x][0] == total - 1) + abs(at[x][0] - home[x]) * .4 for x in xs if x not in keys)

    steps = 60000
    for step in range(steps):
        a, b = rnd.randrange(total), rnd.randrange(total); x, y = seq[a], seq[b]
        if x == y: continue
        near = {x, y} | {z + d for z in (x, y) if z in keys for d in (-1, 1) if 1 <= z + d <= count}
        was = cost(near); old_at = at[x], at[y]
        at[x] = sorted(b if k == a else k for k in at[x]); at[y] = sorted(a if k == b else k for k in at[y])
        d = cost(near) - was
        if d <= 0 or rnd.random() < math.exp(-d / (6 * (1 - step / steps) + .05)): seq[a], seq[b] = y, x
        else: at[x], at[y] = old_at
    return seq, sum(line_cost(at[i]) for i in keys)


def fits(seq, count):
    first = [seq.index(i) for i in range(1, count + 1)]
    if first != sorted(first): return False
    for i in range(1, count + 1):
        at = [k for k, x in enumerate(seq) if x == i]; g = [b - a for a, b in zip(at, at[1:])]
        if g[0] < 2 or any(b <= a for a, b in zip(g, g[1:])): return False
    return True


def plan():
    lessons, _ = load(); out = []
    for n, lesson in enumerate(lessons):
        count = len(lesson['l'])
        tries = [t for t in (timetable(count, old_lines(lessons, n), n * 100 + k) for k in range(4)) if fits(t[0], count)]
        if not tries: sys.exit(f'No timetable found for lesson {n+1}')
        best = min(tries, key=lambda t: t[1]); out.append(' '.join(map(str, best[0]))); print(n + 1, len(best[0]), 'turns, cost', round(best[1], 1))
    src = open(DATA, encoding='utf8').read()
    block = 'MORE.lessonPlan=[\n' + ',\n'.join(f"'{x}'" for x in out) + '];'
    src, hits = re.subn(r'MORE\.lessonPlan=\[[^\]]*\];', lambda m: block, src)
    if hits != 1: sys.exit('MORE.lessonPlan=[...]; not found in data/lessons.js')
    open(DATA, 'w', encoding='utf8').write(src)


def turns(lessons, plans, n):
    """[(key, row, is it new)] for lesson n, counted from 1."""
    seen, out = set(), []
    for x in plans[n-1].split():
        l, i = map(int, x.split('.')) if '.' in x else (n, int(x))
        key = f'{l}-{i:02d}'; out.append((key, lessons[l-1]['l'][i-1], l == n and key not in seen)); seen.add(key)
    return out


# ---------- sound ----------
TONE = {'\u0300': 'low', '\u0302': 'fall', '\u0301': 'high', '\u030c': 'rise'}
SHAPE = {'mid': (0, 0, -.5), 'low': (-1.5, -2.5, -3), 'fall': (3, 2, -2.5), 'high': (1, 2, 3), 'rise': (-2, -2.5, 1.5)}


def syllables(rom):
    return [next((TONE[c] for c in unicodedata.normalize('NFD', s) if c in TONE), 'mid') for s in re.findall(r"[^\s\-.,?!]+", rom)]


def pitch(x, rate):
    """Rough voice pitch every 10 ms in semitones, None where there is no clear voice."""
    import numpy as np
    out, w, lo, hi = [], int(rate * .04), int(rate / 400), int(rate / 70)
    for s in range(0, len(x) - w, int(rate * .01)):
        f = x[s:s+w] - np.mean(x[s:s+w]); e = float(np.dot(f, f))
        if e < 1e-3: out.append(None); continue
        ac = np.correlate(f, f, 'full')[w-1:]; k = lo + int(np.argmax(ac[lo:hi]))
        out.append(12 * float(np.log2(rate / k / 120)) if ac[k] > .45 * ac[0] else None)
    return out


def judge(x, rate, rom):
    """A rough check of one line: (what is wrong, or '', seconds for each syllable, how well the pitch follows the written tones, from -1 to 1)."""
    import numpy as np
    tones = syllables(rom); per = len(x) / rate / len(tones)
    hop = int(rate * .02); loud = np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0, len(x) - hop, hop)])
    quiet, run = 0, 0
    for v in loud: run = run + 1 if v < .03 * loud.max() else 0; quiet = max(quiet, run)
    p = pitch(x, rate); got = [(i / len(p), v) for i, v in enumerate(p) if v is not None]
    if len(got) < 8: return 'no clear voice', per, 0
    # Syllables are taken as equally long, so this only tells a good reading from a poor one.
    want = [np.interp((t * len(tones)) % 1, (.1, .5, .9), SHAPE[tones[min(len(tones)-1, int(t * len(tones)))]]) - 2.5 * t for t, _ in got]
    v = np.array([b for _, b in got]); v = np.clip(v, np.median(v) - 7, np.median(v) + 7)
    fit = float(np.corrcoef(want, v)[0, 1]) if np.std(want) > 0 and np.std(v) > 0 else 0
    why = 'too fast' if per < .13 else 'too slow' if per > .5 else 'a long silence inside' if quiet * .02 > .7 else 'mostly without voice' if len(got) < .3 * len(p) else ''
    return why, per, fit


def neat(x, rate):
    """Cut the silence at both ends, bring to one loudness and one sample rate."""
    import numpy as np
    from math import gcd
    from scipy.signal import resample_poly
    x = np.asarray(x, dtype=np.float64); hop = max(1, int(rate * .01))
    e = np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0, len(x), hop)])
    if e.max() < 1e-4: raise ValueError('silent')
    on = np.nonzero(e > .02 * e.max())[0]; x = x[max(0, on[0]-3) * hop:(on[-1]+6) * hop]
    if rate != RATE: g = gcd(rate, RATE); x = resample_poly(x, RATE // g, rate // g)
    # Loudness is measured where there is speech, so a pause inside a line doesn't make it louder.
    r = np.sqrt(np.convolve(x**2, np.ones(400) / 400, 'same')); x = x * .1 / np.sqrt(np.mean(x[r > .1 * r.max()]**2))
    x = np.clip(x, -.95, .95); f = min(len(x) // 2, int(RATE * .008)); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    return x


class Voice:
    def __init__(self, folder):
        import sherpa_onnx as so
        models = sorted(glob.glob(os.path.join(folder, '*.onnx')))
        if not models: sys.exit(f'No .onnx model in {folder}')
        data = os.path.join(folder, 'espeak-ng-data'); tok = os.path.join(folder, 'tokens.txt')
        vits = so.OfflineTtsVitsModelConfig(model=models[0], lexicon='', tokens=tok, data_dir=data if os.path.isdir(data) else '')
        self.has = {l.rsplit(' ', 1)[0] for l in open(tok, encoding='utf8').read().split('\n') if l}
        self.tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=vits, num_threads=2)))

    def say(self, text, speed=1.0):
        import numpy as np
        a = self.tts.generate(text, speed=speed); return np.array(a.samples, dtype=float), a.sample_rate

    def thai(self, text, rom, tries=8):
        """The best of several readings, because each comes out a little differently."""
        # Some Thai voices know am only as its two parts, and silently leave out a letter they don't know.
        if '\u0e33' not in self.has: text = text.replace('\u0e33', '\u0e4d\u0e32')
        if any(c not in self.has for c in text.replace(' ', '')): return None, 'has a letter this voice can’t read', 0, 0
        best = None
        for _ in range(tries):
            try: x = neat(*self.say(text, .92))
            except ValueError: continue
            why, per, fit = judge(x, RATE, rom)
            if best is None or (not why, fit) > (not best[1], best[3]): best = (x, why, per, fit)
        return best or (None, 'silent', 0, 0)


def recorded(folder, name):
    import numpy as np
    hit = sorted(glob.glob(os.path.join(glob.escape(folder), name + '.*'))) if folder else []
    if not hit: return None
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', hit[0], '-ac', '1', '-ar', str(RATE), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return neat(np.frombuffer(raw, dtype=np.float32), RATE)


def spoken(t):
    return re.sub(r'\s*[;(].*', '', t).replace('’', "'")


def make(which, a):
    import numpy as np
    lessons, plans = load(); thai = Voice(a.thai_model) if a.thai_model else None; eng = Voice(a.english_model) if a.english_model else None
    if not (a.lines or thai): sys.exit('Give --lines or --thai-model.')
    os.makedirs(a.out, exist_ok=True); got, faults = {}, []
    quiet = lambda s: np.zeros(int(RATE * s))

    def th(key, row):
        if key not in got:
            x = recorded(a.lines, key); real = x is not None
            if real: why, per, fit = judge(x, RATE, row[2])
            elif thai: x, why, per, fit = thai.thai(row[1], row[2])
            else: x, why, per, fit = None, 'no recording', 0, 0
            got[key] = x; print(f'  {key}  {per:.2f} s a syllable, tones {fit:+.2f}  {why.upper() or "ok"}  {row[2]}')
            if why and not real: faults.append(f'{key}: {why}')  # for a real person's recording the check is only a hint to listen again
        return got[key]

    def en(key, kind, text):
        k = f'{key}-{kind}'
        if k not in got:
            x = recorded(a.lines, k)
            if x is None and eng: x = neat(*eng.say(spoken(text), .95))
            got[k] = x
            if x is None: faults.append(f'{k}: no recording')
        return got[k]

    for n in which:
        print(f"Lesson {n}: {lessons[n-1]['t']}"); out = []
        intro = eng and not a.lines and [eng.say(t, .95) for t in (f"Lesson {n}. {spoken(lessons[n-1]['t'])}.", *(['This is a trial with a computer voice. Don\'t copy its tones.'] if thai else []), "You'll hear what to say. Say it in Thai in the gap. Then you'll hear it twice.")]
        for x in intro or []: out += [neat(*x), quiet(.7)]
        for key, row, new in turns(lessons, plans, n):
            t = th(key, row); e = en(key, 'en' if new else 'ask', row[3] if new else row[0])
            if t is None or e is None: continue
            s = len(t) / RATE
            # Long enough to think and then say it: more for a longer line.
            out += [e, quiet(.6), t, quiet(.8 + 1.1 * s), t, quiet(1)] if new else [e, quiet(1.5 + 1.2 * s), t, quiet(.9), t, quiet(1)]
        if faults: continue
        x = np.concatenate(out + [quiet(1)]); path = os.path.join(a.out, f'lesson-{n}.mp3')
        with tempfile.NamedTemporaryFile(suffix='.f32') as f:
            f.write(x.astype(np.float32).tobytes()); f.flush()
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', f.name, '-c:a', 'libmp3lame', '-b:a', f'{a.kbps}k',
                            '-metadata', f"title={lessons[n-1]['t']}", '-metadata', 'album=Say it first', '-metadata', f'comment={plans[n-1]}', path], check=True)
        print(f'  {path}  {len(x)/RATE/60:.1f} minutes, {os.path.getsize(path)/1e6:.2f} MB. Put that size in MORE.lessonFile in data/lessons.js.')
    if faults: sys.exit('Nothing made for lessons with these faults. Record or reword them:\n  ' + '\n  '.join(faults))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('do', choices=['plan', 'list', 'make']); p.add_argument('lesson', nargs='?', default='all', help='a lesson number, or all')
    p.add_argument('--lines', help='folder of recorded lines'); p.add_argument('--thai-model'); p.add_argument('--english-model')
    p.add_argument('--out', default=os.path.join(ROOT, 'game', 'snd')); p.add_argument('--kbps', type=int, default=32)
    a = p.parse_args()
    if a.do == 'plan': return plan()
    lessons, plans = load(); which = range(1, len(lessons) + 1) if a.lesson == 'all' else [int(a.lesson)]
    if any(n < 1 or n > len(lessons) for n in which): sys.exit(f'There are {len(lessons)} lessons.')
    if a.do == 'make': return make(which, a)
    seen = set()
    for n in which:
        for key, row, _ in sorted(turns(lessons, plans, n), key=lambda t: t[0]):
            if key not in seen: seen.add(key); print(f'{key}.wav\t{row[1]}\t{row[2]}\n{key}-en.wav\t{spoken(row[3])}\n{key}-ask.wav\t{spoken(row[0])}')


if __name__ == '__main__':
    main()
