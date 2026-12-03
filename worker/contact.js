// POST /api/contact. Validates the note, checks Turnstile and a per-IP limit, then sends it
// with the Email Routing send_email binding. The recipient is the verified destination that
// hello@openexamhub.org already forwards to. Routing rules are not touched here.

export const CONTACT_INBOX = 'elantaki.dijadiss@gmail.com';
export const CONTACT_FROM = { email: 'hello@openexamhub.org', name: 'OpenExam Hub' };

export const TOPICS = ['general', 'support', 'partnership', 'legal'];

const TOPIC_LABEL = {
  general: 'General',
  support: 'Support',
  partnership: 'Partnership',
  legal: 'Legal'
};

const TOPIC_MAILBOX = {
  general: 'hello@openexamhub.org',
  support: 'support@openexamhub.org',
  partnership: 'partners@openexamhub.org',
  legal: 'legal@openexamhub.org'
};

const EMAIL_RE = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const LIMIT = 5;
const WINDOW_MS = 60_000;

const buckets = new Map();

export function resetContactLimits() {
  buckets.clear();
}

function cleanLine(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

/** The one live delivery check uses this exact message so the subject is recognisable. */
export function contactSubject(message, topic) {
  if (String(message).trim() === '[OEH contact test]') return '[OEH contact test]';
  return `[OEH contact] ${TOPIC_LABEL[topic] || 'General'}`;
}

export function validateContact(input) {
  const company = String(input?.company ?? '');
  if (company.trim()) return { ok: true, honeypot: true };
  const name = cleanLine(input?.name, 80);
  const email = cleanLine(input?.email, 254).toLowerCase();
  const topic = String(input?.topic ?? '').trim();
  const message = String(input?.message ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  const fields = {};
  if (!name) fields.name = 'name';
  if (!EMAIL_RE.test(email)) fields.email = 'email';
  if (!TOPICS.includes(topic)) fields.topic = 'topic';
  if (!message || message.length > 4000) fields.message = 'message';
  if (Object.keys(fields).length) return { ok: false, error: 'validation', fields };
  const turnstile = String(input?.turnstile ?? '').trim();
  if (!turnstile || turnstile.length > 2048) return { ok: false, error: 'turnstile', fields: {} };
  return { ok: true, value: { name, email, topic, message, turnstile } };
}

export function contactText(value) {
  return [
    value.message,
    '',
    '—',
    `${value.name} <${value.email}>`,
    `Topic: ${TOPIC_LABEL[value.topic]} (${TOPIC_MAILBOX[value.topic]})`,
    'Sent from the contact form on https://openexamhub.org/contact'
  ].join('\n');
}

export async function allowContact(env, ip) {
  const key = String(ip || 'unknown').slice(0, 80);
  const limiter = env && env.CONTACT_RATE_LIMIT;
  if (limiter && typeof limiter.limit === 'function') {
    const result = await limiter.limit({ key });
    return Boolean(result && result.success);
  }
  const now = Date.now();
  const hits = (buckets.get(key) || []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= LIMIT) {
    buckets.set(key, hits);
    return false;
  }
  hits.push(now);
  buckets.set(key, hits);
  return true;
}

function json(body, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

function originAllowed(origin) {
  if (!origin) return true;
  if (origin === 'https://openexamhub.org' || origin === 'https://staging.openexamhub.org') return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

async function readJson(request) {
  const type = request.headers.get('content-type') || '';
  if (!type.toLowerCase().includes('application/json')) return { error: 'validation' };
  const text = await request.text();
  if (text.length > 20_000) return { error: 'validation' };
  try {
    const data = JSON.parse(text);
    if (!data || typeof data !== 'object' || Array.isArray(data)) return { error: 'validation' };
    return { data };
  } catch {
    return { error: 'validation' };
  }
}

async function siteverify(token, secret, ip, fetchImpl) {
  const body = new URLSearchParams();
  body.set('secret', secret);
  body.set('response', token);
  if (ip) body.set('remoteip', ip);
  const res = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body
  });
  if (!res.ok) return false;
  const data = await res.json();
  return data?.success === true;
}

export async function handleContact(request, env, deps = {}) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } });
  }
  if (!originAllowed(request.headers.get('origin'))) return json({ ok: false, error: 'validation' }, 403);
  const parsed = await readJson(request);
  if (parsed.error) return json({ ok: false, error: 'validation', fields: {} }, 400);
  const checked = validateContact(parsed.data);
  if (checked.honeypot) return json({ ok: true });
  if (!checked.ok && checked.error === 'validation') return json({ ok: false, error: 'validation', fields: checked.fields }, 400);

  const ip = request.headers.get('cf-connecting-ip') || '';
  if (!(await allowContact(env, ip))) return json({ ok: false, error: 'rate' }, 429);
  if (!checked.ok) return json({ ok: false, error: checked.error, fields: checked.fields || {} }, 400);

  const secret = env && env.TURNSTILE_SECRET;
  if (!secret || !env.CONTACT_EMAIL || typeof env.CONTACT_EMAIL.send !== 'function') {
    return json({ ok: false, error: 'unavailable' }, 503);
  }
  let passed = false;
  try {
    passed = await siteverify(checked.value.turnstile, secret, ip, deps.fetchImpl || fetch);
  } catch (err) {
    console.error(JSON.stringify({ msg: 'contact turnstile failed', error: String(err && err.message || err) }));
    return json({ ok: false, error: 'turnstile' }, 400);
  }
  if (!passed) return json({ ok: false, error: 'turnstile' }, 400);

  const value = checked.value;
  try {
    const result = await env.CONTACT_EMAIL.send({
      to: CONTACT_INBOX,
      from: CONTACT_FROM,
      replyTo: value.email,
      subject: contactSubject(value.message, value.topic),
      text: contactText(value)
    });
    if (!result || typeof result.messageId !== 'string' || !result.messageId) {
      return json({ ok: false, error: 'send' }, 502);
    }
    return json({ ok: true });
  } catch (err) {
    console.error(JSON.stringify({ msg: 'contact send failed', code: err && err.code ? String(err.code) : 'unknown' }));
    return json({ ok: false, error: 'send' }, 502);
  }
}
