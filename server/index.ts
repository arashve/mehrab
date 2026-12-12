import 'dotenv/config';
import express from 'express';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { readContentOverrides, uploadsDirectory } from './content-store.ts';
import { startTelegramBot } from './telegram.ts';

const app = express();
const port = Number(process.env.PORT ?? 8787);
const distDirectory = path.resolve('dist');

app.disable('x-powered-by');
app.use((_request, response, next) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.get('/api/health', (_request, response) => {
  response.json({ ok: true });
});

app.get('/api/site-content', async (_request, response, next) => {
  try {
    response.setHeader('Cache-Control', 'no-store');
    response.json({ overrides: await readContentOverrides() });
  } catch (error) {
    next(error);
  }
});

app.use('/uploads', express.static(uploadsDirectory, { dotfiles: 'deny', fallthrough: false }));
app.use('/api', (_request, response) => response.status(404).json({ error: 'Not found' }));

if (existsSync(distDirectory)) {
  app.use(express.static(distDirectory, { index: false }));
  app.get('*', (_request, response) => response.sendFile(path.join(distDirectory, 'index.html')));
}

app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
  console.error('Request failed:', error instanceof Error ? error.message : 'Unknown error');
  if (!response.headersSent) {
    const statusCode =
      error && typeof error === 'object' && 'statusCode' in error && typeof error.statusCode === 'number'
        ? error.statusCode
        : error && typeof error === 'object' && 'status' in error && typeof error.status === 'number'
          ? error.status
          : 500;
    response.status(statusCode).json({ error: statusCode === 404 ? 'Not found' : 'Internal server error' });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.info(`Mehrab content server listening on port ${port}.`);
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const adminIds = new Set(
    (process.env.TELEGRAM_ADMIN_IDS ?? '')
      .split(',')
      .map((value) => Number(value.trim()))
      .filter((value) => Number.isSafeInteger(value) && value > 0),
  );
  void startTelegramBot(token ?? '', adminIds);
});
