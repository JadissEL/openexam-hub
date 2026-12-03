import messages from '../messages/ur.json' with { type: 'json' };
import landing from '../content/ur/landing.json' with { type: 'json' };
import site from '../content/ur/site.json' with { type: 'json' };
import exam from '../content/ur/exam.json' with { type: 'json' };
import plan from '../content/ur/plan.json' with { type: 'json' };
import compare from '../content/ur/compare.json' with { type: 'json' };
import compareData from '../content/ur/compareData.json' with { type: 'json' };
import tool from '../content/ur/tool.json' with { type: 'json' };
import status from '../blog-status.json' with { type: 'json' };
import { registerCatalog, unitsFromFiles } from '../runtime.js';

const units = unitsFromFiles({ landing, site, exam, plan, compare, compareData, tool });
for (const [slug, hash] of Object.entries(status.ur || {})) {
  units[`blog:${slug}`] = { sourceHash: hash, complete: true };
}
registerCatalog('ur', { messages, units });
