/* eslint-env serviceworker */

import { routes } from './routes.js';
import { assert } from './assertions.js';

routes.set('/request/bot-detection/not-a-bot', async (event) => {
  const req = event.request;
  assert(req.botAnalyzed, false);
  assert(req.botDetected, false);
  assert(req.botName, null);
  assert(req.botCategory, null);
  assert(req.botVerified, null);
  return new Response('ok');
});

routes.set('/request/bot-detection/got-a-bot', async (event) => {
  const req = event.request;
  assert(req.botAnalyzed, true);
  assert(req.botDetected, true);
  assert(req.botName, 'BadBot');
  assert(req.botCategory, 'headless');
  assert(req.botVerified, true);
  return new Response('ok');
});

routes.set('/request/bot-detection/verified-false', async (event) => {
  const req = event.request;
  assert(req.botVerified, false);
  return new Response('ok');
});
