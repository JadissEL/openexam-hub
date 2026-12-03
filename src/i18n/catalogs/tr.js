import messages from '../messages/tr.json' with { type: 'json' };
import landing from '../content/tr/landing.json' with { type: 'json' };
import site from '../content/tr/site.json' with { type: 'json' };
import exam from '../content/tr/exam.json' with { type: 'json' };
import plan from '../content/tr/plan.json' with { type: 'json' };
import compare from '../content/tr/compare.json' with { type: 'json' };
import compareData from '../content/tr/compareData.json' with { type: 'json' };
import tool from '../content/tr/tool.json' with { type: 'json' };
import status from '../blog-status.json' with { type: 'json' };
import { registerCatalog, unitsFromFiles } from '../runtime.js';

const units = unitsFromFiles({ landing, site, exam, plan, compare, compareData, tool });
for (const [slug, hash] of Object.entries(status.tr || {})) {
  units[`blog:${slug}`] = { sourceHash: hash, complete: true };
}
registerCatalog('tr', { messages, units });
