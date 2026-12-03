import React, { useState } from 'react';
import { useT } from '../i18n/LocaleContext.jsx';

/** Public 75-second demo on the Jadiss EL ANTAKI channel. Published 27 Nov 2026. */
export const DEMO_VIDEO = {
  id: 'zpovLKLru6Y',
  watchUrl: 'https://www.youtube.com/watch?v=zpovLKLru6Y',
  embedUrl: 'https://www.youtube-nocookie.com/embed/zpovLKLru6Y',
  thumbnailUrl: 'https://i.ytimg.com/vi/zpovLKLru6Y/hqdefault.jpg',
  uploadDate: '2026-11-27',
  duration: 'PT1M15S'
};

export function demoVideoJsonLd(name, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: DEMO_VIDEO.thumbnailUrl,
    uploadDate: DEMO_VIDEO.uploadDate,
    duration: DEMO_VIDEO.duration,
    embedUrl: DEMO_VIDEO.embedUrl
  };
}

/**
 * Click-to-load player. The first paint is a thumbnail and a link.
 * The youtube-nocookie iframe is added only after a click, so the page
 * does not load YouTube's JavaScript.
 */
export function YoutubeDemo({ className = '' }) {
  const t = useT();
  const [playing, setPlaying] = useState(false);
  const name = t('demo.name');
  const description = t('demo.description');
  return (
    <figure className={className}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(demoVideoJsonLd(name, description)) }} />
      <div className="overflow-hidden rounded-[18px] bg-[#1A1714] ring-1 ring-black/[0.07] shadow-[0_40px_80px_-40px_rgba(60,40,20,0.45)]">
        {playing ? (
          <iframe
            src={`${DEMO_VIDEO.embedUrl}?autoplay=1`}
            title={name}
            className="block w-full aspect-video bg-[#1A1714]"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="relative block w-full" aria-label={t('demo.play')}>
            <img
              src={DEMO_VIDEO.thumbnailUrl}
              alt=""
              width={480}
              height={360}
              className="block w-full aspect-video object-cover bg-[#1A1714]"
            />
            <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#1A1714]">
                <svg viewBox="0 0 24 24" className="w-7 h-7 ms-0.5" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[15px] leading-relaxed">
        <a href={DEMO_VIDEO.watchUrl} target="_blank" rel="noopener noreferrer" className="text-[#C2410C] underline underline-offset-4">
          {t('demo.watch')}
        </a>
      </figcaption>
    </figure>
  );
}
