# MEDLENS · 5-minute deck (U-Invent 9)

10 main slides + 2 backup slides (comparison with general AI chatbots, system architecture), 1920×1080, Vietnamese. Script with timings: `../slide-script.md`.

## Present

Slides use ES modules (three.js), so serve over HTTP rather than opening the file directly:

```bash
cd presentation && python3 -m http.server 8765
```

Then open http://localhost:8765/deck/ and press the start button (or click a slide in the grid). Arrow keys / space move between slides, `1`–`9` jump to slides 1–9, Esc returns to the grid.

`MEDLENS-deck.pdf` is a static backup of all 12 slides.

## Structure

- `index.html`: deck shell (manifest of the 12 slides)
- `slides/01-cover.html` … `10-closing.html`: main slides; `11-backup-compare.html`, `12-backup-architecture.html`: backup for Q&A
- `vendor/`: deck.css (tokens + components), glass.js (three.js scenes), fonts, three.js
- `assets/`: report figures (fig2–fig11) and their readable crops (`*-crop.jpg`), QR code for ddi-detect-agent.pages.dev

## Slide độc lập (một file mỗi slide)

`slides-standalone/*.html`: mỗi slide là **một file duy nhất**, đã nhúng CSS, font Montserrat, ảnh và three.js (bundle bằng esbuild). Nhấp đúp là mở, không cần máy chủ hay mạng. Kết quả hiển thị trùng từng điểm ảnh với `slides/`. Mỗi file tự co giãn cho vừa khung chứa (cửa sổ trình duyệt, khung HTML khi nhúng vào Canva…), giữ đúng tỉ lệ 16:9; khung khác tỉ lệ thì có viền cùng màu nền.

`slides/` vẫn là bản gốc để sửa. Sửa xong thì dựng lại:

```bash
npm i --no-save esbuild
python3 tools/inline_slides.py node_modules/.bin/esbuild
```
