const publicBaseUrl = process.argv[2]?.replace(/\/$/, '');
const telegramToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
const telegramSecret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
const baleToken = process.env.BALE_BOT_TOKEN?.trim();
const baleSecret = process.env.BALE_WEBHOOK_SECRET?.trim();

if (!publicBaseUrl || !publicBaseUrl.startsWith('https://')) {
  throw new Error('Pass the deployed HTTPS base URL, for example https://novinmehrab.ir.');
}

if (telegramToken) {
  if (!telegramSecret || !/^[A-Za-z0-9_-]{1,256}$/.test(telegramSecret)) {
    throw new Error('TELEGRAM_WEBHOOK_SECRET must use 1–256 letters, numbers, _ or -.');
  }
  const response = await fetch(`https://api.telegram.org/bot${telegramToken}/setWebhook`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      url: `${publicBaseUrl}/api/telegram/webhook`,
      secret_token: telegramSecret,
      allowed_updates: ['message'],
    }),
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error(`telegram webhook setup failed: ${result.description ?? response.status}`);
  process.stdout.write('telegram webhook configured.\n');
}

if (baleToken) {
  if (!baleSecret || !/^[A-Za-z0-9_-]{32,128}$/.test(baleSecret)) {
    throw new Error('BALE_WEBHOOK_SECRET must use 32–128 letters, numbers, _ or -.');
  }
  const response = await fetch(`https://tapi.bale.ai/bot${baleToken}/setWebhook`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ url: `${publicBaseUrl}/api/bale/${baleSecret}` }),
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error(`bale webhook setup failed: ${result.description ?? response.status}`);
  process.stdout.write('bale webhook configured.\n');
}

if (!telegramToken && !baleToken) {
  throw new Error('Set at least one bot token in .dev.vars before running this script.');
}
