# DrawSprout

A tablet-first web app that teaches a child to draw, one small step at a time.

<p align="center">
  <img src="docs/screenshots/picker.webp" alt="The picture list on a tablet, a scrolling grid of coloured lesson tiles such as a cat, a dog, a flower, and a cup." width="920">
</p>

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/lesson-step.webp" alt="The cat lesson on step 5 of 9. Earlier lines are dark, and the new curved tail is drawn in red.">
      <br>
      Earlier lines stay dark. The line for this step is red.
    </td>
    <td width="50%">
      <img src="docs/screenshots/colour.webp" alt="The last colouring step of the cat. The fur is filled, and the inner ears and nose are the part still to colour.">
      <br>
      Colour comes last. The example fills in, and the child still picks the colour.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/photo.webp" alt="The photo screen, with buttons to choose a photo of an object or animal the app can already draw.">
      <br>
      A photo of something already in the list opens that lesson.
    </td>
    <td width="50%">
      <img src="docs/screenshots/phone.webp" alt="The same picture list on a phone, stacked in one column under the heading Mau gambar apa hari ini." width="280">
      <br>
      On a phone the list is one column. A tablet is still the comfortable size.
    </td>
  </tr>
</table>

This repository has ten hand-authored lessons: "Kucing Duduk" (a sitting
cat), "Bunga Ceria" (a smiling flower), "Ikan Lucu" (a cheerful fish),
"Matahari Ceria" (a smiling sun), "Pohon Apel" (an apple tree), "Bola
Basket" (a basketball: circle, curved seams, then orange), "Rumah" (walls,
roof, door, and window), "Mobil" (body, cabin, window, and two wheels),
"Kupu-kupu" (body, four wings, and antennae), and "Bintang" (a smiling
five-point star). Each can be played from the first line to a saved PNG,
with autosave and resume and an export containing only the child's drawing.
The picture list is a scrolling grid. It shows those lessons together with
every finished category lesson, and it stays readable on a tablet and on a
phone.

- Product requirements: [`docs/PRD_Aplikasi_Belajar_Menggambar_Anak.md`](docs/PRD_Aplikasi_Belajar_Menggambar_Anak.md)
- Requirement and acceptance-test mapping: [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md)
- Technical choices and assumptions: [`docs/DECISIONS.md`](docs/DECISIONS.md)
- Real-device checklist for the two pilot tablets, written in Indonesian for the parent running the session: [`docs/DEVICE_TEST_CHECKLIST.md`](docs/DEVICE_TEST_CHECKLIST.md). Blank result sheets go in [`docs/device-results/`](docs/device-results/TEMPLATE.md).

## What works today

- A picture-choosing screen ("Mau gambar apa hari ini?") listing each picture
  with its finished preview. Choosing a picture opens it straight away and
  reopens that picture's latest saved drawing; leaving a drawing returns to the
  screen without waiting on storage. Changing a tool or mode while the drawing
  opens keeps the saved strokes, and an empty session cannot replace them.
  Karyaku, on the same screen, lists saved drawings (thumbnail without guides,
  lesson name, date). Open one to continue or view it, save a PNG, or delete
  it after a confirmation.
- Canvas drawing with Pointer Events, pen / brush / eraser, undo and redo.
  On the last step, *Gambar bebas* (in the help sheet, and on the finish
  screen) continues with no canvas guide. Pen, brush, eraser, and colours
  stay available. In that same help sheet, *Ulangi langkah ini* clears only
  the current step and can be undone, and *Mulai ulang* asks before starting
  the picture over. The dock does not grow.
- A full-bleed drawing screen. The paper fills the stage, and the tools, the
  brush-size slider, and the step card float at the edges instead of taking a
  column beside it. The dock chip is a ? named *Bantuan* and opens the help
  sheet. The colour circle opens the colours.
  On a phone the step card starts folded, and the slider and tools sit in the
  space under the paper.
