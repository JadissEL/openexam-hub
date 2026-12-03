import React from 'react';
import { Menu, X, ArrowRight, Globe } from 'lucide-react';
import { GithubMark } from './icons.jsx';
import {
  APP_PATH,
  CONTACT_EMAIL,
  LEGAL_EMAIL,
  LIBRARY_PATH,
  REPO_URL,
  SUPPORT_EMAIL,
  TRANSPARENCY_PATH
} from './content.js';
import { OPEN_SOURCE_EUROPE_URL } from '../donations.js';
import { FundProjectButton } from '../FundProject.jsx';
import { EXAM_PAGES } from '../seo/site.js';
import { useHref, useLocale, usePathname, useT } from '../i18n/LocaleContext.jsx';
import { publishedLocales } from '../i18n/publish.js';
import { localizePath } from '../i18n/paths.js';
import { localeMeta } from '../i18n/locales.js';

const arrow = 'w-4 h-4 rtl:-scale-x-100';
const OC_URL = 'https://opencollective.com/openexam-hub';

export function Wordmark({ className = '', priority = false }) {
  const href = useHref();
  return (
    <a href={href('/')} className={`inline-flex items-center min-h-11 gap-2.5 shrink-0 whitespace-nowrap font-semibold tracking-tight text-[#1A1714] ${className}`}>
      <img
        src="/brand/mark.svg"
        alt=""
        width="30"
        height="30"
        className="w-[30px] h-[30px]"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchpriority={priority ? 'high' : 'low'}
      />
      <span className="text-[17px] whitespace-nowrap">OpenExam <span className="text-[#BC3D0B]">Hub</span></span>
    </a>
  );
}

function switcherHref(code, path) {
  const href = localizePath(code, path);
  return href.length > 1 && href.endsWith('/') ? href.slice(0, -1) : href;
}

