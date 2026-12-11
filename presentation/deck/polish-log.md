# Polish log

Every slide was screenshotted at 1920×1080 (Chromium, swiftshader WebGL) and re-checked after each fix.

| Slide | Issue found | Fix |
|---|---|---|
| 02 Story | Third beat didn't say why both readings matter | Added "Cả hai đều có thể gây hại, dù cảnh báo hoàn toàn đúng." |
| 03 Two-way | M-labels collided with the beads; band text wrapped | Labels placed from rendered station positions; spread 25; "turn" label moved to top 606; band copy shortened |
| 04 Direction 1 | "~11 giây" wrapped onto two lines | `white-space: nowrap` on the stat |
| 05 Direction 2 | Doubled quote marks on E1; screenshot crops cut UI mid-panel; plan chip overlapped cards and was offset (chip inherited the wrapper's `.plan` absolute rule) | Fixed quotes; full fig9/fig10 at 640px; card height 282; wrapper renamed `.planwrap` |
| 06 Inside | Gap above the rules list | Rules moved to top 620 |
| 07 Survey | 97,44% overflowed the card | Number at 128px |
| 08 Next | Empty space in the roadmap panel | Panel height 500, items re-spaced |
| 09 Closing | Subtitle collided with the QR | Subtitle at top 560 / width 900, QR at top 690 |
| 3D (all) | ACES tone mapping pushed saturated blues to violet | Desaturated glass colours / attenuation (capsule, network core, unit chart) |

Known, accepted: design hook flags low contrast on dark gradients (false positive: text sits on the solid navy) and the radial halo (intentional, matches the reference glow).

Final check: PDF export rasterized and inspected, all 9 pages include the WebGL renders.

## Round 3 (10 slides)

| Slide | Issue found | Fix |
|---|---|---|
| 02 Story | New grandma story; dashed-circle symptom icon read as a loading spinner; headings and warning text broke on a single word | Concentric-ring "dizziness" mark; `text-wrap: balance` on headings and warning; tighter prescription rows so the last line clears the panel |
| 03 Two-way | Direction 2 drawn as hollow "planned" shells with spec chip | Both rows solid pipelines; chips replaced by each direction's question |
| 05 Direction 1 | Title wrapped awkwardly once "ứng dụng thật" was removed | Two-line title "Chiều 1 / Cảnh báo có nguồn"; sub, stats and note moved down |
| 08 Limits & roadmap | New slide; slack under both lists | List gaps 36px |
| 09 Meaning | Molecule clipped at canvas edge; dark atoms rendered violet; card titles orphaned a word | Wider canvas, z 17, tilt 0.08; capsule-matched glass tint; balanced headings; cards 380px |

## Round 4 (10 + 2 backup)

| Slide | Issue found | Fix |
|---|---|---|
| 01 Cover | One-line MEDLENS pushed the capsule into the event text and out of the card | Capsule canvas moved right and scaled down (z 11.6) |
| 02 Story | First illustration: raised arm read as a wing; drawing sat high leaving a gap; beats unevenly spaced | Elbowed arm with cuff; drawing shifted down 44px; beats re-spaced, thread shortened |
| 03 Two-way | New M2 label wrapped onto the divider | Row 1 moved up 14–18px |
| 05 / 06 | Full-page screenshots unreadable at slide size; enlarged fig9/10 exposed the "[TÊN DƯỢC SĨ]" placeholder chip | Cropped to the result / explanation panels (`*-crop.jpg`), shown at ~1060–1090px wide; crops exclude the placeholder row |
| 06 | Step 3 wrapped | Split into 4 short steps |
| 11 Compare | MEDLENS column ran past the last row | Column height matched to rows; cells shortened to one line |
| 12 Architecture | Boxes wrapped and left/right columns had dead space | Columns widened, copy shortened, arrows re-aligned to box centres |
