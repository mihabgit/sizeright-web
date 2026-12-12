// Builds the static site into dist/. No dependencies: run `node build.mjs`.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, presets, strings } from './src/content.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const config = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const siteUrl = (config.siteUrl || '').replace(/\/+$/, '');
const langs = ['bn', 'en'];

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** JSON that is safe inside a <script> tag. */
const scriptJson = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

/** Short content hash, so browsers fetch a changed stylesheet or script instead of a cached one. */
const version = (file) =>
  createHash('sha1').update(readFileSync(join(root, 'src/assets', file))).digest('hex').slice(0, 8);
const assetVersion = {
  css: version('style.css'),
  js: version('app.js'),
  worker: version('matting-worker.js'),
  encoder: version('encoder-worker.js'),
};

const base = (lang) => (lang === 'en' ? '/en' : '');
const pagePath = (lang, slug) => `${base(lang)}/${slug ? slug + '/' : ''}`;

// Dark mode: the saved choice is applied in <head>, before the page paints, so there is no flash of
// the wrong theme. Storage can be unavailable (private windows), so every access is guarded.
const THEME_KEY = 'sizeright-theme';
const THEME_HEAD = `<script>try{var t=localStorage.getItem('${THEME_KEY}');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}</script>`;
const THEME_ICONS =
  '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
  '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const THEME_SCRIPT = `<script>
(function () {
  var button = document.querySelector('[data-theme-toggle]');
  if (!button) return;
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var meta = document.querySelector('meta[name="theme-color"]');
  function isDark() {
    return root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
  }
  function sync() {
    var dark = isDark();
    var label = dark ? button.dataset.toLight : button.dataset.toDark;
    button.dataset.dark = String(dark);
    button.setAttribute('aria-label', label);
    button.title = label;
    if (meta) meta.content = dark ? '#1c2731' : '#0b7a6f';
  }
  button.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('${THEME_KEY}', next); } catch (e) {}
    sync();
  });
  if (system.addEventListener) system.addEventListener('change', sync);
  sync();
})();
</script>`;

// Total visits in the footer, from the counter at /api/visits (functions/api/visits.js). A visit is
// counted once per browser session; later pages in the same session only read the total. The line
// stays hidden if the counter can't be reached, such as in a local preview.
const VISITS_KEY = 'sizeright-counted';
const VISITS_SCRIPT = `<script>
(function () {
  var box = document.querySelector('[data-visits]');
  if (!box || !window.fetch) return;
  var counted = false;
  try { counted = sessionStorage.getItem('${VISITS_KEY}') === '1'; } catch (e) {}
  fetch('/api/visits', { method: counted ? 'GET' : 'POST' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data || typeof data.total !== 'number') return;
      if (!counted) { try { sessionStorage.setItem('${VISITS_KEY}', '1'); } catch (e) {} }
      box.querySelector('[data-visits-count]').textContent = data.total.toLocaleString(box.dataset.locale);
      box.hidden = false;
    })
    .catch(function () {});
})();
</script>`;

/** Play Store address with an install referrer, so Play Console can show which installs came from here. */
function playLink(campaign) {
  const referrer = `utm_source=sizerightbd&utm_medium=web&utm_campaign=${campaign}`;
  return `${config.playUrl}&referrer=${encodeURIComponent(referrer)}`;
}

function contactHtml(lang) {
  const link = `<a href="${escapeHtml(playLink('about'))}" rel="noopener">Google Play</a>`;
  const email = config.contactEmail
    ? `<a href="mailto:${escapeHtml(config.contactEmail)}">${escapeHtml(config.contactEmail)}</a>`
    : null;
  if (lang === 'bn') {
    return email
      ? `<p>ইমেইল: ${email}। SizeRight অ্যান্ড্রয়েড অ্যাপ ${link}-তে পাওয়া যায়।</p>`
      : `<p>SizeRight অ্যান্ড্রয়েড অ্যাপের ${link} পাতায় দেওয়া ইমেইলে যোগাযোগ করতে পারেন।</p>`;
  }
  return email
    ? `<p>Email: ${email}. The SizeRight Android app is on ${link}.</p>`
    : `<p>You can reach us through the email on the SizeRight Android app’s ${link} page.</p>`;
}

function toolHtml(page, lang) {
  const t = strings[lang];
  const list = page.presets.map((id) => {
    // A page can rename its own tabs, such as “60 KB” and “20 KB” on the signature page.
    const preset = { ...presets[id], label: page.tabLabels?.[lang]?.[id] ?? t.presetLabels[id] };
    if (presets[id].kind === 'photo') {
      // After the photo, offer the signature: on this page if it has a signature tab, otherwise on
      // its own page. Forms that take no signature (nextHref left out) get no such link.
      const signature = page.presets.find((other) => presets[other].kind === 'signature');
      if (signature) preset.next = { label: t.nextSignature, preset: signature };
      else if (page.nextHref) preset.next = { label: t.nextSignature, href: base(lang) + page.nextHref };
    }
    return preset;
  });
  const tabs =
    list.length > 1
      ? `<div class="tabs">${list
          .map((p) => `<button type="button" class="btn small" data-preset="${p.id}">${escapeHtml(p.label)}</button>`)
          .join('')}</div>`
      : '';
  return `<section class="tool" data-tool data-worker="/assets/matting-worker.js?v=${assetVersion.worker}" data-encoder-worker="/assets/encoder-worker.js?v=${assetVersion.encoder}">
