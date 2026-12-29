# Jashith Narang · portfolio

A single-page developer portfolio with a prehistoric theme: a procedurally built, animated 3D
dinosaur scene in the hero (three.js via React Three Fiber), and sections for About, Skills,
Projects, Experience, Certificates and Contact. Built with Vite + React + TypeScript and
framer-motion. No Tailwind, no CMS: all content lives in three JSON files.

![Hero](docs/screenshot-hero.png)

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

`src/scene/` builds the whole landscape from primitives: terrain (`Terrain.tsx`), trees,
ferns, rocks and bones (`Flora.tsx`), the walking T. rex (`Dino.tsx`), a distant sauropod and
circling pterosaurs (`Critters.tsx`), the volcano with smoke and embers plus fireflies
(`Volcano.tsx`) and the parallax camera (`CameraRig.tsx`). There are no downloaded models
(see `CREDITS.md`).

- The scene is lazy-loaded, so the first paint is the plain page with a CSS/SVG "still" version
  of the landscape. The same still version is used when WebGL is unavailable or the scene
  throws.
- `prefers-reduced-motion` turns off the walk cycle, the camera parallax and the UI motion;
  the scene renders one still frame.
- Rendering pauses when the hero scrolls out of view.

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
