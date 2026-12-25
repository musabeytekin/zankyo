#!/usr/bin/env python3
"""Tag each css/js link in index.html with a hash of that file, so browsers never mix old and new files.

Run before publishing:   python3 stamp.py
Only check, for scripts: python3 stamp.py --check   (exits 1 if a tag is out of date)
"""
import hashlib, pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent
page = root / 'index.html'
old = page.read_text(encoding='utf8')
tag = lambda m: f'{m[1]}{m[2]}?v={hashlib.sha256((root / m[2]).read_bytes()).hexdigest()[:8]}"'
new = re.sub(r'((?:src|href)=")((?:css|js)/[\w./-]+)(?:\?v=\w+)?"', tag, old)
if new == old:
    print('Version tags are up to date.')
elif '--check' in sys.argv:
    sys.exit('Version tags are out of date: run python3 stamp.py')
else:
    page.write_text(new, encoding='utf8')
    print('Version tags updated.')