- Brush size is a vertical slider labelled *Ukuran kuas*. A dot above it
  shows the current size and colour, with a thick mark at the large end and
  a thin mark at the small end. The active colour is a circle that opens a
  small palette and the last few colours. Each step still starts with its own
  tool, width, and colour, and *Ikuti panduan* returns to the guide colour.
- Two-finger tap undoes and three-finger tap redoes, as well as the buttons.
  In finger mode that gesture throws away the stroke that was just starting, so
  it does not leave a dot or a line. In pencil mode the fingers can gesture
  while a stylus stroke continues.
- Pinch to zoom and two-finger drag to pan, with no rotation. *Sesuai layar*
  (a magnifying glass) appears once the paper is zoomed and fits it again.
  *Layar penuh* stays the corner-bracket control. Strokes stay in the 1000×750
  lesson space. Export does not include the zoom.
- The step reference (instruction and progress dots) sits at the top of the
  drawing screen, so a hand resting on the lower part does not cover it. The
  target picture is separate: a 200×150 card at the top-left on a landscape
  tablet, and a thumbnail on a portrait tablet or a phone. A tap on either
  opens a large preview. *Lanjut*
  and *Kembali* stay on the bottom
  edge, with *Lanjut* the large button. On a phone the reference starts
  folded. Finishing a lesson plays a small decoration, which stays still when
  the system asks for less motion.
- With the eraser chosen, *Hapus semua* clears the whole drawing, but only
  after asking "Mau mulai dengan gambar kosong?". *Batalkan* brings the
  drawing back while the canvas is still empty. The clear lasts for the open
  session only: it is not saved, so reopening the app restores the last saved
  drawing.
- **Pencil mode** (stylus only) and **finger mode**, switchable at any time
  from *Jari* and *Pensil* on the toolbar, without losing the drawing and
  without opening help.
- Continuing a saved drawing shows a small toast for about 3 seconds. Drawing
  is not blocked. *Mulai ulang* on the toast starts that picture over. On a
  phone the sheet sits between the step card and the tools, and the toast
  sits below the tools, above *Lanjut*.
- In finger mode, a touch in the outer 28px of the screen does not start a
  stroke, and a very large reported contact is ignored. The paper stays inset
  from the side edges (8px on a portrait phone, 28px otherwise). Opening a
  picture asks the browser to go fullscreen, and *Layar penuh* asks again. A
  stroke does not. If the screen changes size during a stroke, that stroke is
  dropped. An installed copy uses standalone display so a Play Trusted Web
  Activity can verify the site. None of this disables Android's own edge gestures
  (back, home, recents, the notification shade). See D-57.
- Three assistance levels: dashed guides always visible, guides that fade after
  3/5/10 seconds, or example-in-the-panel only — plus a "show the hint" button
  that is always available.
- Tool, colour and pen width prepared per step — each step starts with its own
  tool — with a free colour choice that sticks until the child asks for the
  guide colour back.
- A colouring phase with an **optional** boundary assist the child can switch
  off. The example panel builds up colour across steps: fur appears brown first
  while the inner ears and nose stay blank; the next step adds pink to those
  parts. An outline marks only the current step's regions. These colours are
  suggestions — the child can still pick another colour.
- Autosave and resume through IndexedDB, per picture.
- After finishing, *Gambar lagi* asks whether to keep the current drawing or
  clear it and start again from the first step.
- PNG export of the artwork alone — no guides, no example illustration.
- A phone layout for about 360–430px portrait and for phone landscape. Tablet
  landscape is still the layout the screens were designed around. The first
  phone visit says DrawSprout is most comfortable on a tablet. *Mengerti*
  remembers that on the device, not in the saved drawing. The column
  measurements in [`docs/TABLET_LAYOUT_FIT.md`](docs/TABLET_LAYOUT_FIT.md) are
  from the layout before the full-bleed drawing screen.
- In a production build, a service worker stores the app shell and every bundled
  lesson. The picture-choosing screen says *Bisa dibuka tanpa internet* only
  after that cache has been stored and each file's checksum matches. The dev
  server does not install the worker.
