// Offline tests for POST /api/contact. No network.
import assert from 'node:assert/strict';
import worker from '../worker/index.js';
import {
  CONTACT_FROM,
  CONTACT_INBOX,
  allowContact,
  contactSubject,
  handleContact,
  resetContactLimits,
  validateContact
} from '../worker/contact.js';

const tests = [];
const test = (name, fn) => tests.push({ name, fn });

function env(overrides = {}) {
  return {
    TURNSTILE_SECRET: 'test-secret',
    CONTACT_EMAIL: { async send() { return { messageId: 'msg-1' }; } },
    ...overrides
  };
}

function post(body, headers = {}) {
  return new Request('https://openexamhub.org/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '203.0.113.10', ...headers },
    body: JSON.stringify(body)
  });
}

const valid = {
  name: 'Amina',
  email: 'amina@example.com',
  topic: 'general',
  message: 'The plan link for day three looks wrong.',
  turnstile: 'token-ok'
};

test('rejects a bad email and a missing topic without sending', async () => {
  resetContactLimits();
  let sent = 0;
  const res = await handleContact(post({ ...valid, email: 'not-an-email', topic: '' }), env({
    CONTACT_EMAIL: { async send() { sent += 1; return { messageId: 'x' }; } }
  }));
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(body.error, 'validation');
  assert.equal(body.fields.email, 'email');
  assert.equal(body.fields.topic, 'topic');
  assert.equal(sent, 0);
});

test('rejects a missing Turnstile token before siteverify', async () => {
  resetContactLimits();
  let verified = 0;
  globalThis.fetch = async () => { verified += 1; return new Response('{}'); };
  try {
    const res = await handleContact(post({ ...valid, turnstile: '' }), env());
    assert.equal(res.status, 400);
    assert.equal((await res.json()).error, 'turnstile');
    assert.equal(verified, 0);
  } finally {
    delete globalThis.fetch;
  }
});

test('rejects a Turnstile token the siteverify call does not accept', async () => {
  resetContactLimits();
  globalThis.fetch = async () => Response.json({ success: false });
  try {
    const res = await handleContact(post(valid), env());
    assert.equal(res.status, 400);
    assert.equal((await res.json()).error, 'turnstile');
  } finally {
    delete globalThis.fetch;
  }
});

test('a filled honeypot looks successful and does not send', async () => {
  resetContactLimits();
  let sent = 0;
  const res = await handleContact(post({ ...valid, company: 'spam inc' }), env({
    CONTACT_EMAIL: { async send() { sent += 1; return { messageId: 'x' }; } }
  }));
  assert.equal(res.status, 200);
  assert.equal((await res.json()).ok, true);
  assert.equal(sent, 0);
});

test('sends one note to the verified inbox with Reply-To set to the visitor', async () => {
  resetContactLimits();
  let payload = null;
  globalThis.fetch = async (url, init) => {
    assert.equal(url, 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
    assert.match(String(init.body), /secret=test-secret/);
    return Response.json({ success: true });
  };
  try {
    const res = await handleContact(post(valid), env({
      CONTACT_EMAIL: {
        async send(message) {
          payload = message;
          return { messageId: '<id@openexamhub.org>' };
        }
      }
    }));
    assert.equal(res.status, 200);
    assert.equal((await res.json()).ok, true);
    assert.equal(payload.to, CONTACT_INBOX);
    assert.deepEqual(payload.from, CONTACT_FROM);
    assert.equal(payload.replyTo, 'amina@example.com');
    assert.equal(payload.subject, '[OEH contact] General');
    assert.match(payload.text, /day three looks wrong/);
    assert.match(payload.text, /hello@openexamhub.org/);
  } finally {
    delete globalThis.fetch;
  }
});

test('the live check message uses the fixed test subject', () => {
  assert.equal(contactSubject('[OEH contact test]', 'support'), '[OEH contact test]');
  assert.equal(contactSubject('Hello there', 'legal'), '[OEH contact] Legal');
});

test('rate limit answers 429 on the sixth note from one IP', async () => {
  resetContactLimits();
  globalThis.fetch = async () => Response.json({ success: true });
  const limited = env();
  try {
    for (let i = 0; i < 5; i++) {
      const res = await handleContact(post({ ...valid, message: `note ${i}` }), limited);
      assert.equal(res.status, 200, `note ${i}`);
    }
    const blocked = await handleContact(post(valid), limited);
    assert.equal(blocked.status, 429);
    assert.equal((await blocked.json()).error, 'rate');
  } finally {
    delete globalThis.fetch;
  }
});

test('the Worker handles /api/contact itself and does not proxy it', async () => {
  resetContactLimits();
  const orig = globalThis.fetch;
  let proxied = false;
  globalThis.fetch = async (url) => {
    if (String(url).includes('vercel.app')) proxied = true;
    return Response.json({ success: true });
  };
  try {
    const res = await worker.fetch(post({ ...valid, email: 'nope' }), env());
    assert.equal(res.status, 400);
    assert.equal(proxied, false);
  } finally {
    globalThis.fetch = orig;
  }
});

test('validateContact accepts the four topics and nothing else', () => {
  for (const topic of ['general', 'support', 'partnership', 'legal']) {
    assert.equal(validateContact({ ...valid, topic }).ok, true);
  }
  assert.equal(validateContact({ ...valid, topic: 'billing' }).ok, false);
  assert.equal(validateContact({ ...valid, name: '  ' }).fields.name, 'name');
});

test('allowContact uses the binding when it is present', async () => {
  let key = '';
  const ok = await allowContact({ CONTACT_RATE_LIMIT: { async limit(arg) { key = arg.key; return { success: false }; } } }, '198.51.100.4');
  assert.equal(ok, false);
  assert.equal(key, '198.51.100.4');
});

let failed = 0;
for (const { name, fn } of tests) {
  try {
    await fn();
    console.log(`ok  ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`FAIL ${name}\n${err.stack || err.message}`);
  }
}
if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log(`\n${tests.length} passed`);
