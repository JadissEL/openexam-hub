import messages from '../messages/ar.json' with { type: 'json' };
import landing from '../content/ar/landing.json' with { type: 'json' };
import site from '../content/ar/site.json' with { type: 'json' };
import exam from '../content/ar/exam.json' with { type: 'json' };
import plan from '../content/ar/plan.json' with { type: 'json' };
import compare from '../content/ar/compare.json' with { type: 'json' };
import compareData from '../content/ar/compareData.json' with { type: 'json' };
import tool from '../content/ar/tool.json' with { type: 'json' };
import status from '../blog-status.json' with { type: 'json' };
import { registerCatalog, unitsFromFiles } from '../runtime.js';

const units = unitsFromFiles({ landing, site, exam, plan, compare, compareData, tool });
for (const [slug, hash] of Object.entries(status.ar || {})) {
  units[`blog:${slug}`] = { sourceHash: hash, complete: true };
}
registerCatalog('ar', { messages, units });