${tabs}
<p class="spec" data-spec></p>
<div class="compress" data-compress hidden>
<label>${escapeHtml(t.compressKb)}<input type="number" inputmode="numeric" min="1" data-compress-kb value="${page.compressKb || 100}"></label>
<div class="chips">${[20, 50, 100, 200, 500].map((kb) => `<button type="button" class="btn small" data-kb="${kb}">${kb} KB</button>`).join('')}</div>
<p class="custom-hint">${escapeHtml(t.compressHint)}</p>
</div>
<div class="formats" data-formats hidden>
<span class="formats-label">${escapeHtml(t.formatLabel)}</span>
<div class="chips">${['jpg', 'png', 'webp'].map((f) => `<button type="button" class="btn small" data-format="${f}">${f.toUpperCase()}</button>`).join('')}</div>
<p class="custom-hint" data-png-hint hidden>${escapeHtml(t.pngHint)}</p>
</div>
<div class="formats" data-shapes hidden>
<span class="formats-label">${escapeHtml(t.shapeLabel)}</span>
<div class="chips">${Object.entries(t.shapes).map(([id, label]) => `<button type="button" class="btn small" data-shape="${id}">${escapeHtml(label)}</button>`).join('')}</div>
</div>
<div class="custom" data-custom hidden>
<label>${escapeHtml(t.customW)}<input type="number" inputmode="numeric" min="1" max="6000" data-custom-w placeholder="300"></label>
<label>${escapeHtml(t.customH)}<input type="number" inputmode="numeric" min="1" max="6000" data-custom-h placeholder="300"></label>
<label>${escapeHtml(t.customKb)}<input type="number" inputmode="numeric" min="1" data-custom-kb value="100"></label>
<p class="custom-hint">${escapeHtml(t.customHint)}</p>
</div>
<label class="pick" data-pick>
<input type="file" accept="image/*" data-file>
<span class="btn primary">${escapeHtml(t.choose)}</span>
<span class="pick-hint">${escapeHtml(t.dropHint)}</span>
</label>
<div data-editor hidden>
<div class="stage-wrap" data-stage-wrap><canvas data-stage tabindex="0" role="img" aria-label="${escapeHtml(t.stageLabel)}"></canvas></div>
<p class="hint">${escapeHtml(t.hint)}</p>
<div class="controls">
<label class="zoom">${escapeHtml(t.zoom)}<input type="range" min="0" max="100" value="0" data-zoom></label>
<button type="button" class="btn small" data-rotate>${escapeHtml(t.rotate)}</button>
<label class="check" data-clean-wrap hidden><input type="checkbox" data-clean checked>${escapeHtml(t.clean)}</label>
<label class="check" data-white-wrap hidden><input type="checkbox" data-white>${escapeHtml(t.white)}</label>
<button type="button" class="btn small" data-change>${escapeHtml(t.change)}</button>
<button type="button" class="btn small" data-remove>${escapeHtml(t.remove)}</button>
</div>
<div class="status" data-status-wrap hidden>
<p data-status role="status" aria-live="polite"></p>
<div class="bar" data-bar role="progressbar" aria-label="${escapeHtml(t.progressLabel)}" aria-valuemin="0" aria-valuemax="100"><span data-bar-fill></span></div>
</div>
<div class="result" data-result hidden aria-live="polite">
<h2>${escapeHtml(t.resultTitle)}</h2>
<div class="result-body">
<img data-preview alt="${escapeHtml(t.previewAlt)}">
<ul class="checks" data-checks></ul>
</div>
<div class="result-actions">
<a class="btn primary" data-download download>${escapeHtml(t.download)}</a>
<a class="btn" data-next hidden></a>
</div>
<p class="app-hint">${escapeHtml(t.appHint)} <a href="${escapeHtml(playLink('download'))}" target="_blank" rel="noopener">${escapeHtml(t.appHintLink)}</a></p>
<p class="download-note">${escapeHtml(t.downloadNote)}</p>
</div>
</div>
<p class="error" data-error role="alert" hidden></p>
<noscript><p class="error">${escapeHtml(t.noscript)}</p></noscript>
</section>
<script type="application/json" id="tool-strings">${scriptJson(t.js)}</script>
<script type="application/json" id="tool-presets">${scriptJson(list)}</script>
<script src="/assets/app.js?v=${assetVersion.js}" defer></script>`;
}

function structuredData(page, lang, text) {
  const blocks = [];
  if (page.presets.length) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: text.h1,
      description: text.description,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any',
      inLanguage: lang,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'BDT' },
      ...(siteUrl ? { url: siteUrl + pagePath(lang, page.slug) } : {}),
    });
  }
  if (text.faq) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: text.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }
  return blocks.map((b) => `<script type="application/ld+json">${scriptJson(b)}</script>`).join('\n');
}

// People type “300x300”, not “300×300”, so titles and descriptions use a plain x between numbers.
const searchText = (s) => s.replace(/(\d)×(\d)/g, '$1x$2');

function renderPage(page, lang) {
  const t = strings[lang];
  const text = { ...page[lang], title: searchText(page[lang].title), description: searchText(page[lang].description) };
  const other = lang === 'bn' ? 'en' : 'bn';
  const fill = (html) => html.replace(/\{base\}/g, base(lang)).replace(/\{contact\}/g, contactHtml(lang));

  // Canonical and language links need the real address, so they are left out until siteUrl is set.
  const seoLinks = siteUrl
    ? `<link rel="canonical" href="${siteUrl}${pagePath(lang, page.slug)}">
