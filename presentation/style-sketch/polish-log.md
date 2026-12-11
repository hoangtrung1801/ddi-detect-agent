# Polish log (sketch round 1)

- Dir 1 cover: the capsule was oversized and the tinted half rendered purple. I shrank and re-tinted it, made the inner nodes smaller with more glow, and fixed the subtitle that collided with the capsule.
- Dir 1 agent slide: the molecule atoms were too large and crowded, so I zoomed out. I added a lead line in the empty top-right and fixed an orphaned last word in card 04.
- Dir 2 cover: the network overlapped the title and two labels collided. I shrank the network, made the title smaller, and added label collision skipping.
- Dir 2 agent slide: the pipeline rendered tiny (wrong camera span), and then the end spheres stretched (lens distortion). I moved to a narrow FOV with a longer distance.
- Dir 3 cover: the third chip ran under the screenshot, so I narrowed the chip row to wrap earlier.
- Not run: `design_lint.py` checks, which need Python playwright (not installed here). I checked each screenshot by eye instead.
