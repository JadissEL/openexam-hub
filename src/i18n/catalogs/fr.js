import messages from '../messages/fr.json' with { type: 'json' };
import landing from '../content/fr/landing.json' with { type: 'json' };
import site from '../content/fr/site.json' with { type: 'json' };
import exam from '../content/fr/exam.json' with { type: 'json' };
import plan from '../content/fr/plan.json' with { type: 'json' };
import compare from '../content/fr/compare.json' with { type: 'json' };
import compareData from '../content/fr/compareData.json' with { type: 'json' };
import tool from '../content/fr/tool.json' with { type: 'json' };
import status from '../blog-status.json' with { type: 'json' };
import { registerCatalog, unitsFromFiles } from '../runtime.js';

const units = unitsFromFiles({ landing, site, exam, plan, compare, compareData, tool });
for (const [slug, hash] of Object.entries(status.fr || {})) {
  units[`blog:${slug}`] = { sourceHash: hash, complete: true };
}
registerCatalog('fr', { messages, units });
