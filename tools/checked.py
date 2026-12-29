#!/usr/bin/env python3
"""checked.py answers.txt [--apply]: takes in what a tutor said on the "Check the Thai" page.

answers.txt is the block of text the page gives. Its rows, with fields split by |
  FINE | Thai
  CHANGE | old Thai | new Thai | new romanised | old romanised | English | where it is used | note
  NOT SURE | Thai | romanised | English | where | note
  CORRECTION | verdict | what the player said | Claude's version | reason     (HEARING rows are only shown)
The page leaves "new romanised" empty. Fill it in by hand from the spelling rules in game/words.js, then run this.

What it does, and running it twice does no harm:
  1. Fine lines go into data/checked.js, which takes their "Not checked yet" mark away.
  2. Changes are listed with every place the old line is written. With --apply they are made in game/, data/ and art/ where a field holds
     exactly that line. The romanised field beside it changes too, if it was the old one and a new one is given.
  3. Each change is recorded in data/fixes.js, so copies in people's saved reviews change as well.
Then run ./build.sh, tests/rom.js and tests/gl.js: a new word needs a meaning, and one spelling throughout.
"""
import glob, json, os, re, sys, unicodedata
from datetime import date

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
BUILT = {'game/app.js', 'game/more.js'}
THAI = re.compile('[\u0e00-\u0e7f]')
EDGE = '\'"`|\n'  # what may stand on either side of a whole field


def plain(t):  # as in the word lists: / between syllables, * for a hidden sound, {n:น} for a symbol
    return re.sub(r'\{([^:{}]+):.\}', r'\1', t)


def same(a, b):  # the same romanised line, give or take capitals and the final mark
    n = lambda t: unicodedata.normalize('NFC', plain(t)).lower().strip().rstrip('.?!…')
    return bool(a and b) and n(a) == n(b)


def fields(text, th):  # where a whole field is exactly this line
    return [m.start() for m in re.finditer(re.escape(th), text) if (m.start() == 0 or text[m.start() - 1] in EDGE) and (m.end() == len(text) or text[m.end()] in EDGE)]


def field(text, at, step):  # start and end of the field at (step 1: from here on; -1: up to here)
    e = at
    while 0 <= e - (step < 0) and e < len(text) and text[e if step > 0 else e - 1] not in EDGE: e += step
    return (at, e) if step > 0 else (e, at)


def beside(text, at, end):  # the fields after and before this one, in a |row| or in 'a','b' or th:'a',rom:'b'
    m = re.compile(r'\||[\'"`]\s*,\s*(?:\w+\s*:\s*)?[\'"`]').match(text, end)
    if m: yield field(text, m.end(), 1)
    m = re.search(r'(?:\||[\'"`]\s*,\s*(?:\w+\s*:\s*)?[\'"`])$', text[max(0, at - 30):at])
    if m: yield field(text, at - len(m.group()), -1)


class Files:
    def __init__(s):
        s.t = {}
        for g in ('game/*.js', 'data/*.js', 'art/*.js', 'art/*.py', 'art/*.txt', 'src/*.js'):
            for p in sorted(glob.glob(os.path.join(ROOT, g))):
                n = os.path.relpath(p, ROOT).replace(os.sep, '/')
                if n in BUILT or n in ('data/checked.js', 'data/fixes.js'): continue
                x = open(p, encoding='utf-8').read()
                if THAI.search(x): s.t[n] = x
        s.changed = set()

    def line(s, n, at):
        x = s.t[n]
        return x.count('\n', 0, at) + 1

    def exact(s, th):
        return [(n, at) for n in s.t for at in fields(s.t[n], th)]

    def pieces(s, th):  # written in pieces: a word split into syllables, or a line in a story split into words
        want, out = re.sub(r'[^\u0e00-\u0e7f]', '', th), []
        for n, x in s.t.items():
            if n.startswith('src/'): continue
            for i, l in enumerate(x.split('\n'), 1):
                if not THAI.search(l): continue
                f = [re.sub('[/*]', '', c) for c in re.split('[|]', l)]
                # a story line is one row, and its first word comes straight after the speaker
                j = [''.join(re.findall('[\u0e00-\u0e7f]+', re.sub(r"(\['[^']*','[^']*'),'[^']*'\]", r'\1]', l)))] if n.startswith('data/chapters') else []
                if n.startswith('data/chapters'): j += [''.join(re.findall('[\u0e00-\u0e7f]+', t)) for t in re.findall(r',th:\[(\[.*?\])\]', l)]
                if n == 'data/tones.js' and re.search('(?:^|[;`])' + re.escape(th) + r' \S+ [mlfhr] ', l): j.append(want)
                if th in f and th not in l or want in j: out.append((n, i))
        return out

    def inside(s, th):
        return [(n, i) for n, x in s.t.items() for i, l in enumerate(x.split('\n'), 1) if th in l] if len(th) > 5 else []

    def swap(s, n, a, b, new):
        s.t[n] = s.t[n][:a] + new + s.t[n][b:]
        s.changed.add(n)


