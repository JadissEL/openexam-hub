/**
 * Reusable layout for a long exam guide (see src/seo/guides/registry.js).
 * Section titles that match the rest of the site go through t(). The guide’s
 * own sentences stay in the guide file, the same way exam body copy does.
 * Rendered for English only, so a locale overlay is not forced to go stale.
 */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ink, muted, eyebrow, lead } from '../../landing/theme.js';
import { useHref, useLocale, useT } from '../../i18n/LocaleContext.jsx';
import { localeMeta } from '../../i18n/locales.js';

function formatDate(iso, locale) {
  const [y, m, d] = String(iso || '').split('-').map(Number);
  if (!y || !m || !d) return iso || '';
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(localeMeta(locale || 'en').dateLocale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  });
}

function SectionTitle({ id, children }) {
  return (
    <h2 id={id} className={`scroll-mt-6 font-display ${ink} text-[28px] sm:text-[34px] tracking-[-0.02em] font-medium`}>
      {children}
    </h2>
  );
}

function Prose({ children }) {
  return <p className={`mt-4 text-[17px] leading-[1.7] ${muted}`}>{children}</p>;
}

function GuideLinks({ links }) {
  const href = useHref();
  if (!links?.length) return null;
  return (
    <ul className="mt-3 space-y-1 text-[16px] leading-snug">
      {links.map((item) => {
        const external = Boolean(item.url);
        const to = external ? item.url : href(item.href);
        return (
          <li key={to}>
            <a
              href={to}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="block min-h-11 py-2 text-[#C2410C] underline underline-offset-4 break-words"
            >
              {item.label}{external ? <ArrowUpRight className="inline w-3.5 h-3.5 ms-1 shrink-0" aria-hidden="true" /> : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function DataTable({ table }) {
  const t = useT();
  if (!table?.rows?.length) return null;
  return (
    <div className="mt-5">
      {table.title ? <h3 className={`font-display ${ink} text-[22px] tracking-[-0.02em] font-medium`}>{table.title}</h3> : null}
      {table.intro ? <Prose>{table.intro}</Prose> : null}
      <div
        className="mt-4 overflow-x-auto rounded-2xl border border-[#E7E1D7] bg-white/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1714] focus-visible:ring-offset-2"
        tabIndex={0}
        role="region"
        aria-label={table.ariaLabel}
      >
        <table className="w-full min-w-[40rem] text-left text-[15px] leading-snug">
          <caption className="sr-only">{table.caption}</caption>
          <thead className="bg-[#F1EDE5] text-[#3B352F]">
            <tr>
              {table.columns.map((col) => (
                <th key={col} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E1D7]">
            {table.rows.map((row) => (
              <tr key={row.join('|')}>
                {row.map((cell, i) => (
                  i === 0
                    ? <th key={cell} scope="row" className={`px-4 py-3 font-semibold ${ink} align-top whitespace-nowrap`}>{cell}</th>
                    : <td key={`${row[0]}-${i}`} className={`px-4 py-3 align-top ${muted}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(table.notes || []).map((note) => <Prose key={note.slice(0, 40)}>{note}</Prose>)}
      {table.sourceUrl ? (
        <p className="mt-3 text-[14px] text-[#6B635A]">
          {t('exam.source')} <a href={table.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 break-all text-[#C2410C] underline underline-offset-4">{table.sourceLabel || table.sourceUrl}</a>
        </p>
      ) : null}
    </div>
  );
}

function Steps({ steps }) {
  return (
    <ol className="mt-6 space-y-8">
      {steps.map((step, i) => (
        <li key={step.name}>
          <h3 className={`font-display ${ink} text-[22px] tracking-[-0.02em] font-medium`}>
            <span className="text-[#C2410C] me-2">{i + 1}.</span>{step.name}
          </h3>
          <Prose>{step.text}</Prose>
          <GuideLinks links={step.links} />
        </li>
      ))}
    </ol>
  );
}

/**
 * @param {object} props
 * @param {object} props.doc Guide document (src/seo/guides/tef.js is the first one).
 * @param {Array<[string, string]>} props.facts At-a-glance pairs from the exam unit.
 * @param {import('react').ReactNode} props.crumbs
 * @param {import('react').ReactNode} props.format Official format table.
 * @param {import('react').ReactNode} props.studyPlans Existing plan cards.
 * @param {import('react').ReactNode} props.tools Converter, compare links.
 * @param {import('react').ReactNode} props.resources Free official library groups.
 * @param {import('react').ReactNode} props.cta Planner call to action.
 * @param {import('react').ReactNode} props.related Blog posts and other guides.
 */
export function RichGuide({ doc, facts, crumbs, format, studyPlans, tools, resources, cta, related, author }) {
  const t = useT();
  const locale = useLocale();
  const reviewed = formatDate(doc.lastReviewed, locale);
  const toc = [
    { href: '#which-version', label: doc.decision.title },
    { href: '#format-title', label: t('section.format') },
    { href: '#scoring', label: doc.scoring.title },
    { href: '#weekly-plans', label: doc.plans.title },
    { href: '#mistakes-title', label: doc.mistakes.title },
    { href: '#sources-title', label: t('section.sources') },
    { href: '#exam-faq-title', label: t('section.faq') }
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-16 pb-24">
      {crumbs}
      <header className="mt-6 max-w-3xl">
        <p className={eyebrow}>{t('exam.guide')}</p>
        <h1 className={`mt-4 font-display ${ink} text-[38px] sm:text-5xl lg:text-6xl tracking-[-0.03em] font-medium leading-[1.05]`}>{doc.h1}</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[#3B352F] max-w-3xl">{doc.byline}</p>
        {author}
        <p className="mt-3 text-[14px] text-[#6B635A]">
          Last reviewed: <time dateTime={doc.lastReviewed}>{reviewed}</time>
        </p>
        {doc.intro.map((p) => (
          <p key={p.slice(0, 48)} className={`mt-6 ${lead}`}>{p}</p>
        ))}
      </header>

      <nav aria-label="On this page" className="mt-8 max-w-3xl">
        <ol className="flex flex-col sm:flex-row sm:flex-wrap gap-2">
          {toc.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="inline-flex items-center min-h-11 px-4 rounded-full border border-[#E7E1D7] bg-white/70 text-[15px] font-semibold text-[#1A1714] hover:text-[#C2410C]">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {facts?.length ? (
        <section aria-label={t('exam.glance')} className="mt-10 max-w-4xl">
          <dl className="divide-y divide-[#E7E1D7] border-y border-[#E7E1D7]">
            {facts.map(([k, v]) => (
              <div key={k} className="py-4 grid sm:grid-cols-[12rem_1fr] gap-1 sm:gap-6">
                <dt className={`${ink} font-semibold text-[16px]`}>{k}</dt>
                <dd className={`text-[16px] leading-[1.6] ${muted}`}>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <section aria-labelledby="which-version" className="mt-14 max-w-3xl">
        <SectionTitle id="which-version">{doc.decision.title}</SectionTitle>
        <Prose>{doc.decision.intro}</Prose>
        <Steps steps={doc.decision.steps} />
      </section>

      <div className="max-w-4xl">
        {doc.formatLead ? <p className={`mt-14 text-[17px] leading-[1.7] ${muted}`}>{doc.formatLead}</p> : null}
        {format}
        {doc.formatNote ? <Prose>{doc.formatNote}</Prose> : null}
      </div>

      <section aria-labelledby="scoring" className="mt-14 max-w-4xl">
        <SectionTitle id="scoring">{doc.scoring.title}</SectionTitle>
        {doc.scoring.paragraphs.map((p) => <Prose key={p.slice(0, 48)}>{p}</Prose>)}
        <DataTable table={doc.scoring.table} />
        {doc.scoring.extraTable ? <DataTable table={doc.scoring.extraTable} /> : null}
      </section>

      <section aria-labelledby="weekly-plans" className="mt-14 max-w-3xl">
        <SectionTitle id="weekly-plans">{doc.plans.title}</SectionTitle>
        <Prose>{doc.plans.intro}</Prose>
        {doc.plans.items.map((plan) => (
          <div key={plan.id} className="mt-10">
            <h3 id={`plan-${plan.id}`} className={`font-display ${ink} text-[24px] tracking-[-0.02em] font-medium`}>{plan.title}</h3>
            <Prose>{plan.intro}</Prose>
            <ol className="mt-4 space-y-6">
              {plan.weeks.map((week) => (
                <li key={week.name}>
                  <h4 className={`font-semibold text-[18px] ${ink}`}>{week.name}</h4>
                  <p className={`mt-1 text-[16px] leading-[1.7] ${muted}`}>{week.text}</p>
                  <GuideLinks links={week.links} />
                </li>
              ))}
            </ol>
          </div>
        ))}
        <p className="mt-8 rounded-2xl border border-[#E7C9B4] bg-[#FBF1E9] px-5 py-4 text-[16px] leading-[1.6] text-[#3B352F]">{doc.plans.caution}</p>
      </section>

      {studyPlans}

      <section aria-labelledby="mistakes-title" className="mt-14 max-w-3xl">
        <SectionTitle id="mistakes-title">{doc.mistakes.title}</SectionTitle>
        <ul className="mt-5 space-y-5">
          {doc.mistakes.items.map((item) => (
            <li key={item.title}>
              <h3 className={`font-semibold text-[18px] ${ink}`}>{item.title}</h3>
              <p className={`mt-1 text-[16px] leading-[1.7] ${muted}`}>{item.text}</p>
              <GuideLinks links={item.links} />
            </li>
          ))}
        </ul>
      </section>

      {resources}

      <section aria-labelledby="sources-title" className="mt-14 pt-10 border-t border-[#E7E1D7] max-w-3xl">
        <SectionTitle id="sources-title">{t('section.sources')}</SectionTitle>
        <Prose>{doc.links.intro}</Prose>
        <ol className="mt-4 space-y-3 text-[16px] leading-snug">
          {doc.links.items.map((item) => (
            <li key={item.url}>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="block min-h-11 py-2 text-[#C2410C] underline underline-offset-4 break-words">
                {item.label} <ArrowUpRight className="inline w-3.5 h-3.5 ms-1 shrink-0" aria-hidden="true" />
              </a>
              <span className="block text-[14px] text-[#6B635A]">
                Last checked: <time dateTime={item.lastChecked}>{formatDate(item.lastChecked, locale)}</time>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[14px] text-[#6B635A]">{t('exam.disclaimer')}</p>
      </section>

      {tools}
      {cta}

      <section aria-labelledby="exam-faq-title" className="mt-14">
        <SectionTitle id="exam-faq-title">{t('section.faq')}</SectionTitle>
        <div className="mt-4 divide-y divide-[#E7E1D7] border-y border-[#E7E1D7] max-w-3xl">
          {doc.faq.map((item) => (
            <details key={item.q} className="group py-2">
              <summary className={`cursor-pointer list-none font-semibold text-[17px] sm:text-lg ${ink} [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 min-h-11`}>
                {item.q}
                <span className="text-[#C2410C] group-open:rotate-45 transition-transform text-xl leading-none" aria-hidden="true">+</span>
              </summary>
              <p className={`mt-2 mb-3 pr-8 text-[16px] leading-[1.7] ${muted}`}>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {related}
    </article>
  );
}