<link rel="alternate" hreflang="bn" href="${siteUrl}${pagePath('bn', page.slug)}">
<link rel="alternate" hreflang="en" href="${siteUrl}${pagePath('en', page.slug)}">
<link rel="alternate" hreflang="x-default" href="${siteUrl}${pagePath('bn', page.slug)}">
<meta property="og:url" content="${siteUrl}${pagePath(lang, page.slug)}">
<meta property="og:image" content="${siteUrl}/assets/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escapeHtml(t.shareAlt)}">
<meta name="twitter:card" content="summary_large_image">`
    : '';

  const sections = text.sections.map((s) => `<h2>${escapeHtml(s.h2)}</h2>\n${fill(s.html)}`).join('\n');
  const faq = text.faq
    ? `<h2>${escapeHtml(t.faqTitle)}</h2>\n` +
      text.faq.map((f) => `<details><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`).join('\n')
    : '';
  const appLink = page.presets.length
    ? `<aside class="app-link"><p>${escapeHtml(t.appText)}</p><a class="btn small" href="${escapeHtml(playLink('page'))}" rel="noopener">${escapeHtml(t.appButton)}</a></aside>`
    : '';

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(text.title)}</title>
<meta name="description" content="${escapeHtml(text.description)}">
<meta name="theme-color" content="#0b7a6f">${
    config.googleSiteVerification
      ? `\n<meta name="google-site-verification" content="${escapeHtml(config.googleSiteVerification)}">`
      : ''
  }
${THEME_HEAD}
<meta property="og:type" content="website">
<meta property="og:title" content="${escapeHtml(text.title)}">
<meta property="og:description" content="${escapeHtml(text.description)}">
<meta property="og:site_name" content="SizeRight">
${seoLinks}
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/style.css?v=${assetVersion.css}">
${structuredData(page, lang, text)}
</head>
<body>
<header class="site-head"><div class="wrap">
<a class="brand" href="${pagePath(lang, '')}"><img src="/assets/favicon.svg" alt="" width="30" height="30">${t.siteName}</a>
<div class="head-actions">
<button type="button" class="theme-toggle" data-theme-toggle data-to-dark="${escapeHtml(t.themeToDark)}" data-to-light="${escapeHtml(t.themeToLight)}" aria-label="${escapeHtml(t.themeToDark)}" title="${escapeHtml(t.themeToDark)}">${THEME_ICONS}</button>
<a class="lang" href="${pagePath(other, page.slug)}" lang="${other}" hreflang="${other}">${t.otherLang}</a>
</div>
</div></header>
<main class="wrap">
<h1>${escapeHtml(text.h1)}</h1>
<p class="lead">${escapeHtml(text.lead)}</p>
${page.presets.length ? toolHtml(page, lang) : ''}
${sections}
${faq}
${appLink}
</main>
<footer class="site-foot"><div class="wrap">
<nav>
<a href="${pagePath(lang, 'about')}">${escapeHtml(t.footAbout)}</a>
<a href="${pagePath(lang, 'privacy')}">${escapeHtml(t.footPrivacy)}</a>
</nav>
<p>${escapeHtml(t.footNote)}</p>
<p class="visits" data-visits data-locale="${lang === 'bn' ? 'bn-BD' : 'en-US'}" hidden>${escapeHtml(t.totalVisits)}: <strong data-visits-count></strong></p>
</div></footer>
${THEME_SCRIPT}
${VISITS_SCRIPT}
</body>
</html>
`;
}

