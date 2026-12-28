# Flipbook

**A flipbook animation skill for AI agents.** A small paper pad on a desk, a thumb that lets the pages go, and a pencil drawing on each one. Pages bend, fly and pile up behind, lines tremble because each page is drawn again, and there is a number in every corner. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="A thumb flips a paper pad. A pencil robot is born from a dot, runs, jumps cactuses, falls, flies with a red balloon and turns the last page itself"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. The cover opens. A dot falls on a line, and grows something in each bounce until it is a robot. It runs from page to page and jumps over two cactuses. In the second row the line ends, and the robot needs a moment to notice it. It falls, a red balloon saves it, and a bird does not. It lands on the bottom edge of the paper, takes the page with its hands and turns it. The signature is under it.

## Install

```bash
npx skills add costacx/flipbook
```

Or copy `skills/flipbook/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the flipbook skill. Vertical 10-second flipbook for a coffee shop: a pencil bean falls, rolls, is ground, becomes a cup, and the steam writes the name of the shop. Only the cup has colour. No prices.

> Use the flipbook skill. Two people walk from the two sides of the pad, meet in the middle and dance. The last page has their names and the date, which I will give you.

More prompts, and a step-by-step guide, in the [mini manual](skills/flipbook/MANUAL.md).

## What it does

- **A real pad:** spine, staples, cover, a pile that goes down and another that grows.
- **Pages in perspective** that bend, take light and show their back.
- **A pencil with grain,** and coloured pencils for one or two things.
- **A new drawing on each page,** with the small tremble of a hand.
- **A thumb** that holds the pages.
- **Pages that go up by themselves,** with something else under them.
- **Your own colours** for the paper, the cover and the desk.
- **MP4 export** in any size, with the flutter of the paper and a small guitar.

## Frames

| | | |
|---|---|---|
| ![The robot jumps over a cactus on page 39](media/frame-1.jpg) | ![It floats with a red balloon, the only colour until then](media/frame-2.jpg) | ![The signature in coloured pencil, with the robot waving](media/frame-3.jpg) |

## A second example

![Five frames of a flipbook where a seed becomes a flower](media/example-2.jpg)

A very small story: a drop falls on a seed, a flower grows, and a bee comes to see it. The scene is in [`examples/seed.js`](skills/flipbook/examples/seed.js), and the manual explains it.

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/flipbook/scripts/requirements.txt
python3 skills/flipbook/scripts/capture.py skills/flipbook/assets sheet   # contact sheet
python3 skills/flipbook/scripts/capture.py skills/flipbook/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/flipbook/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
