#!/usr/bin/env python3
"""Build self-contained copies of every slide: CSS, fonts, images and JS inlined.

    python3 tools/inline_slides.py [ESBUILD]

Reads deck/slides/*.html and writes deck/slides-standalone/*.html. Each output
file has no external references, so it opens straight from disk (file://).
- deck.css (+ fonts.css) becomes a <style>; the woff2 fonts become data: URIs.
- <img src="../assets/..."> becomes a data: URI.
- <script type="module"> importing ../vendor/glass.js is bundled with esbuild
  (three.js included, minified) into one inline module with no imports.
- A fit-to-frame scaler: the 1920x1080 slide is scaled and centred to fill any
  window or embed frame (e.g. Canva's HTML import), letterboxed in the slide's
  own background colour. At exactly 1920x1080 the scale is 1, so nothing moves.
  It waits for window.__ready because slides 3-4 place labels from
  getBoundingClientRect, which a transform applied earlier would distort.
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


FIT_CSS = """
html { width: 100vw; height: 100vh; overflow: hidden; background: #07152f; }
html:has(body.light) { background: #e9eef7; }
body { transform-origin: 0 0; }
"""
FIT_JS = """<script>
(function () {
  function fit() {
    var s = Math.min(innerWidth / 1920, innerHeight / 1080);
    var x = (innerWidth - 1920 * s) / 2, y = (innerHeight - 1080 * s) / 2;
    document.body.style.transform = (s === 1 && !x && !y) ? "" : "translate(" + x + "px," + y + "px) scale(" + s + ")";
  }
  var t0 = Date.now();
  (function wait() {
    if (window.__ready || Date.now() - t0 > 6000) { fit(); addEventListener("resize", fit); }
    else requestAnimationFrame(wait);
  })();
})();
</script>"""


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
    style = '<style>\n' + css_bundle() + FIT_CSS + '</style>'
    for page in sorted(SRC.glob('*.html')):
        html = page.read_text()
        html = re.sub(r'<link rel="stylesheet" href="\.\./vendor/deck\.css">', lambda m: style, html)
        html = re.sub(r'(<img\b[^>]*\bsrc=")(\.\./[^"]+)(")',
                      lambda m: m.group(1) + data_uri((SRC / m.group(2)).resolve()) + m.group(3), html)
        html = re.sub(r'<script type="module">(.*?)</script>',
                      lambda m: '<script type="module">' + bundle_module(m.group(1)) + '</script>',
                      html, flags=re.S)
        html = html.replace('</body>', FIT_JS + '\n</body>', 1)
        left = re.findall(r'(?:src|href)="(?!data:|#|https?:)[^"]+"|url\((?!data:|#)[^)]+\)|from\s*"\.', html)
        if left:
            sys.exit(f'{page.name}: external references left: {left[:5]}')
        (OUT / page.name).write_text(html)
        print(f'{page.name:32s} {len(html) / 1e6:5.2f} MB')


if __name__ == '__main__':
    main()
