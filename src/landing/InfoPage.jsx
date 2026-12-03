import React from 'react';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { SiteHeader, SiteFooter } from './SiteChrome.jsx';
import { BrowserFrame } from './frames.jsx';
import { GithubMark } from './icons.jsx';
import { ink, muted, eyebrow, h2, lead, pageFont } from './theme.js';
import { APP_PATH, CONTACT_EMAIL, LEGAL_EMAIL, PARTNERS_EMAIL, REPO_URL, SUPPORT_EMAIL } from './content.js';
import ContactForm from './ContactForm.jsx';
import { DONATION_LINKS, donationCopy, OPEN_COLLECTIVE_DONATE_URL, OPEN_SOURCE_EUROPE_URL } from '../donations.js';
import { FundProjectButton } from '../FundProject.jsx';
import { BooksPanel, usePublicBooks } from '../BooksPanel.jsx';
import { useHref, useLocale, useT, useUnit } from '../i18n/LocaleContext.jsx';
import { YoutubeDemo } from './YoutubeDemo.jsx';

const arrow = 'w-4 h-4 rtl:-scale-x-100';

function withTokens(template, tokens) {
  return String(template).split(/(\{[a-zA-Z0-9]+\})/g).map((part, i) => {
    const m = /^\{([a-zA-Z0-9]+)\}$/.exec(part);
    if (m && Object.prototype.hasOwnProperty.call(tokens, m[1])) {
      return <React.Fragment key={i}>{tokens[m[1]]}</React.Fragment>;
    }
    return part;
  });
}

// <title> and meta tags come from src/seo/site.js (prerendered, and synced in src/main.jsx).
function PageShell({ title, eyebrowText, intro, children }) {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1A1714] antialiased" style={pageFont}>
      <SiteHeader />
      <main id="main">
        <header className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-16 pb-6 sm:pb-8">
          {eyebrowText ? <p className={eyebrow}>{eyebrowText}</p> : null}
          <h1 className={`mt-4 font-display ${ink} text-5xl sm:text-6xl tracking-[-0.03em] font-medium leading-[1.02]`}>{title}</h1>
          {intro ? <p className={`mt-6 max-w-3xl ${lead}`}>{intro}</p> : null}
        </header>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

function ProseSection({ id, eyebrowText, title, children }) {
  return (
    <section id={id} className="scroll-mt-6" aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-20">
        <div>
          <p className={eyebrow}>{eyebrowText}</p>
          <h2 id={`${id}-title`} className={`mt-4 ${h2}`}>{title}</h2>
        </div>
        <div className={`space-y-6 text-[18px] sm:text-[20px] leading-[1.75] ${muted}`}>
          {children}
        </div>
      </div>
    </section>
  );
}

function Story({ page }) {
  return (
    <ProseSection id="story" eyebrowText={page.whyEyebrow} title={page.whyTitle}>
      <p className={`${ink} first-letter:font-display first-letter:text-[64px] first-letter:leading-[0.8] first-letter:float-left first-letter:me-3 first-letter:mt-1.5 first-letter:text-[#C2410C]`}>
        {page.p1}
      </p>
      <p>{page.p2}</p>
      <p>{page.p3}</p>
    </ProseSection>
  );
}

function Watch({ page }) {
  return (
    <ProseSection id="watch" eyebrowText={page.watchEyebrow} title={page.watchTitle}>
      <p className={ink}>{page.watchBody}</p>
    </ProseSection>
  );
}

function Who({ page }) {
  return (
    <ProseSection id="who" eyebrowText={page.whoEyebrow} title={page.whoTitle}>
      <p className={ink}>{page.whoBody}</p>
    </ProseSection>
  );
}

function Helpers({ page }) {
  const href = useHref();
  return (
    <ProseSection id="helpers" eyebrowText={page.helpersEyebrow} title={page.helpersTitle}>
      <p className={ink}>
        {withTokens(page.helpersBody, {
          guides: <a href={href('/exams')} className="text-[#C2410C] underline underline-offset-4">{page.helpersGuides}</a>,
          plan: <a href={href(APP_PATH)} className="text-[#C2410C] underline underline-offset-4">{page.helpersPlan}</a>
        })}
      </p>
    </ProseSection>
  );
}

