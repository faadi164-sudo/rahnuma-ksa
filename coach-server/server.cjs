// Ready to Fly coach on WhatsApp (text version, v1).
// WhatsApp Cloud API webhook -> Claude -> WhatsApp reply.
// Instructions and facts: coach-brain.md (same folder). Serves livingksa.com/tools/ready-to-fly/ at /api/chat.
// Node 18+. No packages needed. Run: node server.cjs
//
// Environment variables (set these on the host, never in this file):
//   WA_TOKEN         Meta WhatsApp Cloud API access token
//   WA_PHONE_ID      Phone number ID from Meta (not the phone number itself)
//   WA_VERIFY_TOKEN  Any secret word you choose; paste the same word in Meta's webhook settings
//   ANTHROPIC_API_KEY
//   MODEL            optional, default claude-sonnet-5-5
//   PORT             optional, default 3000
//   ALLOWED_ORIGIN   optional, e.g. https://livingksa.com (lets that site call /api/chat)
//
// POST /api/chat answers the Ready to Fly page on livingksa.com. Set ALLOWED_ORIGIN=https://livingksa.com.

const http = require('http');
const fs = require('fs');
const path = require('path');

const brain = fs.readFileSync(path.join(__dirname, 'coach-brain.md'), 'utf8');
const PROMPT = brain.split('BEGIN PROMPT\n')[1].split('\nEND PROMPT')[0];
const MODEL = process.env.MODEL || 'claude-sonnet-5-5';
const chats = new Map(); // phone -> last messages. In memory only; a pilot should use a database with consent.

async function askClaude(from, text) {
  const h = chats.get(from) || [];
  h.push({ role: 'user', content: text });
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({ model: MODEL, max_tokens: 600, system: PROMPT, messages: h.slice(-12) }),
  });
  const j = await r.json();
  const answer = (j.content || []).map(c => c.text || '').join('').trim()
    || 'معذرت، ابھی جواب نہیں دے سکا۔ تھوڑی دیر بعد دوبارہ لکھیں۔';
  h.push({ role: 'assistant', content: answer });
  chats.set(from, h.slice(-12));
  return answer;
}

// Website chat: stateless, the page sends its own recent messages.
const hits = new Map(); // ip -> [timestamps], simple limit of 20 questions per 10 minutes
function limited(ip) {
  const now = Date.now(), h = (hits.get(ip) || []).filter(t => now - t < 600000);
  h.push(now); hits.set(ip, h); return h.length > 20;
}
async function webChat(messages, profile) {
  const clean = (Array.isArray(messages) ? messages : []).slice(-12)
    .filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
  while (clean.length && clean[0].role !== 'user') clean.shift();
  if (!clean.length || clean[clean.length - 1].role !== 'user') return 'اپنا سوال لکھیں۔';
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: 600, system: PROMPT + '\n\n' + String(profile || '').slice(0, 600), messages: clean }),
  });
  const j = await r.json();
  return (j.content || []).map(c => c.text || '').join('').trim() || 'معذرت، ابھی جواب نہیں دے سکا۔';
}

async function sendWhatsApp(to, body) {
  await fetch(`https://graph.facebook.com/v21.0/${process.env.WA_PHONE_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.WA_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', to, type: 'text', text: { body: body.slice(0, 4000) } }),
  });
}

async function handle(msg) {
  const from = msg.from;
  if (msg.type === 'text') return sendWhatsApp(from, await askClaude(from, msg.text.body));
  if (msg.type === 'audio') {
    // Step 2 (voice): download the media with GET /{media-id}, send it to an Urdu speech-to-text
    // service, pass the text to askClaude, turn the answer into audio with an Urdu voice
    // (for example Uplift AI or ElevenLabs), upload it and send type "audio". Until then:
    return sendWhatsApp(from, 'وائس نوٹ جلد شروع ہوں گے۔ ابھی اپنا سوال لکھ کر بھیجیں، اردو یا رومن اردو میں۔');
  }
  return sendWhatsApp(from, 'میں صرف لکھے ہوئے سوال سمجھتا ہوں۔ اپنا سوال لکھ کر بھیجیں۔');
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'GET' && url.pathname === '/webhook') {
    // Meta calls this once to check the webhook.
    const ok = url.searchParams.get('hub.verify_token') === process.env.WA_VERIFY_TOKEN;
    res.writeHead(ok ? 200 : 403);
    return res.end(ok ? url.searchParams.get('hub.challenge') : 'forbidden');
  }
  if (req.method === 'POST' && url.pathname === '/webhook') {
    let body = '';
    req.on('data', c => (body += c));
    req.on('end', () => {
      res.writeHead(200); res.end('ok'); // answer Meta fast, then work
      try {
        const msgs = JSON.parse(body).entry?.flatMap(e => e.changes.flatMap(c => c.value.messages || [])) || [];
        msgs.forEach(m => handle(m).catch(err => console.error('reply failed', err)));
      } catch (e) { console.error('bad webhook body', e); }
    });
    return;
  }
  const cors = { 'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGIN || '', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST' };
  if (url.pathname === '/api/chat' && req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  if (url.pathname === '/api/chat' && req.method === 'POST') {
    const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.socket.remoteAddress;
    if (limited(ip)) { res.writeHead(429, cors); return res.end(); }
    let body = '';
    req.on('data', c => { body += c; if (body.length > 50000) req.destroy(); });
    req.on('end', async () => {
      try {
        const { messages, profile } = JSON.parse(body);
        const text = await webChat(messages, profile);
        res.writeHead(200, { ...cors, 'content-type': 'application/json' }); res.end(JSON.stringify({ text }));
      } catch (e) { console.error(e); res.writeHead(500, cors); res.end(); }
    });
    return;
  }
  res.writeHead(404); res.end();
}).listen(process.env.PORT || 3000, () => console.log('Ready to Fly bot listening'));
