# Ready to Fly coach server

The page at `/tools/ready-to-fly/` (and `/ur/tools/ready-to-fly/`) works on its own: checklists, facts and built-in answers need no server. This small server adds AI answers in Urdu, Roman Urdu or English, and also answers WhatsApp messages once a WhatsApp Business number is connected.

GitHub Pages only serves static files, so the AI part runs somewhere else.

## Recommended: Cloudflare Worker (free, no server to manage)

`worker.js` is one file you paste into Cloudflare. Its free plan allows 100,000 requests a day.

1. dash.cloudflare.com → sign up (free) → **Compute (Workers)** → **Create** → **Start with Hello World** → name it `ready-to-fly` → **Deploy**.
2. **Edit code**, delete everything, paste the whole of [`worker.js`](https://raw.githubusercontent.com/faadi164-sudo/rahnuma-ksa/main/coach-server/worker.js), then **Deploy**.
3. Worker → **Settings** → **Variables and Secrets** → **Add** → type **Secret**, name `ANTHROPIC_API_KEY`, value: your key → **Deploy**.
4. Open the Worker's address (like `https://ready-to-fly.NAME.workers.dev/`). It should say `Ready to Fly coach: OK`.
5. Put that address plus `/api/chat` into `coachApiUrl` in `src/site.ts` and push.

Only livingksa.com may call it, and each visitor gets 20 questions per 10 minutes.

After editing `coach-brain.md`, run `node coach-server/build-worker.mjs` and paste the new `worker.js` into Cloudflare again.

## Alternative: Node server (also answers WhatsApp)

`server.cjs` runs on Render, Railway or Fly.io (Node 18+, no packages; `.cjs` because the site package is an ES module).

1. Create a web service from this repository with root folder `coach-server` and start command `node server.cjs`.
2. Set these environment variables on the host (never commit them):
   - `ANTHROPIC_API_KEY`: from console.anthropic.com
   - `ALLOWED_ORIGIN`: `https://livingksa.com`
   - for WhatsApp only: `WA_TOKEN`, `WA_PHONE_ID`, `WA_VERIFY_TOKEN`
3. Put the server's address plus `/api/chat` into `coachApiUrl` in `src/site.ts`, for example `https://ready-to-fly.onrender.com/api/chat`, and push. The page then shows AI answers.

Visitors are limited to 20 questions per 10 minutes each. Also set a monthly spend limit in the Anthropic console (Settings → Limits).

## Change what the coach says

Edit `coach-server/coach-brain.md` (the text between `BEGIN PROMPT` and `END PROMPT`). Facts are tagged [OFFICIAL], [NEWS] or [CONFIRM]; the coach tells workers to confirm anything not official. The checklists on the page are in `src/data/ready-to-fly.ts`. Keep the two in step.

## Before a public launch

- Check Meta's `X-Hub-Signature-256` on WhatsApp webhooks.
- Decide what chats are stored, with the user's consent. The server keeps WhatsApp history in memory only.
