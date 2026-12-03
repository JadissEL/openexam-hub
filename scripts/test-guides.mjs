/**
 * The reusable exam-guide template, and the TEF page built from it.
 * Numbers in the NCLC table must match src/tools/clbData.js, which is the IRCC grid.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TEF_GUIDE } from '../src/seo/guides/tef.js';
import { TCF_GUIDE } from '../src/seo/guides/tcf.js';
import { IELTS_GUIDE } from '../src/seo/guides/ielts.js';
import { PEGP_GUIDE } from '../src/seo/guides/pegp.js';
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

test('only registered guides are served', () => {
  assert.equal(guideBySlug('tef-canada'), TEF_GUIDE);
  assert.equal(guideBySlug('tcf-canada'), TCF_GUIDE);
  assert.equal(guideBySlug('ielts'), IELTS_GUIDE);
  assert.equal(guideBySlug('pegp'), PEGP_GUIDE);
  assert.equal(guideBySlug('tcf'), null);
  assert.equal(guideBySlug('nope'), null);
  assert.deepEqual(Object.keys(GUIDES).sort(), ['ielts', 'pegp', 'tcf-canada', 'tef-canada']);
});

function assertGuideShape(doc) {
  assert.equal(isIsoDate(doc.lastReviewed), true, doc.slug);
  assert.ok(doc.decision.steps.length >= 4, doc.slug);
  assert.deepEqual(doc.plans.items.map((p) => p.id), ['4-week', '8-week', '12-week']);
  for (const plan of doc.plans.items) {
    assert.equal(plan.totalTime, plan.id === '4-week' ? 'P4W' : plan.id === '8-week' ? 'P8W' : 'P12W');
    assert.ok(plan.weeks.length >= 4, plan.id);
    for (const week of plan.weeks) assert.ok(week.name && week.text, week.name);
  }
  assert.ok(doc.faq.length >= 5, doc.slug);
  for (const item of doc.faq) assert.ok(item.q && item.a);
  for (const item of doc.links.items) {
    assert.match(item.url, /^https:\/\//);
    assert.equal(isIsoDate(item.lastChecked), true, item.url);
    assert.ok(item.label);
  }
  const blob = walkStrings(doc).join('\n');
  assert.equal(/testimonial/i.test(blob), false, doc.slug);
  assert.equal(/\$\d/.test(blob), false, doc.slug);
  return blob;
}

test('each guide has plans, dates and links, and no invented prices', () => {
  for (const doc of [TEF_GUIDE, TCF_GUIDE, IELTS_GUIDE]) {
    const blob = assertGuideShape(doc);
    assert.equal(blob.includes('€'), false, doc.slug);
    assert.equal(/euro/i.test(blob), false, doc.slug);
  }
  const pegp = assertGuideShape(PEGP_GUIDE);
  assert.ok(pegp.includes('150 euro'));
  assert.ok(pegp.includes('0 euro'));
  assert.ok(pegp.includes('2158'));
  assert.equal(pegp.includes('€'), false);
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

test('TCF and IELTS grids are the IRCC tables, not a second copy', () => {
  const tcf = TABLES.TCF_CANADA;
  const skills = ['speaking', 'listening', 'reading', 'writing'];
  const span = (skill, level) => {
    const row = tcf.bands[skill].find((b) => b.level === level);
    return row.min === row.max ? String(row.min) : `${row.min}–${row.max}`;
  };
  assert.deepEqual(
    TCF_GUIDE.scoring.table.rows,
    [10, 9, 8, 7, 6, 5, 4].map((level) => [
      level === 10 ? '10 and above' : String(level),
      ...skills.map((id) => span(id, level))
    ])
  );
  const nclc7 = TCF_GUIDE.faq.find((item) => item.q.includes('NCLC 7'));
  assert.ok(nclc7.a.includes('10–11'), 'speaking/writing NCLC 7');
  assert.ok(nclc7.a.includes('458–502'), 'listening NCLC 7');
  assert.ok(nclc7.a.includes('453–498'), 'reading NCLC 7');

  const gt = TABLES.IELTS_GT;
  const band = (value) => (Number.isInteger(value) ? value.toFixed(1) : String(value));
  const cell = (skill, level) => {
    const row = gt.bands[skill].find((b) => b.level === level);
    return level === 10 ? `${band(row.min)}–${band(row.max)}` : band(row.min);
  };
  assert.deepEqual(
    IELTS_GUIDE.scoring.table.rows,
    [10, 9, 8, 7, 6, 5, 4].map((level) => [
      level === 10 ? '10 and above' : String(level),
      ...skills.map((id) => cell(id, level))
    ])
  );
  const clb7 = IELTS_GUIDE.faq.find((item) => item.q.includes('CLB 7'));
  assert.ok(clb7.a.includes('6.0'));
  assert.equal(IELTS_GUIDE.planner, undefined);
  assert.equal(TCF_GUIDE.planner.exam, 'TCF_CANADA');
  assert.equal(PEGP_GUIDE.scoring.table.rows[2][1], '70 or more');
});

test('the guide URLs stay in the sitemap set', () => {
  for (const slug of Object.keys(GUIDES)) assert.ok(indexablePaths().includes(`/exams/${slug}`), slug);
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

  test('the other flagship guides are prerendered, cited, and free of ads', () => {
    const cases = [
      { doc: TCF_GUIDE, cta: 'Turn this into a TCF Canada study plan', href: 'href="/app?exam=TCF_CANADA"' },
      { doc: IELTS_GUIDE, cta: 'Turn this into an IELTS study plan', href: 'href="/app?exam=IELTS"' },
      { doc: PEGP_GUIDE, cta: 'Turn this into a Greek citizenship test study plan', href: 'href="/app?exam=PEGP"' }
    ];
    for (const item of cases) {
      const html = read(`exams/${item.doc.slug}/index.html`);
      assert.match(html, new RegExp(`<link rel="canonical" href="https://openexamhub\\.org/exams/${item.doc.slug}"`));
      assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, item.doc.slug);
      assert.ok(html.includes(item.doc.h1), item.doc.slug);
      assert.ok(html.includes('Last reviewed:'), item.doc.slug);
      assert.ok(html.includes('Last checked:'), item.doc.slug);
      assert.ok(html.includes(item.cta), item.doc.slug);
      assert.ok(html.includes(item.href), item.doc.slug);
      assert.ok(html.includes('min-h-11'), item.doc.slug);
      assert.doesNotMatch(html, /pagead2\.googlesyndication|adsbygoogle/);
      assert.doesNotMatch(html, /<script type="module"/);
      const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
      const types = blocks.map((b) => b['@type']);
      for (const need of ['Article', 'HowTo', 'FAQPage', 'WebPage']) assert.ok(types.includes(need), `${item.doc.slug} ${need}`);
      const faq = blocks.find((b) => b['@type'] === 'FAQPage');
      assert.equal(faq.mainEntity.length, item.doc.faq.length, item.doc.slug);
      const text = html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      for (const faqItem of item.doc.faq) {
        assert.ok(text.includes(faqItem.q), faqItem.q);
        assert.ok(text.includes(faqItem.a), faqItem.a.slice(0, 80));
      }
      assert.ok(read('sitemap.xml').includes(`<loc>https://openexamhub.org/exams/${item.doc.slug}</loc>`));
    }
    const tcf = read('exams/tcf-canada/index.html');
    assert.ok(tcf.includes('href="/blog/tcf-canada-clb-nclc-express-entry"'));
    assert.ok(tcf.includes('href="/compare/tef-vs-tcf"'));
    assert.ok(tcf.includes('href="/tools/clb-converter"'));
    const ielts = read('exams/ielts/index.html');
    assert.ok(ielts.includes('href="/blog/ielts-fees-registration-2027-test-dates"'));
    assert.ok(ielts.includes('href="/blog/ielts-6-5-in-30-days"'));
    assert.ok(ielts.includes('href="/exams/celpip"'));
    assert.ok(!ielts.includes('Turn this into a IELTS'));
  });

  test('a locale exam page never receives the new English guide', () => {
    for (const doc of Object.values(GUIDES)) {
      for (const locale of ENABLED_LOCALES) {
        if (locale === 'en') continue;
        const rel = `${locale}/exams/${doc.slug}/index.html`;
        const published = isPagePublished(locale, `/exams/${doc.slug}`);
        if (!published) {
          assert.equal(fs.existsSync(path.join(dist, rel)), false, `${locale} ${doc.slug} is unpublished, so it must not get an English file`);
          continue;
        }
        const html = read(rel);
        assert.ok(html.includes(`lang="${locale}"`), `${locale} ${doc.slug} still renders in its own language`);
        assert.ok(!html.includes(doc.h1), `${locale} ${doc.slug} does not take the new English headline`);
        assert.doesNotMatch(html, /pagead2\.googlesyndication|adsbygoogle/);
      }
    }
  });
}

if (failed) {
  console.error(`\n${failed} guide test(s) failed`);
  process.exit(1);
}
console.log('guide tests passed');
