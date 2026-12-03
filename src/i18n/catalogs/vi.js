import messages from '../messages/vi.json' with { type: 'json' };
import landing from '../content/vi/landing.json' with { type: 'json' };
import site from '../content/vi/site.json' with { type: 'json' };
import exam from '../content/vi/exam.json' with { type: 'json' };
import plan from '../content/vi/plan.json' with { type: 'json' };
import compare from '../content/vi/compare.json' with { type: 'json' };
import compareData from '../content/vi/compareData.json' with { type: 'json' };
import tool from '../content/vi/tool.json' with { type: 'json' };
import status from '../blog-status.json' with { type: 'json' };
import { registerCatalog, unitsFromFiles } from '../runtime.js';

const units = unitsFromFiles({ landing, site, exam, plan, compare, compareData, tool });
for (const [slug, hash] of Object.entries(status.vi || {})) {
  units[`blog:${slug}`] = { sourceHash: hash, complete: true };
}
registerCatalog('vi', { messages, units });
