# SizeRight web

A static website version of the SizeRight Android app: resize a photo or signature to exact pixels
under a KB limit, entirely in the browser. Bangla is the main language (`/`), with English under `/en/`.

There are no dependencies and no server code. `node build.mjs` writes the finished site to `dist/`.

## Pages

| Address | What it is |
| --- | --- |
| `/` | Home, with photo, signature and custom size in one tool |
| `/photo-300x300/` | Photo, 300 × 300 px, max 100 KB |
| `/signature-300x80/` | Signature, 300 × 80 px, with 60 KB and 20 KB tabs and custom size; answers the searches seen in Search Console |
| `/teletalk-photo-signature/` | Both sizes, for Teletalk job applications |
| `/bcs-photo-signature/` | BCS (PSC): photo ≤ 300 × 300, 100 KB; signature ≤ 300 × 80, 60 KB |
| `/primary-teacher-photo-signature/` | Primary assistant teacher (DPE): photo 300 × 300, signature 300 × 80 |
| `/ntrca-photo-signature/` | NTRCA teacher recruitment: photo 300 × 300, signature 300 × 80 |
| `/police-photo-signature/` | Bangladesh Police recruitment (Oct 2026 circular): photo 300 × 300, signature 300 × 80 |
| `/army-officer-cadet-photo/` | Army officer cadet (join.army.mil.bd): photo 300 × 300, under 100 KB, no signature |
| `/gst-admission-photo/` | GST university admission (2025–26 notice): photo 300 × 300 JPG, white background, max 100 KB, no signature |
| `/du-admission-photo/` | Dhaka University admission (2025–26): photo 460–480 × 600–620 px, 30–200 KB; made at 470 × 610, padded up to 30 KB if needed |
| `/cu-admission-photo-signature/` | Chittagong University admission (2026–27 Photo Guidelines on admission.cu.ac.bd): photo exactly 500 × 500 up to 200 KB, signature 300 × 80 up to 150 KB |
| `/buet-admission-photo-signature/` | BUET admission (official 2026–27 guidelines): photo 350 × 450 up to 100 KB, signature 300 × 80 up to 20 KB, white background |
| `/ru-admission-photo/` | Rajshahi University admission (2025–26 report; same in 2021, 2022): photo 300 × 400 JPG, white background, max 100 KB, no signature |
| `/nu-admission-photo/` | National University honours admission (2025–26 circular, guideline, applicant manual): photo 120 × 150 JPG, max 50 KB, no signature |
| `/compress-image-kb/` | Compress to KB (keeps pixel size where it can), plus custom size |
| `/resize-image-20kb/`, `-50kb/`, `-100kb/`, `-200kb/` | Compress to KB with that limit filled in (for searches like “resize image to 100kb”), listing the forms here that use it |
| `/about/`, `/privacy/` | About and privacy policy |

Every page also exists in English under `/en/`.

## Files

- `site.config.json`: the site's address, a contact email and the Play Store link.
- `src/content.mjs`: all page text in both languages, and the sizes.
- `src/assets/app.js`: the tool. It ports the app's `FitEngine`, `findBestQuality`, signature
  "Clean paper" (Otsu threshold) and the edge colour clean-up from `EdgeRefine` used by white background.
- `src/assets/encoder-worker.js`: makes the JPG, WEBP and PNG files in a background worker (see below).
- `src/assets/matting-worker.js`: loads the white-background model and runs it in a background
  worker, so the page and its progress bar stay responsive.
- `src/assets/style.css`: styles, with light and dark themes.
- `build.mjs`: turns the content into HTML pages, plus `sitemap.xml` and `robots.txt`.
- `tools/make_images.py`: draws the share image (`src/assets/share.png`, shown when a link is
  posted on Facebook or WhatsApp) and the phone icons, in the app's style. It needs Pillow and the
  fonts from the Android project next to this folder.

## Compression

Compress to KB and Custom size offer JPG, PNG and WEBP, like the app; Photo and Signature are
always JPG. All encoders come from `cdn.jsdelivr.net` (Apache 2.0), and each is fetched only when
its format is first used:

- JPG: MozJPEG (`@jsquash/jpeg` 1.6.0, about 60 KB), which stores the same picture in about a
  quarter less space than the browser's own JPG encoder, so photos are sharper under the same limit.
- WEBP: libwebp (`@jsquash/webp` 1.5.0, about 300 KB).
- PNG: OxiPNG (`@jsquash/oxipng` 2.3.0, about 160 KB), which makes the same lossless file about a
  third smaller. PNG has no quality to lower, so under a limit only the pixel size can change; at an
  exact pixel size it may simply not fit, and the tool says so. Photos over 4 MP skip OxiPNG, which
  would be far too slow.
 On big photos the best
quality is searched on a copy of about 0.5 MP first, then confirmed at full size, so it takes a
few seconds rather than many. If an encoder can't load (offline, say), the tool falls back to the
browser's own encoder for that format.

