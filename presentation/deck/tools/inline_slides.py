#!/usr/bin/env python3
"""Build self-contained copies of every slide: CSS, fonts, images and JS inlined.

    python3 tools/inline_slides.py [ESBUILD]

Reads deck/slides/*.html and writes deck/slides-standalone/*.html. Each output
file has no external references, so it opens straight from disk (file://).
- deck.css (+ fonts.css) becomes a <style>; the woff2 fonts become data: URIs.
- <img src="../assets/..."> becomes a data: URI.
- <script type="module"> importing ../vendor/glass.js is bundled with esbuild
  (three.js included, minified) into one inline module with no imports.
The modular slides in deck/slides/ stay the editable source.
"""
import base64, re, subprocess, sys, tempfile
from pathlib import Path

DECK = Path(__file__).resolve().parent.parent
SRC, OUT, VENDOR = DECK / 'slides', DECK / 'slides-standalone', DECK / 'vendor'
ESBUILD = sys.argv[1] if len(sys.argv) > 1 else 'esbuild'
MIME = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml',
        '.woff2': 'font/woff2', '.webp': 'image/webp'}


def data_uri(path):
    return f'data:{MIME[path.suffix.lower()]};base64,' + base64.b64encode(path.read_bytes()).decode()


def css_bundle():
    def expand(css, base):
        css = re.sub(r'@import\s+url\(["\']?([^"\')]+)["\']?\)\s*;',
                     lambda m: expand((base / m.group(1)).read_text(), (base / m.group(1)).parent), css)
        return re.sub(r'url\(["\']?(?!data:|#|https?:)([^"\')]+)["\']?\)',
                      lambda m: f'url({data_uri(base / m.group(1))})', css)
    return expand((VENDOR / 'deck.css').read_text(), VENDOR)


def bundle_module(code):
    with tempfile.NamedTemporaryFile('w', suffix='.mjs', dir=SRC, delete=False) as f:
        f.write(code)
        entry = Path(f.name)
    try:
        r = subprocess.run([ESBUILD, str(entry), '--bundle', '--minify', '--format=esm',
                            '--target=es2022', '--log-level=warning'],
                           capture_output=True, text=True, check=True)
    finally:
        entry.unlink()
    return r.stdout.replace('</script', '<\\/script')


def main():
    OUT.mkdir(exist_ok=True)
    style = '<style>\n' + css_bundle() + '\n</style>'
    for page in sorted(SRC.glob('*.html')):
        html = page.read_text()
        html = re.sub(r'<link rel="stylesheet" href="\.\./vendor/deck\.css">', lambda m: style, html)
        html = re.sub(r'(<img\b[^>]*\bsrc=")(\.\./[^"]+)(")',
                      lambda m: m.group(1) + data_uri((SRC / m.group(2)).resolve()) + m.group(3), html)
        html = re.sub(r'<script type="module">(.*?)</script>',
                      lambda m: '<script type="module">' + bundle_module(m.group(1)) + '</script>',
                      html, flags=re.S)
        left = re.findall(r'(?:src|href)="(?!data:|#|https?:)[^"]+"|url\((?!data:|#)[^)]+\)|from\s*"\.', html)
        if left:
            sys.exit(f'{page.name}: external references left: {left[:5]}')
        (OUT / page.name).write_text(html)
        print(f'{page.name:32s} {len(html) / 1e6:5.2f} MB')


if __name__ == '__main__':
    main()