- A newer version waits. On the picture-choosing screen it asks, in Indonesian,
  whether to load it. It does not ask, and does not reload, while a drawing is
  open or while a save from that drawing is still finishing. The worker never
  opens IndexedDB, so an update does not delete saved drawings.

## What does not work yet

- **Offline cold launch is not confirmed on a tablet.** The production build
  does precache the shell, and a headless Chrome simulation on the development
  machine could open the cat lesson with the network off after one online visit
  (see the plan, section 7). That is not acceptance test AT-19: it was not an
  installed Home Screen icon, not Safari on iPad, and not Chrome on an Android
  tablet. `npm run dev` does not install the service worker.
- Photo-to-lesson is a beta spike, not a finished photo MVP. It stays hidden
  until a parent opens `?beta=foto`. The 30-photo go/no-go has not been run
  and is not claimed. No accounts and no cloud sync. See [Photo beta](#photo-beta-spike).
- No automatic "step finished" detection — the child presses *Lanjut*.
- No project backup file or audio.
- No migration of a drawing saved under an older lesson or storage schema. A
  changed lesson still starts a new session. That is the rest of FR-25.

See [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) §6 for the full
follow-up list.

## Requirements

- Node.js 22.12+ (developed on 22.22). Vite 7 would also accept 20.19+, but
  Vitest 5 requires 22.12 or newer, so the test suite sets the floor.
- npm 10+

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

The dev server prints a `Local:` and a `Network:` URL. Use the **Network** URL to
open the app on a tablet on the same Wi-Fi — that is the only way to try the
drawing experience as intended.

Production build and a local preview of it:

```bash
npm run build
npm run preview
```

The build output lands in `dist/` and is a static site; any static host will
serve the shell. `npm run dev` does not serve `POST /api/photo-lesson`.

## Photo beta (spike)

Off by default. Open the site with `?beta=foto` (for example
`https://drawsprout.erriccjs.cloud/?beta=foto`). That sets a flag in
`sessionStorage` for the tab, not in the drawing database. `?beta=off` clears
it. The picture list then shows *Buat dari foto* and a *Dari foto* section.
Children do not see that entry until the flag is on.

This is not a finished photo MVP. If the 30-photo evaluation has not passed,
the photo feature stays a spike. Nothing in this repository claims that pass.

The button calls `POST /api/photo-lesson` on the Worker. After a production
build, local API development is:

```bash
npm run build
npx wrangler dev
```

Put the key in `.dev.vars` (gitignored) as `OPENAI_API_KEY=...`, or set the
production secret:

```bash
npx wrangler secret put OPENAI_API_KEY
```

The Replicate secret's name is `REPLICATE_API_KEY`. A local `.dev.vars` or
the eval harness may still set `REPLICATE_API_TOKEN`; that name is used only
when `REPLICATE_API_KEY` is absent (D-69).

```bash
npx wrangler secret put REPLICATE_API_KEY
```

The build does not read either secret. Workers Builds can succeed without
them. The route then returns a clear error that the key is missing. Optional
Worker vars, not secrets: `IMAGE_PROVIDER` (`openai` by default, or
`replicate`), `OPENAI_IMAGE_MODEL` (`gpt-image-2`, `gpt-image-1.5`,
`gpt-image-1`, or `gpt-image-1-mini`; default `gpt-image-1.5`),
`OPENAI_TEXT_MODEL` (default `gpt-4.1-mini`), and `REPLICATE_IMAGE_MODEL`
(default `black-forest-labs/flux-kontext-pro`). Default and *Lebih mirip foto*
send `quality=medium` on OpenAI. *Lebih sederhana* stays on `gpt-image-1.5` at
`quality=low` and ignores `OPENAI_IMAGE_MODEL` (D-67). Set
`OPENAI_IMAGE_MODEL=gpt-image-1-mini` only for a default or faithful job.

`POST /api/doodle` is the separate *Doodle dari foto* path. It turns one photo
into a line drawing and builds the steps in the browser; it does not use
OpenAI. `DOODLE_MODEL` (default `black-forest-labs/flux-kontext-pro`) chooses
the model, and any `owner/name` id is accepted so two can be compared without a
deploy. The photo goes under `input_image` for the kontext editors,
`input_images` for the rest of the flux-2 line, and `images` for
flux-2-klein. The request asks for `match_input_image`, because the colour
step reads the photo at the drawing's own coordinates (D-84). Replicate's
listed price is $0.04 per output image for flux-kontext-pro, against about
$0.0015 a run for flux-2-klein-4b.

The step builder can be judged apart from the model, with no key and no
network:

```
npm run doodle-eval -- <line-art.png> [photo.png]
```

Colour regions are the areas the drawing encloses, taken from the photo
through the same flat colouring the photo pipeline uses, at most six (D-87).

It prints the steps and writes `<line-art>-steps.svg` beside the input: the
drawing on the left, and on the right every guide path coloured by step, drawn
over the same picture at the same `fitPhoto` placement the trace layer uses
(D-86). A guide that does not sit on the drawing there will not sit on it in
the app. Any line drawing works as input.
A photo makes a faithful simplified line drawing, then a flat colouring of
that drawing at `quality=low`, then up to eight low-quality erases that remove
one planned part at a time (D-74, D-75, D-76, D-77, D-78, D-79, D-80). The line
drawing keeps this photo's pose and framing, both ways, and it draws only the
subject: no table, surface items, people, leashes, props, or a branch that is
not in the photo. A vision plan of this photo only orders the parts from one
big shape down to the small details. The lesson is those erase stages. Stroke
assignment is used only when an erase cannot be checked. Step 1 is a light grey
dashed circle or oval at about 90% of the main mass, centered on that box.
The real outline is the next step, and the guide is gone after that. Each later
step adds one part, and the reference draws those new lines in red. A faint
guide, such as a centre cross, is optional and is left out of the finished ink.
Colour is last: one flat colour per region, named by the smallest planned part
that contains the region's centroid. A white area is not a colour step.
Drawing steps stay within about eleven. OpenAI stays the default image model.
The earlier part-by-part builder is still covered by the regression tests (D-76).

### Evaluation

On a machine with the key, Node.js 20.16 or newer (`CompressionStream`; this
repo's tests still need 22.12+), after `npm install`:

```bash
OPENAI_API_KEY=... npm run photo-eval -- <photo-directory> --out photo-eval-out-v14
REPLICATE_API_KEY=... npm run photo-eval -- <photo-directory> --provider replicate --model black-forest-labs/flux-kontext-pro
OPENAI_API_KEY=... REPLICATE_API_KEY=... npm run photo-eval -- <photo-directory> --compare
OPENAI_API_KEY=... npm run photo-eval -- <photo-directory> --steps both --out photo-eval-out-v14-steps
```

`<photo-directory>` is a folder of JPEG or PNG photos. The command writes
`photo-eval-out/` (or `PHOTO_EVAL_OUT`, or `--out <directory>`): a contact
sheet HTML and PNG (photo, illustration, then each cumulative step), per-photo
time, token counts, list-price `costUsd`, and `rubric.csv`. It prints
`claimedPass: false` and does not mean the gate passed. A thrown error prints
`photo-eval failed:` and exits non-zero. Fill the CSV (scores 1–5, and `ya`
in `cacat_struktur` for a critical structure error) and recompute without
calling the API:

```bash
npm run photo-eval -- --score photo-eval-out/rubric.csv
```

`costUsd` uses OpenAI list prices for an OpenAI image model and the text
model (D-67), or $0.04 per image for `flux-kontext-pro`, including a
regeneration (D-69, D-71). `OPENAI_IMAGE_USD` or `REPLICATE_IMAGE_USD`, if you
set it to a number, replaces that figure; `listCostUsd` in `metrics.json`
stays the computed one. Metrics include `regenerated` when the line drawing was requested again
after the first pair. The harness writes `illustrations/<photo>-line.png` and
`illustrations/<photo>-colour.png`. Optional `PHOTO_EVAL_VARIANT` is
`default`, `faithful`, or `simple`. `--compare` runs OpenAI and Kontext on
one contact sheet and stops if either provider fails. `flux-1.1-pro` is
unsuitable (it returns near-photos) and is not part of compare. Kontext uses
its own short prompt and retries HTTP 429. The idempotency key for this
revision ends in `v14`, so a rerun after the lesson-step change is a
new paid job. Compare it with a v13 sheet by writing v14 to its own `--out`
directory. The default is `--steps reverse`: one low-quality erase per planned
part, at most eight edits including one retry. `--steps strokes` assigns the
line drawing's strokes, and `--steps both` puts the reverse lesson first and
the stroke lesson beside it. Each row in `metrics.json`
includes `reviewReasons`, and a reverse run also includes `reverseCalls` and
`reverseUsd`. `costUsd` is the whole job.
`REPLICATE_API_TOKEN` is read only when `REPLICATE_API_KEY` is unset.

CC0 samples, with credits, are in `scripts/photo-eval/samples/` (`LICENSES.md`).
Running them does not pass the gate.

## Deploy

Production is the Cloudflare Worker `drawsprout`, on the custom domain
`drawsprout.erriccjs.cloud`. [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)
runs two commands from the repository root, on `main`:

```bash
npm run build
npx wrangler deploy
```

`wrangler.jsonc` is the deploy. It uploads `./dist` as static assets and, for a
path that is not a file, serves `index.html`. `src/worker/index.ts` answers
`/api/*` only (`run_worker_first`). `/sw.js` stays a static file. The Cloudflare
Vite plugin is still not used.
`npx wrangler deploy` uses the Wrangler 4 version locked in `package-lock.json`.
A branch build on Workers Builds runs `npx wrangler preview` instead. That
command needs the empty top-level `previews` object in `wrangler.jsonc`.
Production `wrangler deploy` does not use it.
A project with no Wrangler config is
[auto-configured](https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/)
on deploy, which rewrites `vite.config.ts` and installs the Cloudflare Vite
plugin. That plugin packages assets during the Vite build, before
`drawsproutOffline()` writes `dist/sw.js`, so the uploaded site was missing the
service worker and `/sw.js` was the `index.html` fallback. The committed config
is what stops that.

A request that matches a real file is that file. `/sw.js` is JavaScript because
Wrangler sets `Content-Type` from the `.js` extension; the single-page fallback
does not replace it. `public/_headers` is copied into the build and sends
`Cache-Control: no-cache` for `/sw.js` and `/manifest.webmanifest`, the two
stable URLs that must not be pinned. Hashed files under `/assets/` keep the
platform default.

The custom domain stays on the Worker in the dashboard. This file does not
declare `routes`, so a deploy does not replace it. Check a build without
publishing:

```bash
npm run build
npx wrangler deploy --dry-run
```

## Test

```bash
npm test          # run the suite once
npm run test:watch
npm run lint
npm run typecheck
```

`npm run build` runs the type check before bundling, so a type error fails the
build.

All four run in GitHub Actions on every push to `main` and on every pull
request ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)), each as its
own job so one failure still shows the state of the rest.