function WhyNotAi({ page }) {
  return (
    <ProseSection id="chatbot" eyebrowText={page.aiEyebrow} title={page.aiTitle}>
      <p className={ink}>{page.ai1}</p>
      <p>{page.ai2}</p>
      <p>{page.ai3}</p>
    </ProseSection>
  );
}

function WhatItIsnt({ page }) {
  return (
    <ProseSection id="isnt" eyebrowText={page.isntEyebrow} title={page.isntTitle}>
      <p className={ink}>{page.isntBody}</p>
    </ProseSection>
  );
}

function ContactBlock({ page }) {
  return (
    <ProseSection id="contact" eyebrowText={page.contactEyebrow} title={page.contactTitle}>
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="w-12 h-12 rounded-full bg-[#1A1714] text-white font-display text-lg flex items-center justify-center">J</span>
        <div className="leading-tight">
          <p className={`${ink} font-semibold text-[17px]`}>Jadiss EL ANTAKI</p>
          <p className="text-[15px] text-[#3A342E]">
            {withTokens(page.role, {
              write: <a className="underline underline-offset-4 hover:text-[#C2410C]" href={`mailto:${CONTACT_EMAIL}`}>{page.roleWrite}</a>
            })}
          </p>
        </div>
      </div>
    </ProseSection>
  );
}

function ProductPeek({ page }) {
  const href = useHref();
  return (
    <section aria-labelledby="peek-title" className="bg-[#1A1714] text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#FDBA8C]">{page.peekEyebrow}</p>
          <h2 id="peek-title" className="mt-4 font-display text-[34px] leading-[1.08] sm:text-5xl tracking-[-0.02em] font-medium">
            {page.peekTitle}
          </h2>
          <p className="mt-6 text-[18px] leading-[1.7] text-[#D9D2C8]">
            {page.peekBody}
          </p>
          <a href={href(APP_PATH)} className="mt-8 inline-flex items-center gap-2 text-[17px] font-semibold text-white underline decoration-[#EA580C] decoration-2 underline-offset-[6px]">
            {page.peekCta} <ArrowRight className={arrow} aria-hidden="true" />
          </a>
        </div>
        <BrowserFrame
          src="/landing/desk-library.webp"
          alt={page.peekAlt}
          width={1024}
          height={272}
          className="mt-12"
        />
      </div>
    </section>
  );
}

