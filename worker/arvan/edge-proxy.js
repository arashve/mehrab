// Arvan Edge Compute entry point for /api/* and /uploads/* routes.
// Set API_ORIGIN to the direct origin of the existing Cloudflare Worker.
addEventListener('fetch', (event) => {
  event.respondWith(proxyRequest(event.request));
});

async function proxyRequest(request) {
  if (!env.API_ORIGIN) {
    return new Response('API_ORIGIN is not configured', { status: 503 });
  }

  const incoming = new URL(request.url);
  const upstream = new URL(env.API_ORIGIN);
  upstream.pathname = `${upstream.pathname.replace(/\/$/, '')}${incoming.pathname}`;
  upstream.search = incoming.search;

  try {
    return await fetch(new Request(upstream.toString(), request));
  } catch {
    return new Response('Upstream unavailable', { status: 502 });
  }
}
