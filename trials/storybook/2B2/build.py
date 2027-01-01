#!/usr/bin/env python3
"""Make the one-file book: the scripts and the app's own fonts go inside the page."""
import base64, re, sys
from pathlib import Path
here = Path(__file__).parent
s = (here / 'book.html').read_text()
s = re.sub(r'url\((\.\./\.\./\.\./game/fonts/[\w-]+\.woff2)\)',
           lambda m: 'url(data:font/woff2;base64,%s)' % base64.b64encode((here / m[1]).read_bytes()).decode(), s)
for f in ['pieces.js', 'art.js', 'boxes.js', 'extras.js','stage.js', 'popup.js', 'book.js']:
    s = s.replace(f'<script src="{f}"></script>', '<script>\n' + (here / f).read_text() + '</script>')
Path(sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/tale-2b2/book-page1.html').write_text(s)