function OpenSource({ page }) {
  return (
    <section aria-labelledby="code-title">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-20 items-start">
        <div>
          <p className={eyebrow}>{page.codeEyebrow}</p>
          <h2 id="code-title" className={`mt-4 ${h2}`}>{page.codeTitle}</h2>
        </div>
        <div>
          <p className={lead}>{page.codeBody}</p>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 h-14 px-6 rounded-full border border-[#1A1714] text-[#1A1714] text-[17px] font-semibold hover:bg-[#1A1714] hover:text-white transition-colors"
          >
            <GithubMark className="w-5 h-5" /> github.com/JadissEL/openexam-hub
          </a>
        </div>
      </div>
    </section>
  );
}

function MoreToRead({ page }) {
  const href = useHref();
  return (
    <section aria-labelledby="more-read-title" className="border-t border-[#E7E1D7]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
        <h2 id="more-read-title" className={`font-display ${ink} text-[28px] sm:text-[32px] tracking-[-0.02em] font-medium`}>
          {page.moreTitle}
        </h2>
        <p className={`mt-4 max-w-3xl text-[17px] leading-[1.7] ${muted}`}>
          {withTokens(page.moreBody, {
            faq: <a href={href('/faq')} className="text-[#C2410C] underline underline-offset-4">{page.moreFaq}</a>,
            blog: <a href={href('/blog')} className="text-[#C2410C] underline underline-offset-4">{page.moreBlog}</a>
          })}
        </p>
      </div>
    </section>
  );
}

export function AboutPage() {
  const page = useUnit('landing:about');
  const t = useT();
  return (
    <PageShell
      title={page.title}
      eyebrowText={page.eyebrow}
      intro={page.intro}
    >
      <Story page={page} />
      <Watch page={page} />
      <Who page={page} />
      <Helpers page={page} />
      <section aria-label={t('demo.name')} className="border-t border-[#E7E1D7]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-20">
          <YoutubeDemo />
        </div>
      </section>
      <ProductPeek page={page} />
      <WhyNotAi page={page} />
      <WhatItIsnt page={page} />
      <OpenSource page={page} />
      <ContactBlock page={page} />
      <MoreToRead page={page} />
    </PageShell>
  );
}

export function FaqPage() {
  const faq = useUnit('landing:faq');
  const href = useHref();
  return (
    <PageShell
      title={faq.title}
      eyebrowText={faq.eyebrow}
      intro={
        <>
          {faq.intro}{' '}
          <a className="text-[#C2410C] underline underline-offset-4" href={href('/contact')}>{faq.ask}</a>.
        </>
      }
    >
      <section aria-labelledby="faq-list-title" className="mx-auto max-w-6xl px-5 sm:px-8 pb-24">
        <h2 id="faq-list-title" className="sr-only">{faq.srTitle}</h2>
        <div className="border-t border-[#D9D1C5]">
          {(faq.items || []).map((f) => (
            <details key={f.q} className="group border-b border-[#D9D1C5]">
              <summary className={`flex cursor-pointer list-none items-start justify-between gap-6 py-6 ${ink} text-[18px] sm:text-xl font-semibold [&::-webkit-details-marker]:hidden`}>
                {f.q}
                <Plus className="w-5 h-5 mt-1 shrink-0 text-[#C2410C] transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className={`-mt-1 pb-6 pr-10 text-[17px] leading-[1.75] ${muted}`}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

function FundingBooks() {
  const { treasury, usage, usageTotal, stats, loaded, error, asOf } = usePublicBooks();
  return (
    <div className="mt-14 mb-4">
      <BooksPanel variant="page" treasury={treasury} usage={usage} usageTotal={usageTotal} stats={stats} loaded={loaded} error={error} asOf={asOf} />
    </div>
  );
}

// One dot in public/ose-logo-gradient.svg is 29.32 units across the 500-unit viewBox.
const OSE_LOGO_WIDTH = 260;
const OSE_DOT_PAD = Math.ceil(OSE_LOGO_WIDTH * (29.32 / 500));

function FundingCta() {
  const locale = useLocale();
  const t = useT();
  const copy = donationCopy(locale);
  return (
    <>
      <p className={`mt-8 text-[17px] leading-[1.7] ${muted} max-w-3xl`}>
        {copy.fundingHelp}
      </p>
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
        <FundProjectButton lang={locale} />
        {DONATION_LINKS.kofi ? (
          <a
            href={DONATION_LINKS.kofi}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full border border-[#1A1714] text-[#1A1714] font-semibold hover:bg-[#1A1714] hover:text-white transition-colors"
          >
            {copy.supportOn('Ko-fi')} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            <span className="sr-only"> {t('donate.newTab')}</span>
          </a>
        ) : null}
      </div>
      <div className="mt-10 mb-16 max-w-3xl">
        <p className={`text-[17px] leading-[1.7] ${muted}`}>{t('funding.collectiveBody')}</p>
        <p className="mt-6">
          <a href={OPEN_COLLECTIVE_DONATE_URL} target="_blank" rel="noopener noreferrer" className="inline-block max-w-full">
            <img
              src="/opencollective-donate-blue@2x.png"
              alt={t('funding.collectiveDonate')}
              width={298}
              height={48}
              className="block h-auto max-w-full"
              style={{ width: 298 }}
            />
            <span className="sr-only"> {t('donate.newTab')}</span>
          </a>
        </p>
        <p className="mt-8">
          <a
            href={OPEN_SOURCE_EUROPE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block max-w-full"
            style={{ padding: OSE_DOT_PAD }}
          >
            <img
              src="/ose-logo-gradient.svg"
              alt={t('funding.oseAlt')}
              width={500}
              height={184}
              className="block h-auto max-w-full"
              style={{ width: OSE_LOGO_WIDTH }}
            />
            <span className="sr-only"> {t('donate.newTab')}</span>
          </a>
        </p>
        <p className="mt-2 text-[17px]">
          <a href={OPEN_SOURCE_EUROPE_URL} target="_blank" rel="noopener noreferrer" className="text-[#1A1714] underline decoration-[#E7C9B4] underline-offset-4 hover:text-[#C2410C]">
            {t('funding.hostedBy')}
          </a>
        </p>
      </div>
    </>
  );
}

export function FundingPage() {
  const page = useUnit('landing:funding');
  const href = useHref();
  return (
    <PageShell
      title={page.title}
      eyebrowText={page.eyebrow}
      intro={page.intro}
    >
      <section aria-labelledby="funding-detail-title" className="mx-auto max-w-6xl px-5 sm:px-8 pb-8">
        <h2 id="funding-detail-title" className="sr-only">{page.h2}</h2>
        <p className={`text-[17px] leading-[1.7] ${muted} max-w-3xl`}>
          {page.body}
        </p>
        <dl className="mt-10 divide-y divide-[#E7E1D7] border-y border-[#E7E1D7] max-w-4xl">
          {page.promises.map(([title, detail]) => (
            <div key={title} className="py-5 grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-6">
              <dt className={`${ink} font-display text-[22px] font-medium`}>{title}</dt>
              <dd className={`text-[17px] leading-[1.65] ${muted}`}>{detail}</dd>
            </div>
          ))}
        </dl>
        <FundingBooks />
        <FundingCta />
        <p className={`text-[17px] leading-[1.7] ${muted} max-w-3xl`}>
          {withTokens(page.more, {
            faq: <a href={href('/faq')} className="text-[#C2410C] underline underline-offset-4">{page.moreFaq}</a>,
            blog: <a href={href('/blog')} className="text-[#C2410C] underline underline-offset-4">{page.moreBlog}</a>
          })}
        </p>
        <p className={`pt-8 pb-24 text-[17px] leading-[1.7] ${muted}`}>
          {withTokens(page.planner, {
            planner: <a className="text-[#C2410C] underline underline-offset-4" href={href('/app')}>{page.plannerLink}</a>
          })}
        </p>
      </section>
    </PageShell>
  );
}

const MAILTO = [
  CONTACT_EMAIL,
  SUPPORT_EMAIL,
  PARTNERS_EMAIL,
  LEGAL_EMAIL
];

export function ContactPage() {
  const page = useUnit('landing:contact');
  return (
    <PageShell title={page.title} eyebrowText={page.eyebrow} intro={page.intro}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-24">
        <div className="max-w-2xl">
          <ContactForm page={page} />
        </div>
        <section aria-labelledby="contact-mail-title" className="mt-16 max-w-2xl border-t border-[#E7E1D7] pt-10">
          <h2 id="contact-mail-title" className={h2}>{page.fallbackTitle}</h2>
          <p className={`mt-4 text-[18px] leading-[1.7] ${muted}`}>{page.fallbackBody}</p>
          <ul className="mt-4 space-y-2 text-[18px]">
            {MAILTO.map((address) => (
              <li key={address}>
                <a className="inline-flex min-h-11 items-center text-[#9A3412] underline underline-offset-4 break-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]" href={`mailto:${address}`}>{address}</a>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="contact-issues-title" className="mt-12 max-w-2xl">
          <h2 id="contact-issues-title" className={`font-display ${ink} text-[28px] tracking-[-0.02em] font-medium`}>{page.issuesTitle}</h2>
          <p className={`mt-4 text-[18px] leading-[1.7] ${muted}`}>{page.issuesBody}</p>
          <p className="mt-4 text-[18px]">
            <a className="inline-flex min-h-11 items-center text-[#9A3412] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]" href={`${REPO_URL}/issues`}>{page.issuesLink}</a>
          </p>
        </section>
      </div>
    </PageShell>
  );
}

export default function InfoPage({ kind }) {
  if (kind === 'faq') return <FaqPage />;
  if (kind === 'funding') return <FundingPage />;
  if (kind === 'contact') return <ContactPage />;
  return <AboutPage />;
}