### What the tests cover

| Area | File |
| --- | --- |
| Lesson package validation and bundled lessons | `src/lesson-data/validate.test.ts`, `src/lesson-data/index.test.ts` |
| Step navigation, state machine, tool presets, colour preference | `src/lesson-engine/session.test.ts` |
| Undo / redo, redo invalidation, step-scoped history | `src/lesson-engine/history.test.ts` |
| IndexedDB round trip, transaction atomicity, resume | `src/persistence/round-trip.test.ts` |
| Layers, union clipping, live-stroke painting, resize replay | `src/renderer/artwork-surface.test.ts` |
| Export containing artwork only | `src/renderer/export.test.ts` |
| Coordinate mapping across sizes and orientations | `src/renderer/coordinates.test.ts` |
| Pencil / finger input filter | `src/input/pointer-mode.test.ts` |
| Finger-mode edge margin and large-contact filter | `src/input/edge-guard.test.ts` |
| Two-finger and three-finger tap recognition | `src/input/gesture-tracker.test.ts` |
| Zoom and pan mapped back to lesson coordinates | `src/renderer/view.test.ts` |
| The picker, leaving and reopening a picture, resume notices, phone tablet notice | `src/App.test.tsx` |
| The drawing screen at component level, including pinch without a render per move | `src/ui/DrawingPad.test.tsx` |
| Brush size, recent colours, the step card, and the finish decoration | `src/ui/brush-size.test.ts`, `src/ui/color-history.test.ts`, `src/ui/StepPanel.test.tsx`, `src/ui/FinishScreen.test.tsx` |
| Precache manifest, lesson coverage, checksum gate | `src/offline/precache.test.ts`, `src/offline/vite-plugin.test.ts` |
| Service worker registration and the safe update gate | `src/offline/register.test.ts`, `src/offline/update-policy.test.ts`, `src/offline/service-worker.test.ts` |
| The offline-ready line and the update prompt | `src/App.test.tsx`, `src/offline/useOffline.test.tsx` |

