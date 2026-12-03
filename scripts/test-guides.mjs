/**
 * The reusable exam-guide template, and the TEF page built from it.
 * Numbers in the NCLC table must match src/tools/clbData.js, which is the IRCC grid.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TEF_GUIDE } from '../src/seo/guides/tef.js';
import { GUIDES, guideBySlug, guideJsonLd } from '../src/seo/guides/registry.js';
import { isIsoDate } from '../src/seo/guides/schema.js';
import { TABLES } from '../src/tools/clbData.js';
import { indexablePaths } from '../src/seo/site.js';
import { ENABLED_LOCALES } from '../src/i18n/locales.js';
import { isPagePublished } from '../src/i18n/publish.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const built = process.argv.includes('--built');
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ok  ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`  FAIL  ${name}`);
    console.error(`        ${err.message}`);
  }
}

function walkStrings(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => walkStrings(item, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((item) => walkStrings(item, out));
  return out;
}

test('only registered guides are served, and TEF is one of them', () => {
  assert.equal(guideBySlug('tef-canada'), TEF_GUIDE);
  assert.equal(guideBySlug('tcf-canada'), null);
  assert.equal(guideBySlug('nope'), null);
  assert.ok(GUIDES['tef-canada']);
});

test('TEF guide dates, plans and links are filled in, with no prices', () => {
  assert.equal(isIsoDate(TEF_GUIDE.lastReviewed), true);
  assert.ok(TEF_GUIDE.decision.steps.length >= 5);
  assert.deepEqual(TEF_GUIDE.plans.items.map((p) => p.id), ['4-week', '8-week', '12-week']);
  for (const plan of TEF_GUIDE.plans.items) {
    assert.ok(plan.weeks.length >= 4, plan.id);
    for (const week of plan.weeks) {
      assert.ok(week.name && week.text, week.name);
    }
  }
  assert.ok(TEF_GUIDE.faq.length >= 5);
  for (const item of TEF_GUIDE.faq) {
    assert.ok(item.q && item.a);
    assert.equal(item.a.includes('€') || item.a.includes('$'), false);
  }
  for (const item of TEF_GUIDE.links.items) {
    assert.match(item.url, /^https:\/\//);
    assert.equal(isIsoDate(item.lastChecked), true, item.url);
    assert.ok(item.label);
  }
  const blob = walkStrings(TEF_GUIDE).join('\n');
  assert.equal(blob.includes('€'), false);
  assert.equal(/\$\d/.test(blob), false);
  assert.equal(/testimonial/i.test(blob), false);
});

test('the printed NCLC grid is the IRCC Express Entry table, not a second copy', () => {
  const table = TABLES.TEF_EXPRESS_ENTRY;
  const skills = ['speaking', 'listening', 'reading', 'writing'];
  assert.deepEqual(
    TEF_GUIDE.scoring.table.rows,
    [10, 9, 8, 7, 6, 5, 4].map((level) => [
      String(level),
      ...skills.map((id) => {
        const row = table.bands[id].find((b) => b.level === level);
        return `${row.min}–${row.max}`;
      })
    ])
  );
  const nclc7 = TEF_GUIDE.faq.find((item) => item.q.includes('NCLC 7'));
  assert.ok(nclc7.a.includes('310–348'), 'speaking/writing NCLC 7');
  assert.ok(nclc7.a.includes('249–279'), 'listening NCLC 7');
  assert.ok(nclc7.a.includes('207–232'), 'reading NCLC 7');
});

test('Article and HowTo JSON-LD repeat the visible steps', () => {
  const blocks = guideJsonLd(TEF_GUIDE, {
    url: 'https://openexamhub.org/exams/tef-canada',
    description: 'desc'
  });
  const types = blocks.map((b) => b['@type']);
  assert.ok(types.includes('Article'));
  assert.equal(types.filter((t) => t === 'HowTo').length, 1 + TEF_GUIDE.plans.items.length);
  const article = blocks.find((b) => b['@type'] === 'Article');
  assert.equal(article.headline, TEF_GUIDE.h1);
  assert.equal(article.dateModified, TEF_GUIDE.lastReviewed);
  assert.equal(article.author.name, 'Jadiss EL ANTAKI');
  const which = blocks.find((b) => b['@id'].endsWith('#which-version'));
  assert.deepEqual(which.step.map((s) => s.text), TEF_GUIDE.decision.steps.map((s) => s.text));
  const four = blocks.find((b) => b['@id'].endsWith('#plan-4-week'));
  assert.equal(four.totalTime, 'P4W');
  assert.deepEqual(four.step.map((s) => s.name), TEF_GUIDE.plans.items[0].weeks.map((w) => w.name));
});

test('the TEF guide URL stays in the sitemap set', () => {
  assert.ok(indexablePaths().includes('/exams/tef-canada'));
});

if (built) {
  const dist = path.join(root, 'dist');
  const read = (rel) => fs.readFileSync(path.join(dist, rel), 'utf8');
  test('the built TEF guide is prerendered, cited, and free of ads', () => {
    const html = read('exams/tef-canada/index.html');
    assert.match(html, /<link rel="canonical" href="https:\/\/openexamhub\.org\/exams\/tef-canada"/);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
    assert.ok(html.includes(TEF_GUIDE.h1));
    assert.ok(html.includes('Last reviewed:'));
    assert.ok(html.includes(`datetime="${TEF_GUIDE.lastReviewed}"`) || html.includes(`dateTime="${TEF_GUIDE.lastReviewed}"`));
    assert.ok(html.includes('Last checked:'));
    assert.ok(html.includes('Turn this into a TEF Canada study plan'));
    assert.ok(html.includes('href="/app?exam=TEF_CANADA"'));
    assert.ok(html.includes('href="/tools/clb-converter"'));
    assert.ok(html.includes('href="/compare/tef-vs-tcf"'));
    assert.ok(html.includes('href="/exams/tef-canada/30-day-study-plan"'));
    assert.ok(html.includes('min-h-11'));
    assert.doesNotMatch(html, /pagead2\.googlesyndication|adsbygoogle/);
    assert.doesNotMatch(html, /<script type="module"/);
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const types = blocks.map((b) => b['@type']);
    for (const need of ['Article', 'HowTo', 'FAQPage', 'WebPage']) {
      assert.ok(types.includes(need), need);
    }
    const faq = blocks.find((b) => b['@type'] === 'FAQPage');
    assert.equal(faq.mainEntity.length, TEF_GUIDE.faq.length);
    const text = html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
    for (const item of TEF_GUIDE.faq) {
      assert.ok(text.includes(item.q), item.q);
      assert.ok(text.includes(item.a), item.a.slice(0, 80));
    }
    for (const step of TEF_GUIDE.decision.steps) {
      assert.ok(text.includes(step.text), step.name);
    }
    const webpage = blocks.find((b) => b['@type'] === 'WebPage');
    assert.equal(webpage.lastReviewed, TEF_GUIDE.lastReviewed);
    assert.ok(read('sitemap.xml').includes('<loc>https://openexamhub.org/exams/tef-canada</loc>'));
  });

  test('a locale TEF page never receives the English guide', () => {
    for (const locale of ENABLED_LOCALES) {
      if (locale === 'en') continue;
      const rel = `${locale}/exams/tef-canada/index.html`;
      const published = isPagePublished(locale, '/exams/tef-canada');
      if (!published) {
        assert.equal(fs.existsSync(path.join(dist, rel)), false, `${locale} is unpublished, so it must not get an English file`);
        continue;
      }
      const html = read(rel);
      assert.ok(html.includes(`lang="${locale}"`), `${locale} page still renders in its own language`);
      assert.ok(!html.includes(TEF_GUIDE.h1), `${locale} page does not take the new English headline`);
      assert.doesNotMatch(html, /pagead2\.googlesyndication|adsbygoogle/);
    }
  });
}

if (failed) {
  console.error(`\n${failed} guide test(s) failed`);
  process.exit(1);
}
console.log('guide tests passed');
