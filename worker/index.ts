import type { Env } from './env';
import { createD1ContentRepository, createD1BotStateRepository } from './adapters/d1';
import { createR2MediaStore } from './adapters/r2';
import { handleRequest } from './http/router';
import { jsonResponse } from './http/response';
import { escapeError } from './errors';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    try {
      return await handleRequest(request, env, {
        content: createD1ContentRepository(env.DB),
        botState: createD1BotStateRepository(env.DB),
        media: createR2MediaStore(env.MEDIA),
      });
    } catch (error) {
      console.error('Request failed:', escapeError(error));
      return jsonResponse({ error: 'Internal server error' }, 500);
    }
  },
} satisfies ExportedHandler<Env>;
