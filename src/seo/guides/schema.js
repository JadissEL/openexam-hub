/**
 * JSON-LD for a rich exam guide. Built from the same object the page renders,
 * so a step in the markup is a step on the page.
 *
 * HowTo is only emitted for numbered steps that RichGuide prints in order.
 * Article describes the guide. FAQPage is added by the prerender from doc.faq.
 */

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function isIsoDate(value) {
  if (!ISO_DATE.test(String(value || ''))) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function howTo(id, name, description, steps, totalTime) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': id,
    name,
    description,
    ...(totalTime ? { totalTime } : {}),
    step: steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.name,
      text: step.text
    }))
  };
}

/** Article + HowTo blocks for one guide document. */
export function guideJsonLd(doc, { url, description }) {
  const blocks = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: doc.h1,
      description,
      inLanguage: 'en',
      dateModified: doc.lastReviewed,
      isAccessibleForFree: true,
      author: {
        '@type': 'Person',
        name: 'Jadiss EL ANTAKI',
        url: 'https://openexamhub.org/about'
      },
      publisher: { '@id': 'https://openexamhub.org/#organization' },
      mainEntityOfPage: { '@id': `${url}#webpage` }
    }
  ];
  if (doc.decision?.steps?.length) {
    blocks.push(howTo(
      `${url}#which-version`,
      doc.decision.title,
      doc.decision.intro,
      doc.decision.steps
    ));
  }
  for (const plan of doc.plans?.items || []) {
    blocks.push(howTo(
      `${url}#plan-${plan.id}`,
      plan.title,
      plan.intro,
      plan.weeks,
      plan.totalTime
    ));
  }
  return blocks;
}
