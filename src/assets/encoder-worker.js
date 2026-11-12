/*
 * Background worker that makes the image files, so the page stays responsive:
 * - JPG with MozJPEG, which packs the same picture into about a quarter less space than the
 *   browser's own JPG encoder. Under a KB limit that means a sharper photo.
 * - WEBP with libwebp.
 * - PNG optimised with OxiPNG, which makes the same lossless file about a third smaller.
 *
 * JPG and WEBP are slow on big photos, so their quality is searched on a small copy first
 * ("proxy"), and only one to three encodes are done at full size.
 *
 * Message in:  { id, format: 'jpg' | 'webp' | 'png', full, proxy, maxBytes, floorQuality }
 *              full, proxy: ImageData (proxy is null when the photo is already small, and for PNG)
 * Messages out: { id, type: 'loaded' }   the encoder is downloaded; encoding starts
 *               { id, type: 'done', buffer, quality, fits, floorBytes }
 *               quality is null for PNG; floorBytes estimates the full-size file at floorQuality,
 *               to decide on shrinking
 *               { id, type: 'error', message }
 */

const ENCODER_URLS = {
  jpg: 'https://cdn.jsdelivr.net/npm/@jsquash/jpeg@1.6.0/encode.js/+esm',
  webp: 'https://cdn.jsdelivr.net/npm/@jsquash/webp@1.5.0/encode.js/+esm',
  png: 'https://cdn.jsdelivr.net/npm/@jsquash/oxipng@2.3.0/optimise.js/+esm',
};
const PNG_LEVEL = 2; // OxiPNG effort: higher is a little smaller but much slower
const MIN_QUALITY = 30;
const MAX_QUALITY = 95;
const NO_LIMIT_QUALITY = 92;
const MAX_FULL_ENCODES = 4;
const GOOD_ENOUGH = 0.9; // a fitting file this close to the limit is accepted without another try

const encoders = new Map(); // format -> promise of the encode function

function getEncoder(format) {
  if (!encoders.has(format)) {
    const promise = import(ENCODER_URLS[format]).then((module) => module.default);
    encoders.set(format, promise);
    promise.catch(() => encoders.delete(format));
  }
  return encoders.get(format);
}

async function encodeToFit(encode, full, proxy, maxBytes, floorQuality) {
  if (maxBytes == null) {
    const buffer = await encode(full, { quality: NO_LIMIT_QUALITY });
    return { buffer, quality: NO_LIMIT_QUALITY, fits: true, floorBytes: buffer.byteLength };
  }

  const small = proxy || full;
  const proxyCache = new Map(); // quality -> encoded proxy
  const proxyAt = async (q) => {
    if (!proxyCache.has(q)) proxyCache.set(q, await encode(small, { quality: q }));
    return proxyCache.get(q);
  };
  const fullAt = proxy ? (q) => encode(full, { quality: q }) : proxyAt;

  // Highest quality whose proxy file stays under a limit, or null if none does.
  const bestUnder = async (limit) => {
    if ((await proxyAt(MAX_QUALITY)).byteLength <= limit) return MAX_QUALITY;
    if ((await proxyAt(MIN_QUALITY)).byteLength > limit) return null;
    let low = MIN_QUALITY; // fits
    let high = MAX_QUALITY; // does not fit
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if ((await proxyAt(mid)).byteLength <= limit) low = mid;
      else high = mid;
    }
    return low;
  };

  // File size grows with pixel area, so start from the area ratio, then correct it with each
  // full-size encode.
  let scale = proxy ? (full.width * full.height) / (proxy.width * proxy.height) : 1;
  const tried = new Map(); // quality -> encoded full-size file
  let best = null;
  for (let i = 0; i < MAX_FULL_ENCODES; i++) {
    const q = (await bestUnder(maxBytes / scale)) ?? MIN_QUALITY;
    if (tried.has(q)) break;
    const buffer = await fullAt(q);
    tried.set(q, buffer);
    if (buffer.byteLength <= maxBytes && (!best || q > best.quality)) best = { buffer, quality: q };
    if (!proxy) break; // sizes were measured on the photo itself, so they are exact
    scale = buffer.byteLength / (await proxyAt(q)).byteLength;
    if (buffer.byteLength <= maxBytes && buffer.byteLength >= maxBytes * GOOD_ENOUGH) break;
  }

  const floorBytes = (await proxyAt(floorQuality)).byteLength * scale;
  if (best) return { ...best, fits: true, floorBytes };
  const buffer = tried.get(MIN_QUALITY) || (await fullAt(MIN_QUALITY));
  return { buffer, quality: MIN_QUALITY, fits: buffer.byteLength <= maxBytes, floorBytes };
}

self.onmessage = async (event) => {
  const { id, format, full, proxy, maxBytes, floorQuality } = event.data;
  try {
    const encode = await getEncoder(format);
    self.postMessage({ id, type: 'loaded' }); // the page stops its download timer here
    let result;
    if (format === 'png') {
      const buffer = await encode(full, { level: PNG_LEVEL });
      const fits = maxBytes == null || buffer.byteLength <= maxBytes;
      result = { buffer, quality: null, fits, floorBytes: buffer.byteLength };
    } else {
      result = await encodeToFit(encode, full, proxy, maxBytes, floorQuality);
    }
    // A fresh copy, so the buffer can be handed over instead of copied again.
    const buffer = result.buffer.slice(0);
    self.postMessage({ id, type: 'done', ...result, buffer }, [buffer]);
  } catch (error) {
    self.postMessage({ id, type: 'error', message: String((error && error.message) || error) });
  }
};