function LanguageMenu({ className = '', labelKey = 'lang.switch' }) {
  const t = useT();
  const locale = useLocale();
  const path = usePathname();
  const codes = publishedLocales(path);
  if (codes.length < 2) return null;
  const current = localeMeta(locale);
  return (
    <details className={`group relative ${className}`}>
      <summary
        className="list-none inline-flex items-center gap-1.5 min-h-11 px-3 rounded-full text-[14px] font-semibold text-[#1A1714] hover:bg-black/5 cursor-pointer whitespace-nowrap [&::-webkit-details-marker]:hidden"
        aria-label={`${t(labelKey)}: ${current.nativeName}`}
      >
        <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="uppercase tracking-wide">{locale}</span>
      </summary>
      <ul className="hidden group-open:block absolute z-40 mt-2 end-0 min-w-56 max-h-80 overflow-y-auto rounded-2xl border border-[#E7E1D7] bg-white py-2 shadow-[0_16px_40px_-24px_rgba(24,33,59,0.45)]">
        {codes.map((code) => {
          const meta = localeMeta(code);
          const active = code === locale;
          return (
            <li key={code}>
              <a
                href={switcherHref(code, path)}
                hrefLang={meta.htmlLang}
                lang={meta.htmlLang}
                aria-current={active ? 'true' : undefined}
                className={`flex items-center justify-between gap-6 min-h-11 px-4 text-[15px] whitespace-nowrap ${active ? 'font-semibold text-[#1A1714]' : 'text-[#3A342E] hover:text-[#1A1714]'}`}
              >
                <span>{meta.nativeName}</span>
                <span className="uppercase text-[12px] tracking-wide text-[#3A342E]">{code}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

export function SiteHeader() {
  const t = useT();
  const href = useHref();
  const nav = [
    { href: '/exams', label: t('nav.exams') },
    { href: '/study-plans', label: t('nav.plans') },
    { href: '/tools', label: t('nav.tools') },
    { href: '/blog', label: t('nav.blog') },
    { href: '/about', label: t('nav.about') },
    { href: '/contact', label: t('nav.contact') }
  ];
  const plannerLabel = t('nav.openPlanner');
  return (
    <header className="relative z-20">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#1A1714] focus:px-4 focus:py-2 focus:text-white">
        {t('nav.skip')}
      </a>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 sm:h-20 flex flex-nowrap items-center justify-between gap-3">
        <Wordmark priority />
        <nav aria-label={t('nav.primary')} className="hidden min-[1100px]:flex items-center gap-x-4 min-[1280px]:gap-x-6 text-[15px] text-[#4A443D] min-w-0">
          {nav.map((n) => (
            <a key={n.href} href={href(n.href)} className="whitespace-nowrap hover:text-[#1A1714] transition-colors">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <LanguageMenu className="hidden min-[1100px]:block" />
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="hidden min-[1200px]:inline-flex items-center gap-2 h-10 px-3 rounded-full text-[15px] text-[#4A443D] hover:text-[#1A1714] transition-colors whitespace-nowrap">
            <GithubMark /> {t('nav.code')}
          </a>
          <a href={href(APP_PATH)} className="hidden min-[1100px]:inline-flex items-center gap-1.5 h-10 px-4 min-[1280px]:px-5 rounded-full bg-[#1A1714] text-white text-[15px] font-medium hover:bg-black transition-colors whitespace-nowrap shrink-0">
            {plannerLabel}
          </a>
          <details className="min-[1100px]:hidden group">
            <summary className="list-none inline-flex items-center justify-center w-11 h-11 rounded-full text-[#1A1714] hover:bg-black/5 cursor-pointer [&::-webkit-details-marker]:hidden">
              <span className="sr-only">{t('nav.menu')}</span>
              <Menu className="w-5 h-5 group-open:hidden" aria-hidden="true" />
              <X className="w-5 h-5 hidden group-open:inline" aria-hidden="true" />
            </summary>
            <nav id="mobile-nav" aria-label={t('nav.menu')} className="hidden group-open:block absolute inset-x-0 top-full bg-[#F6F1E7] border-y border-[#E7E1D7] shadow-[0_20px_40px_-24px_rgba(26,23,20,0.25)]">
              <ul className="mx-auto max-w-6xl px-5 py-3">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={href(n.href)} className="block py-3 text-lg text-[#1A1714] border-b border-[#EDE7DD] whitespace-nowrap">{n.label}</a>
                  </li>
                ))}
                <li>
                  <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-3 text-lg text-[#1A1714] border-b border-[#EDE7DD]">
                    <GithubMark /> {t('nav.source')}
                  </a>
                </li>
                <li className="py-3 border-b border-[#EDE7DD]">
                  <LanguageMenu className="text-[16px]" />
                </li>
                <li className="py-4">
                  <a href={href(APP_PATH)} className="flex items-center justify-center gap-2 h-12 rounded-full bg-[#C2410C] text-white font-semibold whitespace-nowrap">
                    {plannerLabel} <ArrowRight className={arrow} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="text-[13px] font-semibold leading-5 text-[#18213B]">{title}</h2>
      <ul className="mt-3 text-[15px] leading-6 text-[#1A1714]">
        {children}
      </ul>
    </div>
  );
}

function FooterLink({ href, external, children }) {
  const to = useHref();
  return (
    <li>
      <a
        className="inline-flex items-center min-h-11 min-w-11 hover:text-[#C2410C]"
        href={external ? href : to(href)}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    </li>
  );
}

export function SiteFooter() {
  const t = useT();
  const href = useHref();
  const locale = useLocale();
  return (
    <footer className="border-t border-[#E4DDD2] bg-[#EFE8DC]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-8">
        <div className="max-w-xl">
          <Wordmark className="min-h-11" />
          <p className="mt-4 text-[16px] leading-7 text-[#1A1714]">
            {t('footer.blurb')}
          </p>
          <a href={href(APP_PATH)} className="mt-5 inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold whitespace-nowrap">
            {t('nav.openPlanner')} <ArrowRight className={arrow} aria-hidden="true" />
          </a>
          <div className="mt-5">
            <FundProjectButton lang={locale} showSubline={false} />
          </div>
          <p className="mt-3">
            <a href={href('/funding')} className="inline-flex items-center min-h-11 text-[15px] font-semibold text-[#1A1714] underline decoration-[#E7C9B4] underline-offset-4 hover:text-[#C2410C]">
              {t('footer.supportDonate')}
            </a>
          </p>
          <div className="mt-6">
            <p className="text-[13px] font-semibold leading-5 text-[#18213B]">{t('footer.supportedBy')}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={OC_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11">
                <img
                  src="/opencollective-logo.svg"
                  alt={t('footer.supportCollective')}
                  width="190"
                  height="24"
                  className="h-6 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <a href={OPEN_SOURCE_EUROPE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-11">
                <img
                  src="/ose-logo-gradient.svg"
                  alt=""
                  width="65"
                  height="24"
                  className="h-6 w-auto"
                  loading="lazy"
                  decoding="async"
                />
                <span className="text-[14px] leading-5 text-[#1A1714]">{t('funding.hostedBy')}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 items-start">
          <FooterColumn title={t('footer.exams')}>
            <FooterLink href="/exams">{t('footer.allExams')}</FooterLink>
            <FooterLink href="/study-plans">{t('footer.plans')}</FooterLink>
            {EXAM_PAGES.map((p) => (
              <FooterLink key={p.slug} href={`/exams/${p.slug}`}>{p.slug === 'delf' ? t('exam.delfLabel') : p.label}</FooterLink>
            ))}
          </FooterColumn>
          <FooterColumn title={t('footer.tools')}>
            <FooterLink href="/tools/clb-converter">{t('footer.clb')}</FooterLink>
            <FooterLink href="/tools/crs-language-points">{t('footer.crs')}</FooterLink>
            <FooterLink href="/tools/cefr-converter">{t('footer.cefr')}</FooterLink>
            <FooterLink href="/compare">{t('footer.compare')}</FooterLink>
            <FooterLink href={LIBRARY_PATH}>{t('footer.resourceLibrary')}</FooterLink>
            <FooterLink href={APP_PATH}>{t('footer.studyPlan')}</FooterLink>
          </FooterColumn>
          <FooterColumn title={t('footer.project')}>
            <FooterLink href="/about">{t('footer.about')}</FooterLink>
            <FooterLink href="/blog">{t('footer.blog')}</FooterLink>
            <FooterLink href={TRANSPARENCY_PATH}>{t('footer.transparency')}</FooterLink>
            <FooterLink href={REPO_URL} external>{t('footer.github')}</FooterLink>
            <FooterLink href={`${REPO_URL}/issues`} external>{t('footer.report')}</FooterLink>
          </FooterColumn>
          <FooterColumn title={t('footer.helpLegal')}>
            <FooterLink href="/faq">{t('footer.faq')}</FooterLink>
            <FooterLink href="/contact">{t('footer.contact')}</FooterLink>
            <FooterLink href={`mailto:${CONTACT_EMAIL}`}>{t('footer.emailUs')}</FooterLink>
            <FooterLink href={`mailto:${SUPPORT_EMAIL}`}>{t('footer.supportMail')}</FooterLink>
            <FooterLink href={`mailto:${LEGAL_EMAIL}`}>{t('footer.legalMail')}</FooterLink>
            <FooterLink href="/privacy">{t('footer.privacy')}</FooterLink>
            <FooterLink href="/terms">{t('footer.terms')}</FooterLink>
            <li>
              <button type="button" data-oe-consent-open className="inline-flex items-center min-h-11 min-w-11 hover:text-[#C2410C] text-left">
                {t('footer.cookies')}
              </button>
            </li>
          </FooterColumn>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-10 text-[13px] leading-6 text-[#1A1714] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>{t('footer.legalLine', { year: new Date().getFullYear() })}</p>
        <LanguageMenu className="text-[13px]" labelKey="lang.switchFooter" />
      </div>
    </footer>
  );
}
