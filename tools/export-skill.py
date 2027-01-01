"""Copies the new-storybook skill into one readable document: python3 tools/export-skill.py"""
import re
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / '.claude/skills/new-storybook'
OUT = ROOT / 'docs/stories/new-storybook-skill.md'
PARTS = ['SKILL.md', 'lessons.md', 'pictures.md', 'motion.md', 'motion-catalogue.md', 'wonder.md']
missed = {p.name for p in SRC.glob('*.md')} - set(PARTS)
assert not missed, f'add to PARTS: {missed}'

text = {n: (SRC / n).read_text() for n in PARTS}
about = re.search(r'^description: (.*)$', text['SKILL.md'], re.M)[1]
text['SKILL.md'] = re.sub(r'\A---\n.*?\n---\n+', '', text['SKILL.md'], flags=re.S)
title = {n: re.match(r'# (.*)', t)[1] for n, t in text.items()}
anchor = {n: re.sub(r'[^\w\- ]', '', t.lower()).replace(' ', '-') for n, t in title.items()}

def deeper(t):
    """One more # on each heading, leaving code blocks alone."""
    out, code = [], False
    for line in t.splitlines():
        if line.startswith('```'): code = not code
        out.append('#' + line if not code and re.match(r'#+ ', line) else line)
    return '\n'.join(out).strip()

doc = f"""# The new-storybook skill, in one document

A skill is a set of saved instructions that Claude follows for one kind of job. This one: {about}

**This is a copy for reading.** The working version is the folder [`.claude/skills/new-storybook/`](../../.claude/skills/new-storybook/). Change that, not this page, then remake the page with `python3 tools/export-skill.py`.

## Contents

""" + '\n'.join(f'- [{title[n]}](#{anchor[n]}) (`{n}`)' for n in PARTS) + '\n- [The style script](#the-style-script) (`style.py`)\n'
for n in PARTS:
    body = deeper(text[n])
    for m in PARTS: body = body.replace(f']({m})', f'](#{anchor[m]})').replace(f']({m}#', '](#')
    body = body.replace('](../../../docs/stories/', '](')  # links written from the skill folder
    doc += f'\n---\n\n{body}\n'
doc += f"\n---\n\n## The style script\n\n`style.py` turns style codes into wording for Gemini.\n\n```python\n{(SRC / 'style.py').read_text().strip()}\n```\n"
OUT.write_text(doc)
print(OUT.relative_to(ROOT), len(doc.split()), 'words')
