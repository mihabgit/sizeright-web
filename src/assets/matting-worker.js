/*
 * Background worker for White background. It loads MODNet, a portrait matting model, through
 * Transformers.js and works out how much of each pixel is the person. Running here keeps the page
 * responsive, so its progress bar keeps moving while the model works. The photo never leaves the
 * device: the worker receives the pixels from the page and sends back only the matte.
 *
 * Messages in:  { id, pixels, width, height }   pixels: RGBA bytes
 * Messages out: { type: 'progress', value }     0..1 while files download (first use only)
 *               { id, type: 'working' }         the model is running on the photo
 *               { id, type: 'done', matte, width, height }   matte: 0..1 per pixel
 *               { id, type: 'error', message }
 */

const TRANSFORMERS_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
const MATTING_MODEL = 'Xenova/modnet'; // Apache 2.0, downloaded from Hugging Face
// The runtime Transformers.js loads, fetched early so its download can show progress. The sizes
// are the unpacked files, used because the server may report a compressed size or none.
const RUNTIME_WASM_URL = TRANSFORMERS_URL + '/dist/ort-wasm-simd-threaded.jsep.wasm';
const RUNTIME_WASM_BYTES = 21_600_000;
const MODEL_BYTES = 6_630_000;

let ready = null;

/** Downloads a file, reporting bytes as they arrive. The browser keeps it in its cache. */
async function fetchWithProgress(url, onBytes) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('download failed');
  if (!response.body) {
    await response.arrayBuffer();
    return;
  }
  const reader = response.body.getReader();
  let loaded = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    loaded += value.length;
    onBytes(loaded);
  }
}

function load() {
  if (!ready) {
    ready = (async () => {
      const got = { runtime: 0, model: 0 };
      const report = () => {
        const value = Math.min(0.99, (got.runtime + got.model) / (RUNTIME_WASM_BYTES + MODEL_BYTES));
        self.postMessage({ type: 'progress', value });
      };
      report();
      const [lib] = await Promise.all([
        import(TRANSFORMERS_URL),
        // A failed early fetch is fine: the runtime fetches the file itself later.
        fetchWithProgress(RUNTIME_WASM_URL, (bytes) => {
          got.runtime = Math.min(bytes, RUNTIME_WASM_BYTES);
          report();
        }).catch(() => {}),
      ]);
      lib.env.allowLocalModels = false;
      const [model, processor] = await Promise.all([
        lib.AutoModel.from_pretrained(MATTING_MODEL, {
          dtype: 'uint8',
          progress_callback: (event) => {
            if (event.status === 'progress' && /\.onnx$/.test(event.file || '')) {
              got.model = Math.min(event.loaded || 0, MODEL_BYTES);
              report();
            }
          },
        }),
        lib.AutoProcessor.from_pretrained(MATTING_MODEL),
      ]);
      return { lib, model, processor };
    })();
    // A failed download should not block a later retry.
    ready.catch(() => {
      ready = null;
    });
  }
  return ready;
}

self.onmessage = async (event) => {
  const { id, pixels, width, height } = event.data;
  try {
    const { lib, model, processor } = await load();
    self.postMessage({ id, type: 'working' });
    // The processor scales the photo to the model's working size (about 512 px on the short side).
    const input = new lib.RawImage(pixels, width, height, 4).rgb();
    const { pixel_values } = await processor(input);
    const { output } = await model({ input: pixel_values });
    const [, , mh, mw] = output.dims;
    const matte = Float32Array.from(output.data);
    if (output.dispose) output.dispose();
    if (pixel_values.dispose) pixel_values.dispose();
    self.postMessage({ id, type: 'done', matte, width: mw, height: mh }, [matte.buffer]);
  } catch (error) {
    self.postMessage({ id, type: 'error', message: String((error && error.message) || error) });
  }
};