def read_rows(path, begin):  # one JSON value a line, between MORE.x=[ and ];
    x = open(path, encoding='utf-8').read()
    m = re.search(re.escape(begin) + r'\[(.*?)\n?\];', x, re.S)
    if not m: sys.exit(f'{path}: no {begin}[…];')
    return x, m, json.loads('[' + m.group(1).strip().rstrip(',') + ']')


def write_rows(path, begin, rows):
    x, m, was = read_rows(path, begin)
    if rows == was: return
    body = ''.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) + ',\n' for r in rows)
    open(path, 'w', encoding='utf-8').write(x[:m.start()] + begin + '[\n' + body + '];' + x[m.end():])


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 1 or set(a for a in sys.argv[1:] if a.startswith('--')) - {'--apply'}: sys.exit(__doc__)
    apply, rows, end, odd = '--apply' in sys.argv, [], None, []
    for l in open(args[0], encoding='utf-8-sig'):
        c = [x.strip() for x in l.strip().strip('`').split('|')]
        if len(c) < 2: continue
        if c[0] == 'END': end = int(re.match(r'\d+', c[1]).group())
        elif c[0] in ('FINE', 'CHANGE', 'NOT SURE', 'CORRECTION', 'HEARING'): rows.append(c + [''] * 8)
        else: odd.append(l.strip())
    if not rows: sys.exit('No answers found in that file.')
    todo = []  # what a person has to finish
    if end != len(rows): todo.append(f'The block may be cut short: it has {len(rows)} rows and should have {end if end is not None else "an END row"}.')
    for l in odd: todo.append(f'Row not understood: {l[:120]}')

    F, cp, fp = Files(), os.path.join(ROOT, 'data/checked.js'), os.path.join(ROOT, 'data/fixes.js')
    good = list(dict.fromkeys(read_rows(cp, 'MORE.checked=')[2]))
    fixes = read_rows(fp, 'MORE.fixes=')[2]
    n = 0
    for c in rows:
        if c[0] != 'FINE' or c[1] in good: continue
        if F.exact(c[1]) or F.pieces(c[1]): good.append(c[1]); n += 1
        else: print('Fine, but not a line of the game, so not listed (it may come from a private chat):', c[1])
    print(f'{n} fine lines added to data/checked.js')

    for _, old, new, rom, wasrom, en, at, note, *_ in (c for c in rows if c[0] == 'CHANGE'):
        print(f'\nCHANGE  {old}  ->  {new}\n  {wasrom}  ->  {rom or "(no romanised version yet)"}\n  {en}\n  Used: {at}' + (f'\n  Note: {note}' if note else ''))
        if not THAI.search(new) or old == new: todo.append(f'{old}: no new Thai given'); continue
        if not rom: todo.append(f'{new}: work out how it is romanised, put it in the 4th field of its CHANGE row, and run this again')
        places, left = F.exact(old), []
        # a second run, once the romanised version is known, finds the new line with the old one still beside it
        spots = [(p, at_, old) for p, at_ in places] + [(p, at_, new) for p, at_ in F.exact(new)]
        for p, at_, th in sorted(spots, key=lambda q: (q[0], -q[1])):
            x, e, ln = F.t[p], at_ + len(th), F.line(p, at_)
            r = next((f for f in beside(x, at_, e) if same(x[f[0]:f[1]], wasrom)), None)
            if th == new:
                if r and rom and not same(wasrom, rom):
                    print(f'  {p}:{ln}  romanised version ' + ('changed' if apply else 'would change'))
                    if apply: F.swap(p, r[0], r[1], rom)
                continue
            row = x[x.rfind('\n', 0, at_) + 1:x.find('\n', e) if '\n' in x[e:] else len(x)].strip('`').split('|')
            if len(row) == 3 and row[1] == old: left.append((p, ln, 'the meaning of a tapped word, which other lines may need')); continue
            if p.startswith('src/'): left.append((p, ln, 'in the code')); continue
            print(f'  {p}:{ln}  ' + ('changed' if apply else 'would change') + ('' if r and rom else ', but not a romanised version beside it'))
            if rom and not r: todo.append(f'{p}:{ln}: the romanised version beside {new} was not the expected one. Change it by hand')
            if apply:
                if r and rom and r[0] > at_: F.swap(p, r[0], r[1], rom)
                F.swap(p, at_, e, new)
                if r and rom and r[0] < at_: F.swap(p, r[0], r[1], rom)
        done = {(p, F.line(p, a)) for p, a in F.exact(new)} | {(p, l) for p, l, _ in left}
        left += [(p, l, 'written in pieces') for p, l in F.pieces(old)]
        seen = {(p, l) for p, l, _ in left} | {(p, F.line(p, a)) for p, a in F.exact(old)}
        left += [(p, l, 'inside a longer line') for p, l in F.inside(old) if (p, l) not in seen and (old not in new or (p, l) not in done)]
        for p, l, why in left[:12]:
            print(f'  {p}:{l}  left alone: {why}')
            if why == 'written in pieces': todo.append(f'{p}:{l}: change {old} to {new} by hand (written in pieces)')
        if len(left) > 12: print(f'  and {len(left) - 12} more like these')
        if not places and not left and not F.exact(new): print('  Not a line of the game. Recorded so that saved copies change. Check that the row in data/fixes.js holds nothing private.')
        # the record: one row for each old line. Going back to an earlier version drops the row that led away from it.
        i = next((i for i, f in enumerate(fixes) if f['th'] == old), None)
        row = {'th': old, 'rom': wasrom, 'to': new, 'torom': rom or (fixes[i].get('torom', '') if i is not None and fixes[i]['to'] == new else ''), 'en': en, 'd': str(date.today())}
        if i is not None and fixes[i]['to'] == new: row['d'] = fixes[i]['d']
        fixes = [f for f in fixes if f['th'] not in (old, new)] if i is None or fixes[i] != row else fixes
        if row not in fixes: fixes.insert(len(fixes) if i is None else min(i, len(fixes)), row)
        good = [g for g in good if g != old] + ([] if new in good else [new])

    for kind, title in (('NOT SURE', 'Not sure, so still marked'), ('CORRECTION', 'Corrections a player questioned'), ('HEARING', 'Listening to the voice')):
        l = [c for c in rows if c[0] == kind]
        if l: print(f'\n{title}:')
        for c in l: print('  ' + ' | '.join(x for x in c[1:] if x))

    write_rows(cp, 'MORE.checked=', good)
    write_rows(fp, 'MORE.fixes=', fixes)
    for p in F.changed: open(os.path.join(ROOT, p), 'w', encoding='utf-8').write(F.t[p])
    if any(c[0] == 'CHANGE' for c in rows) and not apply: print('\nNothing in game/, data/ or art/ was changed. Add --apply to make the changes listed above.')
    if todo: print('\nSTILL TO DO BY HAND\n' + '\n'.join('  ' + t for t in dict.fromkeys(todo)))


if __name__ == '__main__': main()
