import messages from '../messages/id.json' with { type: 'json' };
import landing from '../content/id/landing.json' with { type: 'json' };
import site from '../content/id/site.json' with { type: 'json' };
import exam from '../content/id/exam.json' with { type: 'json' };
import plan from '../content/id/plan.json' with { type: 'json' };
import compare from '../content/id/compare.json' with { type: 'json' };
import compareData from '../content/id/compareData.json' with { type: 'json' };
import tool from '../content/id/tool.json' with { type: 'json' };
import status from '../blog-status.json' with { type: 'json' };
import { registerCatalog, unitsFromFiles } from '../runtime.js';

const units = unitsFromFiles({ landing, site, exam, plan, compare, compareData, tool });
for (const [slug, hash] of Object.entries(status.id || {})) {
  units[`blog:${slug}`] = { sourceHash: hash, complete: true };
}
registerCatalog('id', { messages, units });
