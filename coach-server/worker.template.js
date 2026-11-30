// Ready to Fly coach: Cloudflare Worker that gives AI answers to livingksa.com/tools/ready-to-fly/.
// GENERATED FILE CONTENT: worker.js is built from this template and coach-brain.md by
// `node coach-server/build-worker.mjs`. Edit those two files, not worker.js.
//
// Settings (Cloudflare dashboard > your Worker > Settings > Variables and Secrets):
//   ANTHROPIC_API_KEY  (type: Secret)  your key from console.anthropic.com
//   MODEL              (optional)      default claude-sonnet-5-5

const PROMPT = __PROMPT__;
const ALLOWED = ['https://livingksa.com', 'https://www.livingksa.com'];
const hits = new Map(); // simple per-visitor limit, per Worker instance

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type',
    Vary: 'Origin',
  };
}
function limited(ip) {
  const now = Date.now();
  const h = (hits.get(ip) || []).filter((t) => now - t < 600000);
  h.push(now);
  hits.set(ip, h);
  return h.length > 20; // 20 questions per 10 minutes
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const head = cors(origin);
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: head });
    if (req.method === 'GET' && url.pathname === '/') {
      return new Response(env.ANTHROPIC_API_KEY ? 'Ready to Fly coach: OK' : 'Ready to Fly coach: ANTHROPIC_API_KEY is not set', { headers: head });
    }
    if (req.method !== 'POST' || url.pathname !== '/api/chat') return new Response('Not found', { status: 404, headers: head });
    if (!ALLOWED.includes(origin)) return new Response('Forbidden', { status: 403, headers: head });
    if (limited(req.headers.get('CF-Connecting-IP') || 'x')) return new Response('Too many questions', { status: 429, headers: head });

    let body;
    try { body = await req.json(); } catch { return new Response('Bad request', { status: 400, headers: head }); }
    const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-12)
      .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));
    while (msgs.length && msgs[0].role !== 'user') msgs.shift();
    if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return new Response('Bad request', { status: 400, headers: head });

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: env.MODEL || 'claude-sonnet-5-5',
        max_tokens: 600,
        system: PROMPT + '\n\n' + String(body.profile || '').slice(0, 600),
        messages: msgs,
      }),
    });
    if (!r.ok) {
      console.log('Anthropic error', r.status, await r.text());
      return new Response('Upstream error', { status: 502, headers: head });
    }
    const j = await r.json();
    const text = (j.content || []).map((c) => c.text || '').join('').trim();
    return Response.json({ text: text || 'معذرت، ابھی جواب نہیں دے سکا۔' }, { headers: head });
  },
};
