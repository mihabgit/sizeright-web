/**
 * Total visit counter, served at /api/visits by Cloudflare Pages Functions.
 *
 * GET  returns { total }.
 * POST adds one visit and returns the new { total }. The page sends it once per browser session,
 *      so reloading or moving between pages doesn't count again.
 *
 * Only a single number is stored: no IP address, cookie or anything else about the visitor.
 */

const HEADERS = { 'content-type': 'application/json', 'cache-control': 'no-store' };

function reply(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: HEADERS });
}

export async function onRequestGet({ env }) {
  const row = await env.DB.prepare('SELECT count FROM visits WHERE id = 1').first();
  return reply({ total: row ? row.count : 0 });
}

export async function onRequestPost({ env, request }) {
  // Count only visits from this site's own pages, not requests sent from elsewhere.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply({ error: 'forbidden' }, 403);
  const row = await env.DB.prepare(
    'INSERT INTO visits (id, count) VALUES (1, 1) ON CONFLICT(id) DO UPDATE SET count = count + 1 RETURNING count'
  ).first();
  return reply({ total: row.count });
}
