import type { BotEnvironment as Env } from '../bots/config';
import type { Services } from '../ports';
import { handleWebhook } from '../bots/webhook';
import { jsonResponse } from './response';

export async function handleRequest(request: Request, env: Env, services: Services): Promise<Response> {
  const url = new URL(request.url);
  if (url.pathname === '/api/health' && request.method === 'GET') return jsonResponse({ ok: true });
  if (url.pathname === '/api/site-content' && request.method === 'GET') {
    return jsonResponse({ overrides: await services.content.readAll() });
  }
  if (url.pathname === '/api/telegram/webhook' && request.method === 'POST') {
    return handleWebhook(request, env, services, 'telegram');
  }
  if (
    env.BALE_WEBHOOK_SECRET &&
    url.pathname === `/api/bale/${env.BALE_WEBHOOK_SECRET}` &&
    request.method === 'POST'
  ) {
    return handleWebhook(request, env, services, 'bale');
  }
  if (url.pathname.startsWith('/uploads/') && request.method === 'GET') {
    const key = url.pathname.slice('/uploads/'.length);
    if (!/^[0-9a-f-]{36}\.(?:jpg|jpeg|png|webp)$/.test(key)) return new Response('Not found', { status: 404 });
    const object = await services.media.get(key);
    if (!object) return new Response('Not found', { status: 404 });
    const headers = object.headers;
    headers.set('cache-control', 'public, max-age=31536000, immutable');
    headers.set('x-content-type-options', 'nosniff');
    return new Response(object.body, { headers });
  }
  if (url.pathname.startsWith('/api/')) return jsonResponse({ error: 'Not found' }, 404);
  return new Response('Not found', { status: 404 });
}