function write(relativePath, content) {
  const file = join(dist, relativePath);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

rmSync(dist, { recursive: true, force: true });
cpSync(join(root, 'src/assets'), join(dist, 'assets'), { recursive: true });

let count = 0;
for (const page of pages) {
  for (const lang of langs) {
    write(join(pagePath(lang, page.slug), 'index.html'), renderPage(page, lang));
    count++;
  }
}

write(
  '404.html',
  `<!doctype html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>পাতাটি পাওয়া যায়নি | SizeRight</title>${THEME_HEAD}<meta name="robots" content="noindex"><link rel="stylesheet" href="/assets/style.css?v=${assetVersion.css}"></head><body><main class="wrap"><h1>পাতাটি পাওয়া যায়নি</h1><p class="lead">Page not found.</p><p><a class="btn primary" href="/">SizeRight</a></p></main></body></html>\n`
);

if (siteUrl) {
  const urls = pages.flatMap((page) => langs.map((lang) => `<url><loc>${siteUrl}${pagePath(lang, page.slug)}</loc></url>`));
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
} else {
  write('robots.txt', 'User-agent: *\nAllow: /\n');
}

console.log(`Built ${count} pages into dist/`);
if (!siteUrl) {
  console.log('Note: siteUrl is empty in site.config.json, so canonical links, the share image and sitemap.xml were left out.');
}
