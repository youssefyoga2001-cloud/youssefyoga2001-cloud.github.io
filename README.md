# Youssef Mohamed — Portfolio

React + TypeScript + Vite + Tailwind CSS v4.

```bash
npm run dev
```

Node is installed at `C:\Program Files\nodejs` but is not on PATH in every shell. If
`npm` is not found, prefix your session with:

```bash
$env:PATH = "$env:ProgramFiles\nodejs;$env:PATH"
```

## Editing content

All copy lives in `src/content.ts` — your name, email, nav links, categories, project
titles, years, and the services list. The hero greeting and pill labels are in
`src/components/Hero.tsx`.

## Structure

Work is grouped into categories (`CATEGORIES` in `src/content.ts`). The home page shows
one card per category; clicking it opens that category page.

Category pages are hash routes — `#/else`, `#/jyc`, `#/self-projects`. Hash routing
rather than real paths because it needs no server-side rewrite, so it behaves the same on
Vercel, GitHub Pages, `vite preview` and under any base sub-path. A leading slash is what
separates a route from a plain anchor, which is why `#projects` and `#about` still scroll
instead of routing. See `src/hooks/useHashRoute.ts`.

To add a category, append to `CATEGORIES` with a unique `slug`. To add a clip, append to
its `projects` array. A clip shot vertical needs `orientation: 'portrait'` — without it
the shared `object-cover` crops 9:16 footage into a 16:9 letterbox and throws away most
of the frame. Category pages lay tiles out with CSS columns rather than a grid, so mixed
aspect ratios keep their own shape instead of being stretched to the tallest tile in the
row.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and publishes to
GitHub Pages. The repo's **Settings → Pages → Source** must be set to **GitHub Actions**
(not "Deploy from a branch"), otherwise the workflow publishes but nothing serves.

Asset URLs go through `asset()` in `src/content.ts`, which prefixes
`import.meta.env.BASE_URL`. The workflow feeds Vite a `BASE_PATH` from
`actions/configure-pages`, so the same build works at a domain root or under a project
sub-path. Never hardcode a leading `/` on a public-folder path — it breaks sub-path
deploys.

## Videos

Videos are served from `public/videos/` and are committed to the repo (~268 MB total,
28 clips). `Hero.mp4` is the scrubbable background; the rest back the category pages.

**Filenames are case-sensitive.** Vite's static serving does exact matching even on
Windows, and a case mismatch does not 404 — it silently falls through to `index.html`,
so the browser gets HTML and fails with `DEMUXER_ERROR_COULD_NOT_OPEN`. If a video stops
rendering, check the case first.

Each file should stay well under GitHub's 100 MB hard limit.

### Every video must be faststart

**Always export or remux with `-movflags +faststart`.** Without it the `moov` atom sits at
the end of the file and the browser cannot decode a frame until it has hunted that index
down — over HTTP it generally pulls the whole file first. Measured on the live site, a
9 MB clip took **over 20 seconds** just to report its duration; after remuxing, 1.4 s to
being playable. Same bytes, same picture — only the atom order changed.

To fix a file after the fact (stream copy, lossless, seconds to run):

```bash
ffmpeg -i input.mp4 -c copy -movflags +faststart output.mp4
```

Verify with: the first 2 KB of the file should contain the string `moov`.

### Posters

Every clip has a committed `<name>.jpg` beside it, and tiles render that image rather than
a `<video>`. A tile only attaches a video source once it nears the viewport, so loading a
page costs posters rather than a wall of multi-megabyte videos. To regenerate one, use the
`posterAt` fraction recorded in `src/content.ts`:

```bash
ffmpeg -ss <posterAt * duration> -i input.mp4 -frames:v 1 -vf "scale=1280:-2" -q:v 4 poster.jpg
```

To re-compress a clip from a master:

```bash
ffmpeg -i input.mp4 \
  -vf "scale='min(1920,iw)':'min(1920,ih)':force_original_aspect_ratio=decrease:flags=lanczos,scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p" \
  -c:v libx264 -preset slow -crf 23 -profile:v high \
  -c:a aac -b:a 128k -movflags +faststart output.mp4
```

That scale expression caps the long side at 1920 without ever upscaling a smaller source,
and works for portrait and landscape alike.

**Encode to H.264, never HEVC.** Several masters arrived as HEVC/H.265, which Firefox
cannot decode at all and Chromium only plays conditionally — so a stream copy is not
enough for those, they need a real re-encode. `-profile:v high` with `format=yuv420p`
also rules out the 10-bit pixel formats that break playback in the same quiet way.

Each project takes an optional `posterAt` (0–1) in `src/content.ts` recording which point
in the clip its committed poster was taken from, so the same frame can be regenerated.
The client clips were all cut at the midpoint; O3 Sigma and Kowens are set to `0.6` and
Sprite to `0.55` because earlier frames are too dark to read as thumbnails.

## Notes

- `npm run lint` fails in this environment: Windows Application Control blocks oxlint's
  native binary. Not a code issue.
- The hero video scrubs with horizontal mouse movement. On touch devices (no fine
  pointer) and under `prefers-reduced-motion` it falls back to muted loop playback.