### Testing by hand on a tablet

1. `npm run dev`, then open the **Network** URL on the tablet and choose the
   cat picture.
2. Draw step 1 with a finger. Tap *Pensil* on the toolbar and confirm a finger no
   longer draws while the stylus does. Tap *Jari* to switch back.
3. Walk all nine steps with *Lanjut*, colour the cat, press *Selesai ✓*, then
   *Simpan gambar (PNG)* and confirm the saved file has no dashed guides.
4. Close the tab, reopen it, and confirm the drawing and the step come back.

To try the service worker locally, build and preview (the dev server does not
register it):

```bash
npm run build
npm run preview
```

Open the preview URL, wait until the picture-choosing screen says the app can
be opened without internet, then switch the browser offline and load the URL
again. That procedure has been run once in headless Chrome on the development
machine. It has not been run on a tablet.

**What this does not prove.** Apple Pencil behaviour, palm rejection, frame rate
and input latency cannot be judged from a desktop browser, and none of them have
been measured. The same limit applies to how a two-finger tap, a three-finger
tap, and a pinch feel in the hand, and to whether a resting palm is ignored.
Acceptance tests AT-16, AT-17, AT-18, AT-19 and AT-22, plus the
rendering targets in PRD section 13, are open and need a real iPad with an Apple
Pencil and a real Android tablet with an active stylus. The phone layout was
checked the same way, in headless Chrome at phone-sized viewports, not on a
handset. A desktop or headless browser result is not a device test. Nothing in
this repository should be read as one.

