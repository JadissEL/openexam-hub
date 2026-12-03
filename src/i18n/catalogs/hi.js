import messages from '../messages/hi.json' with { type: 'json' };
import landing from '../content/hi/landing.json' with { type: 'json' };
import site from '../content/hi/site.json' with { type: 'json' };
import exam from '../content/hi/exam.json' with { type: 'json' };
import plan from '../content/hi/plan.json' with { type: 'json' };
import compare from '../content/hi/compare.json' with { type: 'json' };
import compareData from '../content/hi/compareData.json' with { type: 'json' };
import tool from '../content/hi/tool.json' with { type: 'json' };
import status from '../blog-status.json' with { type: 'json' };
import { registerCatalog, unitsFromFiles } from '../runtime.js';

const units = unitsFromFiles({ landing, site, exam, plan, compare, compareData, tool });
for (const [slug, hash] of Object.entries(status.hi || {})) {
  units[`blog:${slug}`] = { sourceHash: hash, complete: true };
}
registerCatalog('hi', { messages, units });
