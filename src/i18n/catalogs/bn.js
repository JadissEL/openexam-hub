import messages from '../messages/bn.json' with { type: 'json' };
import landing from '../content/bn/landing.json' with { type: 'json' };
import site from '../content/bn/site.json' with { type: 'json' };
import exam from '../content/bn/exam.json' with { type: 'json' };
import plan from '../content/bn/plan.json' with { type: 'json' };
import compare from '../content/bn/compare.json' with { type: 'json' };
import compareData from '../content/bn/compareData.json' with { type: 'json' };
import tool from '../content/bn/tool.json' with { type: 'json' };
import status from '../blog-status.json' with { type: 'json' };
import { registerCatalog, unitsFromFiles } from '../runtime.js';

const units = unitsFromFiles({ landing, site, exam, plan, compare, compareData, tool });
for (const [slug, hash] of Object.entries(status.bn || {})) {
  units[`blog:${slug}`] = { sourceHash: hash, complete: true };
}
registerCatalog('bn', { messages, units });