When the photo may shrink (Compress to KB, or a custom size with no pixels given), it is made a
little smaller rather than going below JPG quality `QUALITY_FLOOR` (45) in `app.js`. On a test
photo at 50 KB this kept more pixels than the old method (786 px wide against 744) with visibly
fewer JPG blocks.

## White background

The website uses MODNet, a portrait matting model (Apache 2.0), run in the browser through
Transformers.js 3.8.1. A matte follows the real outline of hair, ears and clothes, which the app's
simpler person/background mask (ML Kit) does not. Nothing is loaded until a visitor ticks
"White background". Then the browser fetches:

- Transformers.js and its WebAssembly runtime from `cdn.jsdelivr.net`, about 22 MB before
  compression;
- the model, `Xenova/modnet` (`onnx/model_uint8.onnx`, about 6.6 MB), from Hugging Face.

The first use is slow on a weak connection; later uses come from the browser cache. The photo is
still processed on the device. Both sources are constants at the top of
`matting-worker.js` (`TRANSFORMERS_URL`, `MATTING_MODEL`); `EDGE_LOW` / `EDGE_HIGH` in `app.js`
control how much faint edge is kept. A progress bar shows the download percentage the first time,
then a moving bar while the photo is processed. The privacy page names the servers contacted; keep it in step if they change.

It works best on head-and-shoulders photos. On full-body shots, gaps between arms or legs can keep
patches of the old background.

## Slow connections

The encoders and the White background model come from CDNs. If an encoder hasn't downloaded within
10 seconds, that format falls back to the browser's own encoder for the rest of the visit. If the
White background download makes no progress for 30 seconds, it stops with an error asking the
visitor to check their connection and try again (`ENCODER_LOAD_TIMEOUT_MS`, `MATTING_STALL_MS` in
`app.js`).

## Before publishing

1. Set `siteUrl` in `site.config.json` to the real address, for example `https://example.com`
   (no trailing slash). Until it is set, the build leaves out canonical links, the share image
   (Facebook needs its full address) and `sitemap.xml`.
2. Optionally set `contactEmail`; it appears on the About page.
3. Run `node build.mjs`.

## Publishing

The site is live on Cloudflare Pages at https://sizerightbd.pages.dev (project `sizerightbd`,
classic Pages, production branch `main`).

Every push to `main` on GitHub (`mihabgit/sizeright-web`, private) publishes the site
automatically through `.github/workflows/deploy.yml`. It uses the repository secret
`CLOUDFLARE_API_TOKEN` (a Cloudflare API token with Account > Cloudflare Pages > Edit) and the
repository variable `CLOUDFLARE_ACCOUNT_ID`. You can also run it by hand from the Actions tab.

To publish from this Mac instead, without pushing:

```bash
node build.mjs
CLOUDFLARE_AUTH_USE_KEYRING=true npx wrangler@4.154.0 pages deploy dist --project-name sizerightbd --branch main --commit-dirty=true
```

Wrangler needs Node 22 or newer (`nvm use 22`). The login is stored encrypted, with its key in the
macOS Keychain, which is why `CLOUDFLARE_AUTH_USE_KEYRING=true` is needed. If it ever says you are
not logged in, run `npx wrangler@4.154.0 login --scopes account:read user:read pages:write --use-keyring`.
`~/.wrangler` is a link to `~/Library/Preferences/.wrangler`: without it, Wrangler 4.154 looks for
the login in two different folders and fails partway through a deploy.

The pages use addresses that start with `/`, so the site must be served from the root of a domain
or subdomain, not from a sub-folder. When you buy a domain, add it under the project's Custom
domains in the Cloudflare dashboard, change `siteUrl` in `site.config.json`, and publish again.

After it is live on its final address, add the site to Google Search Console and submit
`/sitemap.xml`.

## Adding a page for another form

Add an entry to `pages` in `src/content.mjs`, and a preset in `presets` if the size is new. Only use
sizes checked against that form's own instructions, and keep the note telling people to check their
notice. Then add a card for it in `sizeCards` so other pages link to it.

## Google Play links

Every link to the app carries a Play install referrer (`playLink()` in `build.mjs`), so Play Console's
acquisition reports can show installs from this site: source `sizerightbd`, campaign `download` (under
the download button), `page` (the box at the end of each tool page) or `about`.

## Visit counter

The "Total visits" line in every page's footer comes from `functions/api/visits.js`, a Cloudflare
Pages Function backed by the D1 database `sizerightbd-visits` (bound as `DB` in `wrangler.toml`;
the table is created by `migrations/0001_visits.sql`). A visit counts once per browser session.
Only the total is stored. The line stays hidden where the function isn't running, such as in the
local preview. To see or reset the number:

```bash
npx wrangler@4.154.0 d1 execute sizerightbd-visits --remote --command "SELECT count FROM visits"
```

## If ads or analytics are added

Update the "Cookies and tracking" section of the privacy page in `src/content.mjs`: it currently
says the site uses none.

## Preview locally

```bash
node build.mjs && python3 -m http.server 4173 --directory dist
```

Then open `http://localhost:4173`.