## Project layout

The four layers are kept separate so each can evolve — or be replaced — on its
own (PRD section 11).

```
src/
  lesson-data/    Versioned lesson packages and their validator. Plain data:
                  no DOM, no engine, no storage.
  categories/     Hand-authored category lessons, the photo match, and the
                  recolour/mirror step. See docs/CATEGORY_LESSONS.md.
  lesson-engine/  Session reducer and selectors: navigation, state machine,
                  undo/redo, tool presets. Pure; no DOM, no canvas, no storage.
  renderer/       Canvas layers, coordinate mapping, stroke painting, PNG
                  export. Knows geometry and paint, not lessons.
  persistence/    `SessionStore` interface, IndexedDB implementation, in-memory
                  implementation. No IndexedDB type crosses the interface.
  input/          Pointer Events handling and the pencil/finger filter.
  ui/             React components, and the one adapter that translates engine
                  concepts into renderer concepts.
  offline/        Production service worker, precache manifest, and the update
                  gate. Knows lesson ids only so it can tell when the shell
                  cache covers the catalogue. Does not open IndexedDB.
  test/           Fixtures and environment shims.
```

Adding a lesson to the picture list is a data change in `src/lesson-data/`
plus an entry in `BUNDLED_LESSONS`. A photo category is a separate package
under `src/categories/`; how to add one is in
[`docs/CATEGORY_LESSONS.md`](docs/CATEGORY_LESSONS.md).

## A note on language

The interface is in Indonesian; the code and documentation are in English.
