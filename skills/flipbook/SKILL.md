---
name: flipbook
description: >-
  Builds flipbook animations and videos in code: a paper pad held by a thumb, pages that bend and fly in perspective,
  and a new pencil drawing on each page, with page numbers, trembling lines, coloured pencil and the flutter of the
  paper, exported as MP4 (vertical 9:16 or any size). Use when something should look like a flipbook, flip book,
  thumb cinema or pencil animation on paper, or when the user asks for folioscopio. Not for page-turning PDF viewers,
  comics, or whiteboard videos.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Flipbook

A flipbook is **a small drawing and a big idea**. The charm is that somebody drew it page by page. `assets/flip.js` has the pad and the pencil, `assets/stage.js` the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **One hero, one line of ground.** The page is small, so three things are a crowd.
2. **The outline tells everything.** If the pose is not clear as a black shape, change the pose.
3. **Exaggerate.** Squash when it lands, stretch when it jumps, wait before it falls.
4. **Pencil first.** Use colour for one thing, the one that matters.
5. **The page is part of the story.** Fall off it, sit on its edge, lift it.
6. **Leave the bottom right corner free** for the thumb and the number.
7. **Twelve pages per second,** and something moves on all of them.

## Steps

1. **Write the story in five beats,** with one surprise that uses the paper.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the drawings, the words and the signature.
3. **Draw the hero round (0, 0),** with its feet on the ground, and make a function of it with its pose as options.
4. **Write `draw(t)`,** one block for each beat. It draws one page: the pad does the rest.
5. **Use `pad`** for the cover at the start and for a page that turns at the end.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/seed.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **A run has six drawings,** two steps in half a second.
- **Before a jump, down. Before a fall, still.** Half a second without moving is a joke.
- **Speed is three lines** behind the hero, and an impact is five around it.
- **The world moves** and the hero stays near the middle of the page.
- **The camera never moves.** The pad is on a desk.

## Before rendering

- [ ] Each beat is understood without words.
- [ ] The hero is at least a quarter of the page tall.
- [ ] Nothing important is under the thumb or in the top 60 units, where pages fly.
- [ ] There is one colour before the last page, or two.
- [ ] For vertical social video: the signature is in the upper half of the page.

## Do not

- Use thin lines. Under 4 they are lost on a phone.
- Fill large areas. Shade with `hatch`, and leave paper.
- Change to another scene without a reason. In a flipbook things become other things.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
