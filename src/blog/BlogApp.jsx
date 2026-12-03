import React from 'react';
import { ArrowRight, Rss } from 'lucide-react';
import { SiteHeader, SiteFooter } from '../landing/SiteChrome.jsx';
import { ink, muted, eyebrow, lead, pageFont } from '../landing/theme.js';
import { examPagesForTag } from '../seo/site.js';
import { relatedPostsFor } from './related.js';
import { useHref, useLocale, useT } from '../i18n/LocaleContext.jsx';
import { localeMeta } from '../i18n/locales.js';

const arrow = 'w-4 h-4 rtl:-scale-x-100';

export const EXAM_LABELS = {
  TCF: 'TCF',
  TEF: 'TEF',
  TEF_CANADA: 'TEF Canada',
  TCF_CANADA: 'TCF Canada',
  DELF: 'DELF',
  DALF: 'DALF',
  IELTS: 'IELTS',
  CAMBRIDGE: 'Cambridge English',
  TOEFL: 'TOEFL',
  CELPIP: 'CELPIP',
  GOETHE: 'Goethe',
  TELC: 'telc',
  TESTDAF: 'TestDaF',
  DELE: 'DELE'
};

export const AUDIENCE_LABELS = {
  students: 'Students',
  professionals: 'Professionals',
  immigration: 'Immigration'
};

export function examLabel(id) {
  const key = String(id || '').trim().toUpperCase();
  return EXAM_LABELS[key] || key;
}

export function plannerUrl(examId) {
  const id = String(examId || '').trim().toUpperCase();
  return id ? `/app?exam=${encodeURIComponent(id)}` : '/app';
}

export function formatDate(iso, locale = 'en') {
  const [y, m, d] = String(iso).split('-').map(Number);
  if (!y || !m || !d) return String(iso);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(localeMeta(locale || 'en').dateLocale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  });
}

function PageShell({ title, children }) {
  const locale = useLocale();
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1A1714] antialiased" style={pageFont} lang={localeMeta(locale).htmlLang}>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}

