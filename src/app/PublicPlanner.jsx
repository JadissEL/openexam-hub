import React from 'react';
import { SiteHeader, SiteFooter } from '../landing/SiteChrome.jsx';
import { ink, muted, eyebrow, lead, pageFont } from '../landing/theme.js';

/**
 * Readable signed-out /app page. No Firebase, no ads. The same copy is rendered
 * below the sign-in form once JavaScript loads.
 */
export const PLANNER_EXAMPLE = [
  {
    title: 'Days 1–10: Format and official samples',
    tasks: [
      'Read the official TEF Canada presentation so you know the timing and task types for each paper.',
      'Work through the official sample papers for reading and listening.',
      'Read IRCC’s language-test page and note that Express Entry uses the Équivalence ancien score column, not Score/699.'
    ]
  },
  {
    title: 'Days 11–20: Writing and speaking tasks',
    tasks: [
      'Practise writing section A (a short news item, at least 80 words, 25 minutes) and section B (an argument, at least 200 words, 35 minutes).',
      'Practise speaking section A (obtain information, 5 minutes) and section B (convince, 10 minutes).'
    ]
  },
  {
    title: 'Days 21–30: Timed run-through and rest',
    tasks: [
      'Sit the official listening sample (40 minutes, played once) and the reading sample (60 minutes).',
      'Rest the day before the exam. A retake is possible only after 20 days, and the board does not offer a remark.'
    ]
  }
];

export function PlannerExplainer({ withChrome = false }) {
  const body = (
    <article className={withChrome ? 'mx-auto max-w-3xl px-5 sm:px-8 pt-10 sm:pt-16 pb-24' : 'mt-16 border-t border-[#E7E1D7] pt-10 text-left'}>
      <p className={eyebrow}>Study planner</p>
      {withChrome ? (
        <h1 className={`mt-4 font-display text-[38px] sm:text-5xl tracking-[-0.03em] font-medium leading-[1.05] ${ink}`}>What the planner does</h1>
      ) : (
        <h2 className={`mt-3 text-[26px] font-semibold tracking-tight ${ink}`}>What the planner does</h2>
      )}
      <p className={`mt-4 ${withChrome ? lead : 'text-[16px] leading-[1.7] text-[#5C554C]'}`}>
        OpenExam Hub turns free pages from the exam body into a day-by-day plan. You choose the exam, a target level and how many days you have. The plan points at those official pages. It does not predict a score, and it does not include testimonials.
      </p>
      <h3 className={`mt-8 font-semibold text-[18px] ${ink}`}>How to use it</h3>
      <ol className={`mt-3 list-decimal pl-5 space-y-2 text-[16px] leading-[1.7] ${muted}`}>
        <li>Create a free account on this page. The account saves the plan on your devices. There is no paid tier.</li>
        <li>Choose the exam, the level and the number of days. A short placement check is there if you are not sure of the level.</li>
        <li>Read the phases and open the official links. Tick tasks as you finish them. You can export the plan as Markdown or JSON.</li>
      </ol>
      <h3 className={`mt-8 font-semibold text-[18px] ${ink}`}>Example output: a 30-day TEF Canada plan</h3>
      <p className={`mt-3 text-[16px] leading-[1.7] ${muted}`}>
        This sample is the same shape the planner shows for TEF Canada. The four compulsory immigration papers are reading, listening, writing and speaking. Listening is played once. Writing is two sections. IRCC reads the Équivalence ancien score column. Sources: the Le français des affaires presentation and IRCC’s Express Entry language-test page.
      </p>
      <ol className="mt-4 space-y-4">
        {PLANNER_EXAMPLE.map((phase) => (
          <li key={phase.title} className="rounded-2xl border border-[#E7E1D7] bg-white/80 p-4">
            <h4 className={`font-semibold ${ink}`}>{phase.title}</h4>
            <ul className={`mt-2 list-disc pl-5 space-y-1 text-[15px] leading-[1.6] ${muted}`}>
              {phase.tasks.map((task) => <li key={task}>{task}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-[14px] leading-relaxed text-[#6B635A]">
        Ads are not shown on this signed-out page. A signed-in study screen is the only place an ad can appear, and only when that screen has a plan on it.
      </p>
    </article>
  );
  if (!withChrome) return body;
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1A1714] antialiased" style={pageFont}>
      <SiteHeader />
      <main id="main">{body}</main>
      <SiteFooter />
    </div>
  );
}

export default function PublicPlanner() {
  return <PlannerExplainer withChrome />;
}
