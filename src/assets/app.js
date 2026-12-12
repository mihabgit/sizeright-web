/*
 * SizeRight web tool. Everything runs in the browser: the photo is never uploaded.
 * A port of the Android app's FitEngine: crop, scale down in halving steps, paint on white,
 * then binary-search the highest JPG quality that stays under the byte limit.
 */
(() => {
  'use strict';

  const root = document.querySelector('[data-tool]');
  if (!root) return;

  const T = JSON.parse(document.getElementById('tool-strings').textContent);
  const PRESETS = JSON.parse(document.getElementById('tool-presets').textContent);

  const MIN_QUALITY = 30;
  const MAX_QUALITY = 95;
  const MAX_DOWNSCALE_STEPS = 8;
  // When the photo may shrink (Compress to KB, or a custom size with no pixels given), a slightly
  // smaller photo is chosen over going below this JPG quality, where blocks become visible.
  const QUALITY_FLOOR = 45;
  const PROXY_PIXELS = 500_000; // big photos are searched on a copy about this size first
  const SLOW_FIT_MS = 500; // after this long, show a "Compressing…" bar
  // On a weak connection a download can stall without failing. These limits keep the page from
  // waiting forever: a stalled encoder falls back to the browser's own, and a stalled White
  // background download ends with an error the visitor can retry.
  const ENCODER_LOAD_TIMEOUT_MS = 10_000;
  const MATTING_STALL_MS = 30_000; // no download progress for this long
  const MAX_SOURCE = 4096; // long side of the working copy
  const CLEAN_MAX = 2048; // long side used for signature clean-up
  const PORTRAIT_TOP_TRIM = 0.1; // see resetView
  const MAX_ZOOM = 6;
  const MAX_CUSTOM_PX = 6000;
  const FIT_DELAY_MS = 180;

  // White background: MODNet, a portrait matting model, runs in a background worker
  // (matting-worker.js) so the page and its progress bar stay responsive. Unlike a plain
  // person/background mask, a matte follows the real outline of the face, hair and clothes. The
  // model is fetched only when someone turns the option on; the photo itself is never sent.
  const PORTRAIT_MAX = 1600; // long side of the whitened photo
  // Matte values below EDGE_LOW become background and above EDGE_HIGH fully the person, which
  // clears faint fog around the person while keeping the matte's soft, natural edge.
  const EDGE_LOW = 0.1;
  const EDGE_HIGH = 0.9;

  const $ = (sel) => root.querySelector(sel);
  const el = {
    tabs: [...root.querySelectorAll('[data-preset]')],
    spec: $('[data-spec]'),
    custom: $('[data-custom]'),
    customW: $('[data-custom-w]'),
    customH: $('[data-custom-h]'),
    customKb: $('[data-custom-kb]'),
    compress: $('[data-compress]'),
    compressKb: $('[data-compress-kb]'),
    chips: [...root.querySelectorAll('[data-kb]')],
    formats: $('[data-formats]'),
    formatButtons: [...root.querySelectorAll('[data-format]')],
    shapes: $('[data-shapes]'),
    shapeButtons: [...root.querySelectorAll('[data-shape]')],
    pngHint: $('[data-png-hint]'),
    pick: $('[data-pick]'),
    file: $('[data-file]'),
    editor: $('[data-editor]'),
    stageWrap: $('[data-stage-wrap]'),
    stage: $('[data-stage]'),
    zoom: $('[data-zoom]'),
    rotate: $('[data-rotate]'),
    cleanWrap: $('[data-clean-wrap]'),
    clean: $('[data-clean]'),
    whiteWrap: $('[data-white-wrap]'),
    white: $('[data-white]'),
    status: $('[data-status]'),
    statusWrap: $('[data-status-wrap]'),
    bar: $('[data-bar]'),
    barFill: $('[data-bar-fill]'),
    change: $('[data-change]'),
    remove: $('[data-remove]'),
    result: $('[data-result]'),
    preview: $('[data-preview]'),
    checks: $('[data-checks]'),
    download: $('[data-download]'),
    next: $('[data-next]'),
    error: $('[data-error]'),
  };

  let preset = PRESETS[0];
  let base = null; // canvas holding the upright photo
  let cleaned = null; // canvas with the paper whitened, made on demand
  let whitened = null; // canvas with the person on a white background
  let whitenRun = 0;
  let currentFormat = 'jpg'; // JPG, PNG or WEBP, for Compress to KB and Custom size
  // Crop shape for Compress to KB and Custom size when no exact pixel size is given.
  // Width ÷ height; 'original' keeps the photo's own shape.
  const SHAPES = { original: null, square: 1, portrait: 3 / 4, passport: 35 / 45, landscape: 4 / 3 };
  let currentShape = 'original';

  /** The chosen shape as width ÷ height, or the photo's own shape. */
  function shapeAspect() {
    const chosen = SHAPES[currentShape];
    if (chosen) return chosen;
    return base ? base.width / base.height : 1;
  }
  let whitening = false; // a white-background job is running and owns the status bar
  let whiteNotice = ''; // why white background was switched off; stays visible until the next change
  const view = { cx: 0, cy: 0, zoom: 1 };
  let runId = 0;
  let fitTimer = 0;
  let resultUrl = null;

  // ---------- helpers ----------

  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }

  function showError(message) {
    el.error.textContent = message || '';
    el.error.hidden = !message;
  }

  /**
   * Shows a message with a progress bar under the photo, or hides it when message is empty.
   * @param progress 0..1 for a known amount, or null when how long it takes is unknown
   */
  function showStatus(message, progress = null) {
    el.statusWrap.hidden = !message;
    el.stageWrap.classList.toggle('is-busy', Boolean(message));
    if (!message) return;
    if (el.status.textContent !== message) el.status.textContent = message;
    const known = typeof progress === 'number';
    el.bar.classList.toggle('is-indeterminate', !known);
    if (known) {
      // Download progress arrives many times a second; only touch the page when the number changes.
      const percent = String(Math.round(clamp(progress, 0, 1) * 100));
      if (el.bar.getAttribute('aria-valuenow') !== percent) {
        el.barFill.style.width = percent + '%';
        el.bar.setAttribute('aria-valuenow', percent);
      }
    } else {
      el.barFill.style.width = '';
      el.bar.removeAttribute('aria-valuenow');
    }
  }

  function readInt(input, max) {
    const n = parseInt(input.value, 10);
    return Number.isFinite(n) && n > 0 ? Math.min(n, max) : null;
  }

  /** What the output must look like for the current preset. 1 KB = 1000 bytes, as in the app. */
  function currentSpec() {
    if (preset.kind === 'compress') {
      const maxKb = readInt(el.compressKb, 100000);
      return {
        width: null,
        height: null,
        maxBytes: maxKb ? maxKb * 1000 : null,
        maxKb,
        allowDownscale: true,
        fileStem: 'photo-compressed',
        format: currentFormat,
      };
    }
    if (preset.kind !== 'custom') {
      return {
        width: preset.width,
        height: preset.height,
        maxBytes: preset.maxKb * 1000,
        maxKb: preset.maxKb,
        // Portals count 1 KB as 1000 or 1024 bytes. For an upper limit 1000 is the safe reading;
        // for a lower limit 1024 is, plus a little margin.
        minBytes: preset.minKb ? preset.minKb * 1024 + 512 : null,
        minKb: preset.minKb || null,
        allowDownscale: false,
        fileStem: preset.fileStem,
        format: 'jpg',
      };
    }
    let width = readInt(el.customW, MAX_CUSTOM_PX);
    let height = readInt(el.customH, MAX_CUSTOM_PX);
    const maxKb = readInt(el.customKb, 100000);
    // One side given: the other follows the chosen shape (or the photo's own).
    if (base && width && !height) height = Math.max(1, Math.round(width / shapeAspect()));
    if (base && height && !width) width = Math.max(1, Math.round(height * shapeAspect()));
    return {
      width,
      height,
      maxBytes: maxKb ? maxKb * 1000 : null,
      maxKb,
      // With no exact size asked for, the picture may shrink to get under the limit.
      allowDownscale: !(readInt(el.customW, MAX_CUSTOM_PX) || readInt(el.customH, MAX_CUSTOM_PX)),
      fileStem: 'image',
      format: currentFormat,
    };
  }

  function targetAspect() {
    const spec = currentSpec();
    if (spec.width && spec.height) return spec.width / spec.height;
    return shapeAspect();
  }

  /** The part of the photo inside the frame, in source pixels. Also keeps the view inside the photo. */
  function cropRect() {
    const aspect = targetAspect();
    let fullW = base.width;
    let fullH = fullW / aspect;
    if (fullH > base.height) {
      fullH = base.height;
      fullW = fullH * aspect;
    }
    const w = fullW / view.zoom;
    const h = fullH / view.zoom;
    view.cx = clamp(view.cx, w / 2, base.width - w / 2);
    view.cy = clamp(view.cy, h / 2, base.height - h / 2);
    return { x: view.cx - w / 2, y: view.cy - h / 2, w, h };
  }

  function resetView() {
    view.zoom = 1;
    view.cx = base.width / 2;
    view.cy = base.height / 2;
    if (preset.kind === 'photo') {
      // In a tall portrait the face is near the top, so a centred frame cuts the head off. Start near
      // the top instead, with only a little (PORTRAIT_TOP_TRIM) of the spare height left out above.
      const frameH = Math.min(base.height, base.width / targetAspect());
      view.cy = frameH / 2 + (base.height - frameH) * PORTRAIT_TOP_TRIM;
    }
    el.zoom.value = '0';
  }

  // ---------- loading ----------

  function loadViaImg(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('decode failed'));
      };
      img.src = url;
    });
  }

  async function decode(file) {
    if ('createImageBitmap' in window) {
      try {
        // Applies the camera's rotation, so portrait photos arrive upright.
        return await createImageBitmap(file, { imageOrientation: 'from-image' });
      } catch (_) {
        /* fall through to <img>, which also honours EXIF rotation */
      }
    }
    return loadViaImg(file);
  }

  async function loadFile(file) {
    if (!file) return;
    whiteNotice = '';
    showError('');
    let image;
    try {
      image = await decode(file);
    } catch (_) {
      showError(T.loadError);
      return;
    }
    const iw = image.naturalWidth || image.width;
    const ih = image.naturalHeight || image.height;
    if (!iw || !ih) {
      showError(T.loadError);
      return;
    }
    const scale = Math.min(1, MAX_SOURCE / Math.max(iw, ih));
    base = makeCanvas(iw * scale, ih * scale);
    const ctx = base.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#fff'; // transparent PNGs get a white background, as JPG has none
    ctx.fillRect(0, 0, base.width, base.height);
    ctx.drawImage(image, 0, 0, base.width, base.height);
    if (image.close) image.close();

    cleaned = null;
    whitened = null;
    resetView();
    el.pick.hidden = true;
    el.editor.hidden = false;
    layoutStage();
    refresh();
    if (whiteIsOn()) makeWhitened();
  }

  // ---------- signature clean-up (Otsu threshold, as in the app) ----------

  function otsuThreshold(histogram, total) {
    let sumAll = 0;
    for (let i = 0; i < 256; i++) sumAll += i * histogram[i];
    let sumBack = 0;
    let weightBack = 0;
    let best = 0;
    let threshold = 127;
    for (let t = 0; t < 256; t++) {
      weightBack += histogram[t];
      if (weightBack === 0) continue;
      const weightFore = total - weightBack;
      if (weightFore === 0) break;
      sumBack += t * histogram[t];
      const meanBack = sumBack / weightBack;
      const meanFore = (sumAll - sumBack) / weightFore;
      const between = weightBack * weightFore * (meanBack - meanFore) * (meanBack - meanFore);
      if (between > best) {
        best = between;
        // Halfway between ink and paper: plain Otsu returns the top of the ink range, and a soft
        // ramp centred there would lighten the ink itself.
        threshold = Math.round((meanBack + meanFore) / 2);
      }
    }
    return threshold;
  }

  /** Grey or shadowed paper becomes pure white; the ink stays. */
  function cleanSignature(source) {
    const scale = Math.min(1, CLEAN_MAX / Math.max(source.width, source.height));
    const work = makeCanvas(source.width * scale, source.height * scale);
    const ctx = work.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, 0, 0, work.width, work.height);
    const data = ctx.getImageData(0, 0, work.width, work.height);
    const px = data.data;
    const count = work.width * work.height;
    const luma = new Uint8Array(count);
    const histogram = new Uint32Array(256);
    for (let i = 0, p = 0; i < count; i++, p += 4) {
      const y = (px[p] * 299 + px[p + 1] * 587 + px[p + 2] * 114) / 1000;
      luma[i] = y;
      histogram[luma[i]]++;
    }
    const threshold = otsuThreshold(histogram, count);
    const ramp = 18; // soft edge around the threshold keeps strokes smooth
    for (let i = 0, p = 0; i < count; i++, p += 4) {
      const k = clamp((luma[i] - (threshold - ramp)) / (2 * ramp), 0, 1);
      px[p] += (255 - px[p]) * k;
      px[p + 1] += (255 - px[p + 1]) * k;
      px[p + 2] += (255 - px[p + 2]) * k;
      px[p + 3] = 255;
    }
    ctx.putImageData(data, 0, 0);
    return work;
  }

  function cleanIsOn() {
    return isPaper(preset) && el.clean.checked;
  }

  // ---------- white background for photos (a port of the app's EdgeRefine) ----------

  function whiteIsOn() {
    return !isPaper(preset) && el.white.checked;
  }

  let worker = null;
  let jobCount = 0;
  const jobs = new Map(); // job id -> { resolve, reject, onWorking }
  let downloadListener = null; // the job currently waiting for the first download
  let stallTimer = 0;

  /** (Re)starts the stall timer; it is stopped once the model starts working on the photo. */
  function watchForStall() {
    clearTimeout(stallTimer);
    stallTimer = setTimeout(() => failAllJobs('stalled'), MATTING_STALL_MS);
  }

  function failAllJobs(message) {
    clearTimeout(stallTimer);
    jobs.forEach((job) => job.reject(new Error(message)));
    jobs.clear();
    if (worker) worker.terminate();
    worker = null; // the next attempt starts a fresh worker
  }

  function getWorker() {
    if (!worker) {
      worker = new Worker(root.dataset.worker, { type: 'module' });
      worker.onmessage = (event) => {
        const message = event.data;
        if (message.type === 'progress') {
          if (jobs.size) watchForStall();
          if (downloadListener) downloadListener(message.value);
          return;
        }
        const job = jobs.get(message.id);
        if (!job) return;
        if (message.type === 'working') {
          clearTimeout(stallTimer);
          job.onWorking();
        } else if (message.type === 'done') {
          clearTimeout(stallTimer);
          jobs.delete(message.id);
          job.resolve(message);
        } else if (message.type === 'error') {
          clearTimeout(stallTimer);
          jobs.delete(message.id);
          job.reject(new Error(message.message));
        }
      };
      worker.onerror = () => failAllJobs('worker failed');
    }
    return worker;
  }

  /** Sends the photo's pixels to the worker and resolves with the matte. */
  function runMatting(image, onDownload, onWorking) {
    return new Promise((resolve, reject) => {
      const id = ++jobCount;
      downloadListener = onDownload;
      jobs.set(id, { resolve, reject, onWorking });
      watchForStall();
      const pixels = Uint8ClampedArray.from(image.data);
      getWorker().postMessage({ id, pixels, width: image.width, height: image.height }, [pixels.buffer]);
    });
  }

  function scaledCopy(source, maxSide) {
    const scale = Math.min(1, maxSide / Math.max(source.width, source.height));
    const copy = makeCanvas(source.width * scale, source.height * scale);
    const ctx = copy.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, 0, 0, copy.width, copy.height);
    return copy;
  }

  const smoothstep = (edge0, edge1, x) => {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  /** Box blur of radius r in place (horizontal, then vertical), with edges clamped. */
  function boxBlur(data, w, h, r, tmp) {
    const div = 2 * r + 1;
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sum = 0;
      for (let k = -r; k <= r; k++) sum += data[row + clamp(k, 0, w - 1)];
      for (let x = 0; x < w; x++) {
        tmp[row + x] = sum / div;
        sum += data[row + Math.min(x + r + 1, w - 1)] - data[row + Math.max(x - r, 0)];
      }
    }
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let k = -r; k <= r; k++) sum += tmp[clamp(k, 0, h - 1) * w + x];
      for (let y = 0; y < h; y++) {
        data[y * w + x] = sum / div;
        sum += tmp[Math.min(y + r + 1, h - 1) * w + x] - tmp[Math.max(y - r, 0) * w + x];
      }
    }
  }

  /**
   * Puts the person on pure white. Soft edge pixels borrow the colour of nearby pixels that are
   * surely the person, which removes the halo of old background colour (a grey line along the jaw
   * from a patterned sofa, say). Alpha is never lowered inside the person.
   * @param px RGBA bytes of the photo, changed in place
   * @param alpha person confidence 0..1 per pixel, changed in place
   */
  function whiteBackground(px, alpha, w, h) {
    const count = w * h;
    const longSide = Math.max(w, h);
    const tmp = new Float32Array(count);

    for (let i = 0; i < count; i++) alpha[i] = smoothstep(EDGE_LOW, EDGE_HIGH, alpha[i]);

    const colourRadius = Math.max(2, Math.round(longSide / 120));
    const r = new Float32Array(count);
    const g = new Float32Array(count);
    const b = new Float32Array(count);
    const weight = new Float32Array(count);
    for (let i = 0, p = 0; i < count; i++, p += 4) {
      const a2 = alpha[i] * alpha[i];
      const k = a2 * a2; // only pixels that are surely the person count
      r[i] = px[p] * k;
      g[i] = px[p + 1] * k;
      b[i] = px[p + 2] * k;
      weight[i] = k;
    }
    boxBlur(r, w, h, colourRadius, tmp);
    boxBlur(g, w, h, colourRadius, tmp);
    boxBlur(b, w, h, colourRadius, tmp);
    boxBlur(weight, w, h, colourRadius, tmp);

    for (let i = 0, p = 0; i < count; i++, p += 4) {
      const a = alpha[i];
      px[p + 3] = 255;
      if (a <= 0.004) {
        px[p] = px[p + 1] = px[p + 2] = 255;
        continue;
      }
      let cr = px[p];
      let cg = px[p + 1];
      let cb = px[p + 2];
      const keepOwn = smoothstep(0.6, 0.98, a);
      if (keepOwn < 1 && weight[i] > 1e-4) {
        const inv = 1 / weight[i];
        cr = r[i] * inv + (cr - r[i] * inv) * keepOwn;
        cg = g[i] * inv + (cg - g[i] * inv) * keepOwn;
        cb = b[i] * inv + (cb - b[i] * inv) * keepOwn;
      }
      px[p] = cr * a + 255 * (1 - a);
      px[p + 1] = cg * a + 255 * (1 - a);
      px[p + 2] = cb * a + 255 * (1 - a);
    }
  }

  async function whitenPortrait(source, onDownload, onWorking) {
    const work = scaledCopy(source, PORTRAIT_MAX);
    const w = work.width;
    const h = work.height;
    const ctx = work.getContext('2d', { willReadFrequently: true });
    const image = ctx.getImageData(0, 0, w, h);
    const { matte, width: mw, height: mh } = await runMatting(image, onDownload, onWorking);

    // Less than 2% "person" means the model found nobody: don't hand back a blank white photo.
    let personPixels = 0;
    const grey = new ImageData(mw, mh);
    for (let i = 0, p = 0; i < matte.length; i++, p += 4) {
      const a = clamp(matte[i], 0, 1);
      if (a > 0.5) personPixels++;
      grey.data[p] = grey.data[p + 1] = grey.data[p + 2] = a * 255;
      grey.data[p + 3] = 255;
    }
    if (personPixels < matte.length / 50) throw new Error('no-person');

    // Scale the matte up to the photo smoothly, so it has no blocks.
    const maskCanvas = makeCanvas(mw, mh);
    maskCanvas.getContext('2d').putImageData(grey, 0, 0);
    const big = makeCanvas(w, h);
    const bigCtx = big.getContext('2d', { willReadFrequently: true });
    bigCtx.imageSmoothingQuality = 'high';
    bigCtx.drawImage(maskCanvas, 0, 0, w, h);
    const bigData = bigCtx.getImageData(0, 0, w, h).data;
    const alpha = new Float32Array(w * h);
    for (let i = 0, p = 0; i < alpha.length; i++, p += 4) alpha[i] = bigData[p] / 255;

    whiteBackground(image.data, alpha, w, h);
    ctx.putImageData(image, 0, 0);
    return work;
  }


  /** Makes the white-background copy of the current photo, then redraws. */
  async function makeWhitened() {
    if (!base || whitened) return;
    const run = ++whitenRun;
    const forBase = base;
    whiteNotice = '';
    showError('');
    el.download.classList.add('is-waiting'); // the photo on screen is about to change
    whitening = true;
    fitStatusShown = false;
    let downloading = false;
    showStatus(T.whitePreparing);
    try {
      const made = await whitenPortrait(
        forBase,
        (progress) => {
          if (run !== whitenRun) return;
          downloading = true;
          showStatus(T.whiteDownloading.replace('{percent}', String(Math.round(progress * 100))), progress);
        },
        () => {
          if (run !== whitenRun) return;
          if (downloading) showStatus(T.whitePreparing, 1);
          showStatus(T.whiteWorking);
        }
      );
      if (run !== whitenRun || forBase !== base) return; // the photo changed meanwhile
      whitened = made;
    } catch (error) {
      if (run !== whitenRun || forBase !== base) return;
      el.white.checked = false;
      whiteNotice = error && error.message === 'no-person' ? T.noPerson : T.whiteError;
      showError(whiteNotice);
    } finally {
      if (run === whitenRun) {
        whitening = false;
        showStatus('');
      }
    }
    refresh();
  }

  /** The picture to draw from, and how its pixels relate to the base photo's. */
  function activeSource() {
    if (cleanIsOn()) {
      if (!cleaned) cleaned = cleanSignature(base);
      return { canvas: cleaned, k: cleaned.width / base.width };
    }
    if (whiteIsOn() && whitened) return { canvas: whitened, k: whitened.width / base.width };
    return { canvas: base, k: 1 };
  }

  // ---------- the crop stage ----------

  function layoutStage() {
    if (!base) return;
    const aspect = targetAspect();
    el.stageWrap.style.aspectRatio = String(aspect);
    el.stageWrap.style.maxWidth = (aspect >= 1 ? 460 : Math.max(200, 460 * aspect)) + 'px';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = el.stageWrap.clientWidth || 300;
    el.stage.width = Math.round(cssW * dpr);
    el.stage.height = Math.round((cssW / aspect) * dpr);
  }

  function drawStage() {
    if (!base) return;
    const r = cropRect();
    const { canvas, k } = activeSource();
    const ctx = el.stage.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, el.stage.width, el.stage.height);
    ctx.drawImage(canvas, r.x * k, r.y * k, r.w * k, r.h * k, 0, 0, el.stage.width, el.stage.height);
  }

  function setZoom(zoom) {
    view.zoom = clamp(zoom, 1, MAX_ZOOM);
    el.zoom.value = String(Math.round((Math.log(view.zoom) / Math.log(MAX_ZOOM)) * 100));
  }

  const pointers = new Map();
  let pinchDistance = 0;

  function pointerDistance() {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  el.stage.addEventListener('pointerdown', (e) => {
    el.stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) pinchDistance = pointerDistance();
  });

  el.stage.addEventListener('pointermove', (e) => {
    const last = pointers.get(e.pointerId);
    if (!last || !base) return;
    const dx = e.clientX - last.x;
    const dy = e.clientY - last.y;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      const r = cropRect();
      const perPixel = r.w / el.stage.clientWidth;
      view.cx -= dx * perPixel;
      view.cy -= dy * perPixel;
    } else if (pointers.size === 2) {
      const distance = pointerDistance();
      if (pinchDistance > 0) setZoom(view.zoom * (distance / pinchDistance));
      pinchDistance = distance;
    }
    refresh();
  });

  const endPointer = (e) => {
    pointers.delete(e.pointerId);
    pinchDistance = 0;
  };
  el.stage.addEventListener('pointerup', endPointer);
  el.stage.addEventListener('pointercancel', endPointer);

  el.stage.addEventListener(
    'wheel',
    (e) => {
      if (!base) return;
      e.preventDefault();
      setZoom(view.zoom * Math.exp(-e.deltaY * 0.0015));
      refresh();
    },
    { passive: false }
  );

  // Arrow keys nudge the photo, so the crop can be set without a pointer.
  el.stage.addEventListener('keydown', (e) => {
    if (!base) return;
    const r = cropRect();
    const step = r.w * 0.03;
    if (e.key === 'ArrowLeft') view.cx += step;
    else if (e.key === 'ArrowRight') view.cx -= step;
    else if (e.key === 'ArrowUp') view.cy += step;
    else if (e.key === 'ArrowDown') view.cy -= step;
    else if (e.key === '+' || e.key === '=') setZoom(view.zoom * 1.1);
    else if (e.key === '-') setZoom(view.zoom / 1.1);
    else return;
    e.preventDefault();
    refresh();
  });

  // ---------- fitting ----------

  function render(source, rect, targetW, targetH) {
    let current = source;
    let { x, y, w, h } = rect;
    // Halve repeatedly first: one big jump (4000 px to 300 px) looks jagged.
    while (w / 2 >= targetW * 2 && h / 2 >= targetH * 2) {
      const half = makeCanvas(w / 2, h / 2);
      const hctx = half.getContext('2d');
      hctx.imageSmoothingQuality = 'high';
      hctx.fillStyle = '#fff';
      hctx.fillRect(0, 0, half.width, half.height);
      hctx.drawImage(current, x, y, w, h, 0, 0, half.width, half.height);
      current = half;
      x = 0;
      y = 0;
      w = half.width;
      h = half.height;
    }
    const out = makeCanvas(targetW, targetH);
    const ctx = out.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(current, x, y, w, h, 0, 0, out.width, out.height);
    return out;
  }

  const FORMATS = {
    jpg: { mime: 'image/jpeg', ext: 'jpg', label: 'JPG' },
    png: { mime: 'image/png', ext: 'png', label: 'PNG' },
    webp: { mime: 'image/webp', ext: 'webp', label: 'WEBP' },
  };
  const PNG_SAVING = 0.65; // OxiPNG files are about this share of the browser's own PNG
  const PNG_OPTIMISE_MAX_PIXELS = 4_000_000; // above this, OxiPNG would take far too long

  /** The browser's own encoder. */
  function encode(canvas, quality, format = 'jpg') {
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('encode failed'))),
        FORMATS[format].mime,
        quality / 100
      );
    });
  }

  // ---------- better encoders in a background worker (encoder-worker.js) ----------

  let encoderWorker = null;
  const encoderBroken = {}; // format -> true when its encoder could not load (offline, say)
  let encoderCount = 0;
  const encoderJobs = new Map();
  let encoderQueue = Promise.resolve();
  const encoderLoaded = {}; // format -> true once its encoder has downloaded

  function getEncoderWorker() {
    if (!encoderWorker) {
      encoderWorker = new Worker(root.dataset.encoderWorker, { type: 'module' });
      encoderWorker.onmessage = (event) => {
        const job = encoderJobs.get(event.data.id);
        if (!job) return;
        clearTimeout(job.timer);
        if (event.data.type === 'loaded') {
          encoderLoaded[job.format] = true;
          return;
        }
        encoderJobs.delete(event.data.id);
        if (event.data.type === 'done') job.resolve(event.data);
        else job.reject(new Error(event.data.message));
      };
      encoderWorker.onerror = () => {
        encoderJobs.forEach((job) => {
          clearTimeout(job.timer);
          job.reject(new Error('worker failed'));
        });
        encoderJobs.clear();
        encoderWorker.terminate();
        encoderWorker = null;
        Object.keys(FORMATS).forEach((format) => (encoderBroken[format] = true));
      };
    }
    return encoderWorker;
  }

  function pixelsOf(canvas) {
    return canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, canvas.width, canvas.height);
  }

  /**
   * Best file under maxBytes from the worker: MozJPEG for JPG, libwebp for WEBP, OxiPNG for PNG.
   * Jobs run one at a time, and a job whose edit was replaced meanwhile is skipped before it
   * starts, so dragging the photo doesn't pile up work.
   */
  function workerEncodeToFit(canvas, maxBytes, format, run) {
    const job = encoderQueue.then(() => {
      if (run !== runId) throw new Error('stale');
      const full = pixelsOf(canvas);
      let proxy = null;
      const area = canvas.width * canvas.height;
      if (format !== 'png' && area > PROXY_PIXELS) {
        const k = Math.sqrt(PROXY_PIXELS / area);
        proxy = pixelsOf(render(canvas, { x: 0, y: 0, w: canvas.width, h: canvas.height }, Math.round(canvas.width * k), Math.round(canvas.height * k)));
      }
      return new Promise((resolve, reject) => {
        const id = ++encoderCount;
        const job = { resolve, reject, format, timer: 0 };
        if (!encoderLoaded[format]) {
          // Only the download is timed; encoding a big photo legitimately takes a while.
          job.timer = setTimeout(() => {
            encoderJobs.delete(id);
            reject(new Error('timeout'));
          }, ENCODER_LOAD_TIMEOUT_MS);
        }
        encoderJobs.set(id, job);
        getEncoderWorker().postMessage({ id, format, full, proxy, maxBytes, floorQuality: QUALITY_FLOOR });
      });
    });
    encoderQueue = job.catch(() => {});
    return job.then((done) => ({
      blob: new Blob([done.buffer], { type: FORMATS[format].mime }),
      quality: done.quality,
      fits: done.fits,
      floorBytes: done.floorBytes,
    }));
  }

  /** PNG has no quality to lower: the file fits at this pixel size or it doesn't. */
  async function pngToFit(canvas, maxBytes, allowDownscale, run) {
    const plain = await encode(canvas, 100, 'png');
    const optimisable = canvas.width * canvas.height <= PNG_OPTIMISE_MAX_PIXELS;
    // Clearly too big even after optimising: let fit() shrink first, without the slow optimiser.
    if (maxBytes != null && allowDownscale && (!optimisable || plain.size * PNG_SAVING > maxBytes)) {
      if (plain.size <= maxBytes) return { blob: plain, quality: null, fits: true, floorBytes: plain.size };
      return {
        blob: plain,
        quality: null,
        fits: false,
        floorBytes: optimisable ? plain.size * PNG_SAVING : plain.size,
      };
    }
    if (!optimisable || encoderBroken.png) {
      return { blob: plain, quality: null, fits: maxBytes == null || plain.size <= maxBytes, floorBytes: plain.size };
    }
    try {
      const best = await workerEncodeToFit(canvas, maxBytes, 'png', run);
      return best.blob.size < plain.size ? best : { ...best, blob: plain, fits: maxBytes == null || plain.size <= maxBytes };
    } catch (error) {
      if (error && error.message === 'stale') throw error;
      encoderBroken.png = true;
      return { blob: plain, quality: null, fits: maxBytes == null || plain.size <= maxBytes, floorBytes: plain.size };
    }
  }

  /** The better encoder when it is available, otherwise the browser's own. */
  async function bestEncodeToFit(canvas, spec, run) {
    const { maxBytes, format } = spec;
    if (format === 'png') return pngToFit(canvas, maxBytes, spec.allowDownscale, run);
    if (!encoderBroken[format]) {
      try {
        return await workerEncodeToFit(canvas, maxBytes, format, run);
      } catch (error) {
        if (error && error.message === 'stale') throw error;
        encoderBroken[format] = true; // fall through, and keep using the browser's encoder
      }
    }
    const attempt = await encodeToFit(canvas, maxBytes, format);
    const floorBytes = maxBytes == null ? attempt.blob.size : (await encode(canvas, QUALITY_FLOOR, format)).size;
    return { ...attempt, floorBytes };
  }

  /** Highest quality whose file fits in maxBytes, with the browser's encoder; about seven encodes. */
  async function encodeToFit(canvas, maxBytes, format = 'jpg') {
    const cache = new Map();
    const at = async (q) => {
      if (!cache.has(q)) cache.set(q, await encode(canvas, q, format));
      return cache.get(q);
    };
    if (maxBytes == null) return { blob: await at(MAX_QUALITY), quality: MAX_QUALITY, fits: true };
    if ((await at(MAX_QUALITY)).size <= maxBytes) return { blob: await at(MAX_QUALITY), quality: MAX_QUALITY, fits: true };
    if ((await at(MIN_QUALITY)).size > maxBytes) return { blob: await at(MIN_QUALITY), quality: MIN_QUALITY, fits: false };
    let low = MIN_QUALITY; // known to fit
    let high = MAX_QUALITY; // known not to fit
    while (high - low > 1) {
      const mid = Math.floor((low + high) / 2);
      if ((await at(mid)).size <= maxBytes) low = mid;
      else high = mid;
    }
    return { blob: await at(low), quality: low, fits: true };
  }

  async function fit(run) {
    const spec = currentSpec();
    const r = cropRect();
    const { canvas: source, k } = activeSource();
    const targetW = spec.width || Math.max(1, Math.round(r.w));
    const targetH = spec.height || Math.max(1, Math.round(r.h));
    const original = render(source, { x: r.x * k, y: r.y * k, w: r.w * k, h: r.h * k }, targetW, targetH);
    // Every smaller version is made from the original, so resizing never stacks up blur.
    const atScale = (scale) =>
      scale >= 1
        ? original
        : render(
            original,
            { x: 0, y: 0, w: original.width, h: original.height },
            Math.max(64, Math.round(original.width * scale)),
            Math.max(64, Math.round(original.height * scale))
          );
    const encodeAt = async (canvas) => {
      try {
        return await bestEncodeToFit(canvas, spec, run);
      } catch (error) {
        if (error && error.message === 'stale') return null;
        throw error;
      }
    };
    const done = (attempt, canvas) => ({ ...attempt, width: canvas.width, height: canvas.height, spec });

    let scale = 1;
    let rendered = original;
    for (let steps = 0; ; steps++) {
      const attempt = await encodeAt(rendered);
      if (!attempt || run !== runId) return null; // a newer edit replaced this one
      // Shrink when the limit can't be met, or only with blocky quality. File size follows pixel
      // area, so jump straight to about the size where QUALITY_FLOOR fits.
      const wantsSmaller = !attempt.fits || (attempt.quality != null && attempt.quality < QUALITY_FLOOR);
      const mayShrink =
        spec.allowDownscale && spec.maxBytes != null && wantsSmaller && steps < MAX_DOWNSCALE_STEPS &&
        rendered.width > 64 && rendered.height > 64;
      if (!mayShrink) {
        // PNG can't trade quality for size, so a shrink may overshoot. Win some of the pixels back
        // while the file is well under the limit (at most two tries).
        let best = attempt;
        let bestCanvas = rendered;
        for (let grow = 0; grow < 2; grow++) {
          const roomy =
            spec.format === 'png' && scale < 1 && best.fits && best.blob.size < spec.maxBytes * 0.93;
          if (!roomy) break;
          const tryScale = Math.min(1, scale * Math.sqrt(spec.maxBytes / best.blob.size) * 0.99);
          const bigger = atScale(tryScale);
          const retry = await encodeAt(bigger);
          if (!retry || run !== runId) return null;
          if (!retry.fits) break;
          best = retry;
          bestCanvas = bigger;
          scale = tryScale;
        }
        return done(best, bestCanvas);
      }
      scale *= Math.min(0.9, Math.sqrt(spec.maxBytes / Math.max(attempt.floorBytes, 1)) * 0.97);
      rendered = atScale(scale);
    }
  }


  /**
   * Some forms also set a minimum file size (Dhaka University: 30 KB). A plain photo can encode
   * smaller than that even at top quality, so the file is padded with JPG comment segments, which
   * every decoder skips. The picture itself is unchanged.
   */
  async function padJpeg(blob, minBytes) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return blob; // not a JPG
    // Insert after the JFIF header (APP0) when there is one, so the file still starts as a JFIF.
    let at = 2;
    if (bytes[2] === 0xff && bytes[3] === 0xe0) at = 4 + ((bytes[4] << 8) | bytes[5]);
    let missing = minBytes - bytes.length;
    const parts = [bytes.subarray(0, at)];
    while (missing > 0) {
      const payload = Math.min(65533, Math.max(1, missing - 4));
      const segment = new Uint8Array(4 + payload);
      segment[0] = 0xff;
      segment[1] = 0xfe; // COM: a comment, ignored when the image is shown
      segment[2] = (payload + 2) >> 8;
      segment[3] = (payload + 2) & 0xff;
      segment.fill(0x20, 4); // spaces
      parts.push(segment);
      missing -= segment.length;
    }
    parts.push(bytes.subarray(at));
    return new Blob(parts, { type: 'image/jpeg' });
  }

  // ---------- result ----------

  function addCheck(ok, text) {
    const li = document.createElement('li');
    li.className = ok ? 'ok' : 'bad';
    li.textContent = text;
    el.checks.appendChild(li);
  }

  function formatKb(bytes) {
    const kb = bytes / 1000;
    return (kb >= 100 ? Math.round(kb) : Math.round(kb * 10) / 10) + ' KB';
  }

  function showResult(result) {
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    resultUrl = URL.createObjectURL(result.blob);
    el.preview.src = resultUrl;
    el.preview.width = result.width;
    el.preview.height = result.height;

    el.checks.textContent = '';
    addCheck(true, `${result.width} × ${result.height} px`);
    const limit = result.spec.minKb
      ? ` (${result.spec.minKb}–${result.spec.maxKb} KB)`
      : result.spec.maxKb
        ? ` (${T.max} ${result.spec.maxKb} KB)`
        : '';
    const bigEnough = !result.spec.minBytes || result.blob.size >= result.spec.minBytes;
    addCheck(result.fits && bigEnough, formatKb(result.blob.size) + limit);
    addCheck(true, FORMATS[result.spec.format].label);
    addCheck(true, T.noLocation);

    const stem = preset.kind === 'custom' ? `image-${result.width}x${result.height}` : result.spec.fileStem;
    if (preset.kind === 'compress') {
      const kept = base && result.width === Math.round(cropRect().w);
      addCheck(true, kept ? T.sizeKept : T.sizeReduced);
    }
    el.download.href = resultUrl;
    el.download.download = `${stem}.${FORMATS[result.spec.format].ext}`;
    el.download.classList.toggle('is-waiting', false);
    showError(result.fits ? whiteNotice : result.spec.format === 'png' ? T.pngOverLimit : T.overLimit);
    el.result.hidden = false;
  }

  let slowTimer = 0;
  let fitStatusShown = false;

  function endFitStatus() {
    clearTimeout(slowTimer);
    if (fitStatusShown) {
      fitStatusShown = false;
      if (!whitening) showStatus('');
    }
  }

  function scheduleFit() {
    const run = ++runId;
    clearTimeout(fitTimer);
    el.download.classList.add('is-waiting');
    fitTimer = setTimeout(async () => {
      // Big photos take a few seconds to compress well; say so instead of looking stuck.
      clearTimeout(slowTimer);
      slowTimer = setTimeout(() => {
        if (run !== runId || whitening) return;
        fitStatusShown = true;
        showStatus(T.compressing);
      }, SLOW_FIT_MS);
      try {
        const result = await fit(run);
        if (result && result.spec.minBytes && result.blob.size < result.spec.minBytes && result.spec.format === 'jpg') {
          result.blob = await padJpeg(result.blob, result.spec.minBytes);
        }
        if (result && run === runId) showResult(result);
      } catch (_) {
        if (run === runId) showError(T.fitError);
      } finally {
        if (run === runId) endFitStatus();
      }
    }, FIT_DELAY_MS);
  }

  function refresh() {
    if (!base) return;
    drawStage();
    scheduleFit();
  }

  // ---------- presets ----------

  function specText(p) {
    const label = FORMATS[currentFormat].label;
    if (p.kind === 'custom') return T.customSpec.replace('{format}', label);
    if (p.kind === 'compress') {
      const kb = readInt(el.compressKb, 100000);
      return (kb ? T.compressSpec.replace('{kb}', String(kb)) : T.compressNoLimit).replace('{format}', label);
    }
    if (p.minKb) return `${p.width} × ${p.height} px · ${p.minKb}–${p.maxKb} KB · JPG`;
    return `${p.width} × ${p.height} px · ${T.max} ${p.maxKb} KB · JPG`;
  }

  /** A signature on paper: offers “Clean paper” instead of “White background”. */
  function isPaper(p) {
    return p.kind === 'signature' || Boolean(p.paper);
  }

  function selectPreset(id) {
    const found = PRESETS.find((p) => p.id === id);
    if (!found) return;
    preset = found;
    el.tabs.forEach((tab) => {
      const on = tab.dataset.preset === id;
      tab.classList.toggle('is-on', on);
      tab.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    el.spec.textContent = specText(preset);
    el.custom.hidden = preset.kind !== 'custom';
    el.compress.hidden = preset.kind !== 'compress';
    el.formats.hidden = preset.kind !== 'compress' && preset.kind !== 'custom';
    markShapes();
    markFormats();
    el.cleanWrap.hidden = !isPaper(preset);
    el.whiteWrap.hidden = isPaper(preset);

    // "Next: signature" either switches tab on this page or links to the signature page.
    const next = preset.next;
    el.next.hidden = !next;
    if (next) {
      el.next.textContent = next.label;
      el.next.href = next.href || '#';
      el.next.dataset.nextPreset = next.preset || '';
    }

    if (base) {
      resetView();
      layoutStage();
      refresh();
    }
  }

  // ---------- wiring ----------

  el.tabs.forEach((tab) => tab.addEventListener('click', () => selectPreset(tab.dataset.preset)));

  el.file.addEventListener('change', () => {
    loadFile(el.file.files && el.file.files[0]);
    el.file.value = ''; // picking the same file again should still work
  });

  el.change.addEventListener('click', () => el.file.click());

  /**
   * Forgets the photo and everything made from it, and goes back to "Choose a photo". The form's
   * settings (size, KB limit, format, shape) stay. Useful on shared computers.
   */
  function clearPhoto() {
    runId++; // drop any compressing still under way
    clearTimeout(fitTimer);
    endFitStatus();
    whitenRun++; // and any white-background job
    whitening = false;
    whiteNotice = '';
    base = null;
    cleaned = null;
    whitened = null;
    showStatus('');
    showError('');
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    resultUrl = null;
    el.preview.removeAttribute('src');
    el.download.removeAttribute('href');
    el.checks.textContent = '';
    const ctx = el.stage.getContext('2d');
    ctx.clearRect(0, 0, el.stage.width, el.stage.height);
    el.file.value = '';
    el.editor.hidden = true;
    el.result.hidden = true;
    el.pick.hidden = false;
  }

  el.remove.addEventListener('click', () => {
    clearPhoto();
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.file.focus({ preventScroll: true }); // keyboard users land on "Choose a photo"
  });

  el.zoom.addEventListener('input', () => {
    view.zoom = Math.pow(MAX_ZOOM, Number(el.zoom.value) / 100);
    refresh();
  });

  el.rotate.addEventListener('click', () => {
    if (!base) return;
    const turned = makeCanvas(base.height, base.width);
    const ctx = turned.getContext('2d');
    ctx.translate(turned.width, 0);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(base, 0, 0);
    base = turned;
    cleaned = null;
    whitened = null;
    resetView();
    layoutStage();
    refresh();
    if (whiteIsOn()) makeWhitened();
  });

  el.clean.addEventListener('change', refresh);

  el.white.addEventListener('change', () => {
    if (!base) return;
    whiteNotice = '';
    if (el.white.checked && !whitened) makeWhitened();
    else refresh();
  });

  function markChips() {
    el.chips.forEach((chip) => {
      const on = chip.dataset.kb === el.compressKb.value.trim();
      chip.classList.toggle('is-on', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function onCompressLimit() {
    markChips();
    el.spec.textContent = specText(preset);
    if (base) refresh();
  }

  /**
   * Shape buttons show for Compress to KB and Custom size, except when both a width and a height
   * are typed: those already fix the shape.
   */
  function markShapes() {
    const bothSides = readInt(el.customW, MAX_CUSTOM_PX) && readInt(el.customH, MAX_CUSTOM_PX);
    el.shapes.hidden = !(preset.kind === 'compress' || (preset.kind === 'custom' && !bothSides));
    el.shapeButtons.forEach((button) => {
      const on = button.dataset.shape === currentShape;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  el.shapeButtons.forEach((button) =>
    button.addEventListener('click', () => {
      currentShape = button.dataset.shape;
      markShapes();
      if (!base) return;
      resetView();
      layoutStage();
      refresh();
    })
  );

  function markFormats() {
    el.formatButtons.forEach((button) => {
      const on = button.dataset.format === currentFormat;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    el.pngHint.hidden = currentFormat !== 'png';
  }

  el.formatButtons.forEach((button) =>
    button.addEventListener('click', () => {
      currentFormat = button.dataset.format;
      markFormats();
      el.spec.textContent = specText(preset);
      if (base) refresh();
    })
  );

  el.compressKb.addEventListener('input', onCompressLimit);
  el.chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      el.compressKb.value = chip.dataset.kb;
      onCompressLimit();
    })
  );
  markChips();

  [el.customW, el.customH, el.customKb].forEach((input) =>
    input.addEventListener('input', () => {
      markShapes();
      if (!base) return;
      layoutStage();
      refresh();
    })
  );

  el.next.addEventListener('click', (e) => {
    const target = el.next.dataset.nextPreset;
    if (!target) return; // a normal link to another page
    e.preventDefault();
    clearPhoto();
    selectPreset(target);
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  ['dragenter', 'dragover'].forEach((type) =>
    root.addEventListener(type, (e) => {
      e.preventDefault();
      root.classList.add('is-dragging');
    })
  );
  ['dragleave', 'drop'].forEach((type) =>
    root.addEventListener(type, (e) => {
      e.preventDefault();
      root.classList.remove('is-dragging');
    })
  );
  root.addEventListener('drop', (e) => {
    const file = [...(e.dataTransfer ? e.dataTransfer.files : [])].find((f) => f.type.startsWith('image/'));
    if (file) loadFile(file);
  });

  document.addEventListener('paste', (e) => {
    const file = [...(e.clipboardData ? e.clipboardData.files : [])].find((f) => f.type.startsWith('image/'));
    if (file) loadFile(file);
  });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!base) return;
      layoutStage();
      drawStage();
    }, 120);
  });

  const wanted = new URLSearchParams(location.search).get('size');
  selectPreset(PRESETS.some((p) => p.id === wanted) ? wanted : PRESETS[0].id);
  root.classList.add('is-ready');
})();
