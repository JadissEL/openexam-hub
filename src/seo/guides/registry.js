/**
 * Rich exam guides rendered on the English /exams/<slug> page.
 *
 * Translated exam pages stay on their existing overlay. A guide file is not
 * part of that translation unit, so adding one does not unpublish /fr/exams/…
 * or any other locale. When a locale is refreshed, it can grow into this
 * shape later. Until then the English page is the long one.
 *
 * To add the next exam:
 * 1. Copy src/seo/guides/tef.js to src/seo/guides/<slug>.js. The slug must
 *    already exist in EXAM_PAGES (src/seo/site.js).
 * 2. Replace every fact with a page you have opened. Set lastReviewed, and
 *    each link’s lastChecked, to the day you read it. Do not invent scores,
 *    fees, pass rates or testimonials. If two official pages disagree, say so.
 * 3. Register the object in GUIDES below.
 * 4. The prerender builds Article, HowTo and FAQPage from this same object.
 *    Run `npm test` and `npm run build`.
 */
import { TEF_GUIDE } from './tef.js';
import { TCF_GUIDE } from './tcf.js';
import { IELTS_GUIDE } from './ielts.js';
import { PEGP_GUIDE } from './pegp.js';
import { guideJsonLd } from './schema.js';

export const GUIDES = {
  'tef-canada': TEF_GUIDE,
  'tcf-canada': TCF_GUIDE,
  ielts: IELTS_GUIDE,
  pegp: PEGP_GUIDE
};

export function guideBySlug(slug) {
  return GUIDES[slug] || null;
}

export { guideJsonLd };
