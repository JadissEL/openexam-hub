import React from 'react';
import { SiteHeader, SiteFooter } from '../landing/SiteChrome.jsx';
import { ink, muted, eyebrow, lead, pageFont } from '../landing/theme.js';
import { useHref, useT } from '../i18n/LocaleContext.jsx';
import { toolPathForTab } from './clbContent.js';

const TOOLS = [
  { href: '/tools/clb-converter', titleKey: 'tools.clbTitle', bodyKey: 'tools.clbBody' },
  { href: '/tools/crs-language-points', titleKey: 'tools.crsTitle', bodyKey: 'tools.crsBody' },
  { href: '/tools/cefr-converter', titleKey: 'tools.cefrTitle', bodyKey: 'tools.cefrBody' },
  { href: '/compare', titleKey: 'tools.compareTitle', bodyKey: 'tools.compareBody' }
];

const TABS = [
  ['tef', 'TEF Canada'],
  ['tcf', 'TCF Canada'],
  ['ielts', 'IELTS General Training'],
  ['celpip', 'CELPIP-General'],
  ['pte', 'PTE Core']
];

export default function ToolsIndex() {
  const t = useT();
  const href = useHref();
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1A1714] antialiased" style={pageFont}>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-16 pb-24">
        <header className="max-w-3xl">
          <p className={eyebrow}>{t('nav.tools')}</p>
          <h1 className={`mt-4 font-display ${ink} text-[38px] sm:text-5xl tracking-[-0.03em] font-medium leading-[1.05]`}>{t('tools.h1')}</h1>
          <p className={`mt-6 ${lead}`}>{t('tools.lead')}</p>
        </header>
        <ul className="mt-12 grid gap-4">
          {TOOLS.map((tool) => (
            <li key={tool.href} className="rounded-2xl border border-[#E7E1D7] bg-white/70 p-6">
              <h2 className={`font-display ${ink} text-[24px] tracking-[-0.02em] font-medium`}>
                <a href={href(tool.href)} className="hover:text-[#C2410C]">{t(tool.titleKey)}</a>
              </h2>
              <p className={`mt-2 text-[16px] leading-[1.7] ${muted}`}>{t(tool.bodyKey)}</p>
            </li>
          ))}
        </ul>
        <section aria-labelledby="clb-tabs-title" className="mt-12 max-w-3xl">
          <h2 id="clb-tabs-title" className={`font-display ${ink} text-[24px] tracking-[-0.02em] font-medium`}>{t('tools.tabsTitle')}</h2>
          <p className={`mt-3 text-[16px] leading-[1.7] ${muted}`}>{t('tools.tabsLead')}</p>
          <ul className="mt-4 space-y-2 text-[16px]">
            {TABS.map(([slug, label]) => (
              <li key={slug}>
                <a href={href(toolPathForTab(slug))} className="text-[#C2410C] underline underline-offset-4">{label}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
