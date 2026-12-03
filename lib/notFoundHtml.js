/** HTML 404 for unknown public pages. No "NOT_FOUND" token: that string was the old plain-text body. */
import { isKnownLocale, localeMeta } from '../src/i18n/locales.js';
import en from '../src/i18n/messages/en.json' with { type: 'json' };
import fr from '../src/i18n/messages/fr.json' with { type: 'json' };
import ar from '../src/i18n/messages/ar.json' with { type: 'json' };
import vi from '../src/i18n/messages/vi.json' with { type: 'json' };
import hi from '../src/i18n/messages/hi.json' with { type: 'json' };
import bn from '../src/i18n/messages/bn.json' with { type: 'json' };
import ur from '../src/i18n/messages/ur.json' with { type: 'json' };
import id from '../src/i18n/messages/id.json' with { type: 'json' };
import tr from '../src/i18n/messages/tr.json' with { type: 'json' };

const MESSAGES = { en, fr, ar, vi, hi, bn, ur, id, tr };

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function text(locale, key) {
  const table = MESSAGES[locale] || en;
  const value = table[key];
  if (typeof value === 'string' && value) return value;
  return en[key] || key;
}

/** Locale-prefixed when that page is the one a reader should open; English-only paths stay unprefixed. */
function hrefFor(locale, path) {
  if (!locale || locale === 'en') return path;
  if (path === '/blog' || path === '/about' || path === '/exams') return `/${locale}${path}`;
  return path;
}

export function notFoundHtml(locale = 'en') {
  const code = isKnownLocale(locale) ? locale : 'en';
  const info = localeMeta(code);
  const links = [
    ['/exams', 'nav.exams'],
    ['/study-plans', 'nav.plans'],
    ['/tools', 'nav.tools'],
    ['/blog', 'nav.blog'],
    ['/about', 'nav.about'],
    ['/contact', 'nav.contact'],
    ['/privacy', 'footer.privacy'],
    ['/terms', 'footer.terms']
  ];
  const items = links.map(([path, key]) => `<li><a href="${esc(hrefFor(code, path))}">${esc(text(code, key))}</a></li>`).join('\n      ');
  const font = info.fontHref ? `\n  <link rel="stylesheet" href="${esc(info.fontHref)}">` : '';
  return `<!DOCTYPE html>
<html lang="${esc(info.htmlLang)}" dir="${esc(info.dir)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(text(code, 'notFound.title'))}</title>
  <meta name="robots" content="noindex">
  <link rel="canonical" href="https://openexamhub.org/">${font}
  <style>
    body { margin: 0; background: #F7F5F0; color: #1A1714; font: 17px/1.6 system-ui, sans-serif; }
    main { max-width: 40rem; margin: 0 auto; padding: 4rem 1.25rem; }
    h1 { font-size: 2.4rem; line-height: 1.1; margin: 0 0 1rem; }
    a { color: #C2410C; }
    ul { padding-left: 1.2rem; }
  </style>
</head>
<body>
  <main>
    <h1>${esc(text(code, 'notFound.h1'))}</h1>
    <p>${esc(text(code, 'notFound.lead'))}</p>
    <ul>
      ${items}
    </ul>
  </main>
</body>
</html>
`;
}
