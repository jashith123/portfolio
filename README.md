# Jashith Narang · portfolio

A single-page developer portfolio with a prehistoric theme: a photoreal 3D valley in the hero
(three.js via React Three Fiber) where a slow camera tour visits one dinosaur per project, plus
a free "Explore in 3D" camera, and sections for About, Skills, Projects, Experience, Certificates
and Contact. Built with Vite + React + TypeScript and framer-motion. No Tailwind, no CMS: all
content lives in three JSON files.

![Hero](docs/screenshot-hero.jpg)

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

Node 20 or newer (built with Node 24).

## Update the content

Everything the site shows comes from `content/`:

| File | What it holds |
|---|---|
| `content/profile.json` | name, title, pitch, about paragraphs, education, skill groups, experience |
| `content/projects.json` | one entry per project: name, tagline, description, highlights, stack, `repo`, `live`, screenshots |
| `content/certificates.json` | title, issuer, date, detail, image |

Images referenced from the JSON live in `public/screenshots/` and `public/certificates/`
(WebP, kept small). The resume is `public/resume.pdf`; replace the file to update it.
`CONTENT.md` records where every fact came from and lists the open **TODO** items.

Projects with `"featured": true` get the large side-by-side cards at the top of the Projects
section; the rest go in the grid. `era` and `dino` are just decorative labels.

## The 3D scene

`src/scene/` is the 3D hero:

- `Sky.tsx` projects an 8K photo of a Poly Haven jungle clearing (`public/hdri/lush_dirt_path_8k.jpg`)
  onto a dome with a flattened floor, so the photo's own clearing sits under the animals and stays
  sharp; the 2K HDR of the same spot lights everything (`Environment`).
- The landing view sits on the T. rex's own axis, a few metres from its snout with the head on the
  right half of the screen (portrait screens get their own framing via `Station.narrow`).
- `Ground.tsx` is a scanned sandy-gravel plane that receives the shadows; `Plants.tsx` scatters
  scanned ferns and shrubs, keeping clear of the animals and camera spots.
- `Cast.tsx` loads the four Grab3D dinosaurs (`public/models/`, Draco-compressed with WebP
  textures), tinted towards a film palette. They do not have rigs; they only breathe. Each one
  has an invisible click box: hovering shows its project, clicking opens that tour station. `Pteranodons.tsx` flies three rigged
  pteranodons in slow circles.
- `tour.ts` is the data: where each animal stands and the camera framing of every station
  (overview, then T. rex → SwiftRide, Triceratops → CivicX, Velociraptor → Local RAG,
  Brachiosaurus → Disease Prediction). `CameraRig.tsx` eases between stations, pushes in slowly,
  and hands over to OrbitControls in explore mode (drag, scroll, W A S D, Esc).
- `Effects.tsx` is the film finish: depth of field focused on the current station, bloom, ACES
  tone mapping, grain, vignette, SMAA.
- Assets total about 40 MB on first load (4K skin textures, 8K sky); a progress bar shows in the corner and the canvas
  fades in over the CSS/SVG still once everything is in. Sources and licences: `CREDITS.md`.
  Raw downloads live in `assets-src/` (not committed); `npx gltf-transform optimize` produced
  the files in `public/models/`.

- The scene is lazy-loaded, so the first paint is the plain page with the still version of the
  landscape. The same still is used when WebGL is unavailable or the scene throws.
- `prefers-reduced-motion` turns off the breathing, the camera drift and the UI motion.
- Rendering pauses when the hero scrolls out of view (unless explore mode is on).

## Deploy

**Vercel**: import the repository, framework preset "Vite", build command `npm run build`,
output directory `dist`. Nothing else to configure.

**GitHub Pages**: if the site will be served from `https://<user>.github.io/<repo>/`, set
`base: '/<repo>/'` in `vite.config.ts` and change the absolute asset paths in the JSON files
(`/screenshots/...`, `/resume.pdf`) to the same prefix. Then build and publish `dist/` (for
example with the `gh-pages` package or a Pages workflow that uploads `dist`). A custom domain
or a `<user>.github.io` repository needs no `base` change.

## Project layout

```
content/          profile.json, projects.json, certificates.json
public/           resume.pdf, favicon.svg, screenshots/, certificates/
src/
  components/     Nav, Hero, About, Skills, Projects, Experience, Certificates, Contact, Section, Icons
  scene/          the three.js landscape and dinosaurs
  styles.css      all styling (CSS variables at the top)
  content.ts      typed access to the JSON files
docs/             screenshots used in this README
CONTENT.md        facts, sources and TODOs
CREDITS.md        licences
```