function ExamFilter({ exams, active }) {
  const t = useT();
  const href = useHref();
  const allActive = !active;
  return (
    <nav aria-label={t('blog.filterByExam')} className="flex flex-wrap gap-2">
      <a
        href={href('/blog')}
        aria-current={allActive ? 'page' : undefined}
        className={`inline-flex items-center h-9 px-3.5 rounded-full text-[14px] font-medium transition-colors ${
          allActive ? 'bg-[#1A1714] text-white' : 'bg-white border border-[#E7E1D7] text-[#3B352F] hover:border-[#1A1714]'
        }`}
      >
        {t('blog.allExams')}
      </a>
      {exams.map((id) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={href(`/blog/tag/${id}`)}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex items-center h-9 px-3.5 rounded-full text-[14px] font-medium transition-colors ${
              isActive ? 'bg-[#1A1714] text-white' : 'bg-white border border-[#E7E1D7] text-[#3B352F] hover:border-[#1A1714]'
            }`}
          >
            {examLabel(id)}
          </a>
        );
      })}
    </nav>
  );
}

function CoverImage({ cover, href, className = '', priority = false }) {
  if (!cover?.src) return null;
  // The first cover on a page is usually the LCP element: fetch it early; lazy-load the rest.
  const img = (
    <img
      src={cover.src}
      alt={cover.alt || ''}
      className={`w-full h-auto object-cover ${className}`}
      decoding="async"
      {...(priority ? { fetchpriority: 'high' } : { loading: 'lazy' })}
    />
  );
  return href ? <a href={href} className="block">{img}</a> : img;
}

function PostCard({ post, first = false }) {
  const t = useT();
  const href = useHref();
  const locale = useLocale();
  return (
    <article className="border-b border-[#D9D1C5] py-8 sm:py-10">
      {post.cover ? (
        <div className="mb-5 overflow-hidden rounded-2xl bg-[#EDE7DD]">
          <CoverImage cover={post.cover} href={href(post.url)} priority={first} />
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#6B635A]">
        <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
        <span aria-hidden="true">·</span>
        <span>{t('blog.minutes', { minutes: post.readingMinutes })}</span>
        {post.draft ? (
          <>
            <span aria-hidden="true">·</span>
            <span className="uppercase tracking-[0.14em] font-semibold text-[#9A3412]">{t('blog.draftBadge')}</span>
          </>
        ) : null}
      </div>
      <h2 className={`mt-3 font-display ${ink} text-[28px] sm:text-[34px] leading-[1.15] tracking-[-0.02em] font-medium`}>
        <a href={href(post.url)} className="hover:text-[#C2410C]">{post.title}</a>
      </h2>
      <p className={`mt-3 ${lead} max-w-3xl text-[17px] sm:text-[18px]`}>{post.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={t('blog.examsAudiences')}>
        {post.exams.map((id) => (
          <li key={id}>
            <a href={href(`/blog/tag/${id}`)} className="inline-flex items-center h-7 px-2.5 rounded-full bg-[#EDE7DD] text-[13px] font-medium text-[#3B352F] hover:bg-[#E7C9B4]">
              {examLabel(id)}
            </a>
          </li>
        ))}
        {post.audience.map((id) => (
          <li key={id}>
            <span className="inline-flex items-center h-7 px-2.5 rounded-full border border-[#E7E1D7] text-[13px] text-[#5C554C]">
              {t(`blog.audience.${id}`) || id}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function EmptyList() {
  const t = useT();
  return (
    <div className="py-16 max-w-2xl">
      <h2 className={`font-display ${ink} text-[28px] sm:text-[32px] tracking-[-0.02em] font-medium`}>
        {t('blog.emptyTitle')}
      </h2>
      <p className={`mt-4 ${lead}`}>
        {t('blog.emptyBody')}{' '}
        <a className="text-[#C2410C] underline underline-offset-4" href="mailto:hello@openexamhub.org">hello@openexamhub.org</a>.
      </p>
    </div>
  );
}

/** Exam guide pages (/exams/<slug>) for a list of blog exam tags, without duplicates. */
function examGuidesFor(tags) {
  const seen = new Set();
  const out = [];
  for (const t of tags || []) {
    for (const page of examPagesForTag(t)) {
      if (!seen.has(page.slug)) {
        seen.add(page.slug);
        out.push(page);
      }
    }
  }
  return out;
}

function ExamGuideLinks({ tags, className = '' }) {
  const t = useT();
  const href = useHref();
  const guides = examGuidesFor(tags);
  if (!guides.length) return null;
  return (
    <p className={`text-[15px] ${muted} ${className}`}>
      <span className="font-semibold text-[#1A1714]">{guides.length === 1 ? t('blog.guidesOne') : t('blog.guidesMany')}</span>{' '}
      {guides.map((g, i) => (
        <React.Fragment key={g.slug}>
          {i > 0 ? ', ' : null}
          <a href={href(`/exams/${g.slug}`)} className="text-[#C2410C] underline underline-offset-4">
            {t('blog.guidePractice', { label: g.label })}
          </a>
        </React.Fragment>
      ))}
    </p>
  );
}

export function BlogIndex({ posts, exam = null }) {
  const t = useT();
  const href = useHref();
  const exams = [...new Set(posts.flatMap((p) => p.exams))].sort((a, b) => examLabel(a).localeCompare(examLabel(b)));
  const list = exam ? posts.filter((p) => p.exams.includes(exam)) : posts;
  const knownExam = exam && (EXAM_LABELS[exam] || exam);
  const title = exam ? `Blog · ${examLabel(exam)}` : 'Blog';
  const intro = exam
    ? t('blog.tagDescription', { exam: examLabel(exam) })
    : t('blog.indexIntro');

  return (
    <PageShell title={title}>
      <header className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-16 pb-6 sm:pb-8">
        <p className={eyebrow}>{exam ? t('crumb.blog') : t('blog.fromHub')}</p>
        <h1 className={`mt-4 font-display ${ink} text-5xl sm:text-6xl tracking-[-0.03em] font-medium leading-[1.02]`}>
          {exam ? t('blog.guidesTitle', { exam: examLabel(exam) }) : t('crumb.blog')}
        </h1>
        <p className={`mt-6 max-w-3xl ${lead}`}>{intro}</p>
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <ExamFilter exams={exams} active={exam} />
          <a href={href('/blog/rss.xml')} className={`inline-flex items-center gap-2 text-[14px] font-medium ${muted} hover:text-[#C2410C]`}>
            <Rss className="w-4 h-4" aria-hidden="true" /> {t('blog.rss')}
          </a>
        </div>
        {exam ? <ExamGuideLinks tags={[exam]} className="mt-6" /> : null}
        {exam === 'IELTS' ? (
          <p className={`mt-3 text-[15px] ${muted}`}>
            {t('blog.compareToefl')}{' '}
            <a href={href('/exams/toefl')} className="text-[#C2410C] underline underline-offset-4">{t('blog.toeflGuide')}</a>.
          </p>
        ) : null}
        {!exam ? (
          <p className={`mt-3 text-[15px] ${muted}`}>
            {t('blog.howWorks')} <a href={href('/faq')} className="text-[#C2410C] underline underline-offset-4">{t('blog.readFaq')}</a>.
          </p>
        ) : null}
        {exam && !knownExam ? (
          <p className={`mt-8 ${muted}`}>{t('blog.unknownExam', { exam })}</p>
        ) : null}
      </header>
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-24" aria-label={t('blog.articles')}>
        {list.length ? list.map((post, i) => <PostCard key={post.slug} post={post} first={i === 0} />) : <EmptyList />}
        {exam ? (
          <p className="mt-10">
            <a href={href('/blog')} className="text-[#C2410C] underline underline-offset-4">{t('blog.allPosts')}</a>
          </p>
        ) : null}
      </section>
    </PageShell>
  );
}

function TableOfContents({ headings }) {
  const t = useT();
  if (!headings?.length) return null;
  return (
    <nav aria-labelledby="toc-title" className="lg:sticky lg:top-8">
      <details className="group rounded-2xl border border-[#E7E1D7] bg-white/70 px-5 py-4" open>
        <summary className="cursor-pointer list-none font-semibold text-[15px] text-[#1A1714] [&::-webkit-details-marker]:hidden flex items-center justify-between gap-3">
          <span id="toc-title">{t('blog.onThisPage')}</span>
          <span className="lg:hidden text-[13px] font-medium text-[#6B635A] group-open:hidden">{t('blog.show')}</span>
          <span className="lg:hidden text-[13px] font-medium text-[#6B635A] hidden group-open:inline">{t('blog.hide')}</span>
        </summary>
        <ol className="mt-3 space-y-2 text-[15px] leading-snug text-[#3B352F]">
          {headings.map((h) => (
            <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
              <a href={`#${h.id}`} className="hover:text-[#C2410C]">{h.text}</a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}

function RoadmapCta({ exams }) {
  const t = useT();
  const href = useHref();
  if (!exams?.length) {
    return (
      <a href={href('/app')} className="mt-4 inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold">
        {t('blog.buildStudyPlan')} <ArrowRight className={arrow} aria-hidden="true" />
      </a>
    );
  }
  return (
    <ul className="mt-5 flex flex-col sm:flex-row flex-wrap gap-3">
      {exams.map((id) => (
        <li key={id}>
          <a
            href={href(plannerUrl(id))}
            className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold"
          >
            {t('blog.buildPlan', { exam: examLabel(id) })} <ArrowRight className={arrow} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function RelatedPosts({ post, posts }) {
  const t = useT();
  const href = useHref();
  const related = relatedPostsFor(post, posts);
  if (!related.length) return null;
  return (
    <section aria-labelledby="related-posts-title" className="mt-14 pt-10 border-t border-[#E7E1D7]">
      <h2 id="related-posts-title" className={`font-display ${ink} text-[28px] sm:text-[32px] tracking-[-0.02em] font-medium`}>
        {t('blog.related')}
      </h2>
      <ul className="mt-5 space-y-3 text-[16px] leading-snug">
        {related.map((p) => (
          <li key={p.slug}>
            <a href={href(p.url)} className="text-[#C2410C] underline underline-offset-4">{p.title}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BlogPost({ post, posts = [] }) {
  const t = useT();
  const href = useHref();
  const locale = useLocale();
  if (!post) return <BlogNotFound />;
  const verified = formatDate(post.lastVerified, locale);
  const published = formatDate(post.date, locale);
  const updated = post.updated && post.updated !== post.date ? formatDate(post.updated, locale) : null;

  return (
    <PageShell title={post.title}>
      <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-16 pb-24">
        <nav aria-label={t('nav.breadcrumb')} className="text-[14px]">
          <a href={href('/')} className="inline-flex items-center min-h-11 text-[#C2410C] underline underline-offset-4">{t('crumb.home')}</a>
          <span className="text-[#6B635A]"> / </span>
          <a href={href('/blog')} className="inline-flex items-center min-h-11 text-[#C2410C] underline underline-offset-4">{t('crumb.blog')}</a>
          <span className="text-[#6B635A]"> / </span>
          {post.exams.map((id, i) => (
            <React.Fragment key={id}>
              {i > 0 ? <span className="text-[#6B635A]">, </span> : null}
              <a href={href(`/blog/tag/${id}`)} className="inline-flex items-center min-h-11 text-[#C2410C] underline underline-offset-4">{examLabel(id)}</a>
            </React.Fragment>
          ))}
        </nav>
        <header className="mt-5 max-w-3xl">
          {post.draft ? (
            <p className="mb-5 rounded-2xl border border-[#E7C9B4] bg-[#FDF3EC] px-4 py-3 text-[15px] leading-relaxed text-[#7C2D12]" role="note">
              {t('blog.draft')}
            </p>
          ) : null}
          <p className={eyebrow}>{t('blog.eyebrow')}</p>
          <h1 className={`mt-4 font-display ${ink} text-[36px] sm:text-5xl lg:text-6xl tracking-[-0.03em] font-medium leading-[1.05]`}>
            {post.title}
          </h1>
          <p className={`mt-6 ${lead}`}>{post.description}</p>
          <p className={`mt-6 text-[15px] ${muted}`}>
            {t('blog.byline', { name: 'Jadiss EL ANTAKI' })}
            {' · '}
            <a href={href('/about')} className="underline underline-offset-4">{t('nav.about')}</a>
          </p>
          <p className={`mt-2 text-[15px] ${muted}`}>
            <span className="font-semibold text-[#1A1714]">{t('blog.asOf', { date: verified })}</span>
            {' '}{t('blog.published', { date: published })}
            {updated ? ` · ${t('blog.updated', { date: updated })}` : ''}.
            {' '}{t('blog.minRead', { minutes: post.readingMinutes })}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={t('blog.examsAudiences')}>
            {post.exams.map((id) => (
              <li key={id}>
                <a href={href(`/blog/tag/${id}`)} className="inline-flex items-center h-7 px-2.5 rounded-full bg-[#EDE7DD] text-[13px] font-medium text-[#3B352F] hover:bg-[#E7C9B4]">
                  {examLabel(id)}
                </a>
              </li>
            ))}
            {post.audience.map((id) => (
              <li key={id}>
                <span className="inline-flex items-center h-7 px-2.5 rounded-full border border-[#E7E1D7] text-[13px] text-[#5C554C]">
                  {t(`blog.audience.${id}`) || id}
                </span>
              </li>
            ))}
          </ul>
          <ExamGuideLinks tags={post.exams} className="mt-5" />
          <p className={`mt-2 text-[15px] ${muted}`}>
            {t('blog.questions')} <a href={href('/faq')} className="text-[#C2410C] underline underline-offset-4">{t('blog.readFaq')}</a>.
          </p>
        </header>

        {post.cover ? (
          <figure className="mt-10 max-w-3xl">
            <div className="overflow-hidden rounded-2xl bg-[#EDE7DD]">
              <CoverImage cover={post.cover} priority />
            </div>
            {post.cover.credit ? (
              <figcaption className={`mt-3 text-[14px] leading-relaxed ${muted}`}>{post.cover.credit}</figcaption>
            ) : null}
          </figure>
        ) : null}

        <div className="mt-12 grid lg:grid-cols-[minmax(0,1fr)_16rem] gap-10 lg:gap-16 items-start">
          <aside className="lg:col-start-2 lg:row-start-1">
            <TableOfContents headings={post.headings} />
          </aside>
          <div className="lg:col-start-1 lg:row-start-1">
            <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

            {post.faq?.length ? (
              <section aria-labelledby="post-faq-title" className="mt-14 pt-10 border-t border-[#E7E1D7]">
                <h2 id="post-faq-title" className={`font-display ${ink} text-[28px] sm:text-[32px] tracking-[-0.02em] font-medium`}>
                  {t('blog.faq')}
                </h2>
                <div className="mt-4 divide-y divide-[#E7E1D7] border-y border-[#E7E1D7]">
                  {post.faq.map((item) => (
                    <details key={item.q} className="group py-5">
                      <summary className={`cursor-pointer list-none font-semibold text-[17px] sm:text-lg ${ink} [&::-webkit-details-marker]:hidden flex items-start justify-between gap-4`}>
                        {item.q}
                        <span className="text-[#C2410C] group-open:rotate-45 transition-transform text-xl leading-none" aria-hidden="true">+</span>
                      </summary>
                      <p className={`mt-3 pr-8 text-[16px] leading-[1.7] ${muted}`}>{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {post.sources?.length ? (
              <section aria-labelledby="sources-title" className="mt-14 pt-10 border-t border-[#E7E1D7]">
                <h2 id="sources-title" className={`font-display ${ink} text-[28px] sm:text-[32px] tracking-[-0.02em] font-medium`}>
                  {t('blog.sources')}
                </h2>
                <p className={`mt-3 text-[15px] ${muted}`}>{t('blog.sourcesLead', { date: verified })}</p>
                <ol className="mt-5 space-y-3 text-[16px] leading-snug">
                  {post.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#C2410C] underline underline-offset-4 break-words">
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            <RelatedPosts post={post} posts={posts} />

            <section aria-labelledby="cta-title" className="mt-14 rounded-3xl bg-[#1A1714] text-white px-6 sm:px-8 py-8 sm:py-10">
              <h2 id="cta-title" className="font-display text-[28px] sm:text-[32px] tracking-[-0.02em] font-medium">
                {t('blog.ctaTitle')}
              </h2>
              <p className="mt-3 text-[16px] sm:text-[17px] leading-relaxed text-[#D9D2C8] max-w-xl">
                {t('blog.ctaBody')}
              </p>
              <RoadmapCta exams={post.exams} />
            </section>
          </div>

        </div>
      </article>
    </PageShell>
  );
}

export function BlogNotFound() {
  const t = useT();
  const href = useHref();
  return (
    <PageShell title={t('blog.notFound')}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 pb-32">
        <p className={eyebrow}>{t('crumb.blog')}</p>
        <h1 className={`mt-4 font-display ${ink} text-5xl tracking-[-0.03em] font-medium`}>{t('blog.notFoundH1')}</h1>
        <p className={`mt-6 max-w-xl ${lead}`}>
          {t('blog.notFoundBody')}
        </p>
        <a href={href('/blog')} className="mt-8 inline-flex items-center gap-2 text-[#C2410C] font-semibold underline underline-offset-4">
          {t('blog.back')} <ArrowRight className={arrow} aria-hidden="true" />
        </a>
      </div>
    </PageShell>
  );
}

/** Tiny path router for /blog, /blog/:slug and /blog/tag/:exam. */
export function parseBlogPath(pathname) {
  const p = String(pathname || '').replace(/\/+$/, '') || '/';
  if (p === '/blog') return { kind: 'index' };
  const tag = p.match(/^\/blog\/tag\/([^/]+)$/i);
  if (tag) return { kind: 'tag', exam: decodeURIComponent(tag[1]).toUpperCase() };
  const slug = p.match(/^\/blog\/([^/]+)$/i);
  if (slug) {
    const value = decodeURIComponent(slug[1]);
    if (value.toLowerCase() === 'rss.xml' || value.toLowerCase() === 'tag') return { kind: 'skip' };
    return { kind: 'post', slug: value };
  }
  return null;
}

export default function BlogApp({ pathname, posts }) {
  const route = parseBlogPath(pathname);
  if (!route || route.kind === 'skip') return <BlogNotFound />;
  if (route.kind === 'index') return <BlogIndex posts={posts} />;
  if (route.kind === 'tag') return <BlogIndex posts={posts} exam={route.exam} />;
  const post = posts.find((p) => p.slug === route.slug);
  return <BlogPost post={post} posts={posts} />;
}
