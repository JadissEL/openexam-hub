/**
 * English TCF guide. Figures are copied from pages opened on REVIEWED.
 * The NCLC grid is TABLES.TCF_CANADA, checked against the IRCC Express Entry
 * language page on that date. It is not typed out a second time.
 *
 * France Éducation international’s HTML pages did not return on REVIEWED
 * (the site stopped on its security check). The format, the tasks and the
 * two global-level paragraphs come from the candidate manual the TCF
 * candidate space points to: Version Q, September 2026, Bureau des tests.
 * The PDF that opened is the copy linked below. It names France Éducation
 * international as the certifying body.
 */
import { TABLES, SKILL_LABELS } from '../../tools/clbData.js';

export const REVIEWED = '2026-12-03';

const MANUAL = 'https://flead.fr/wp-content/uploads/2026/10/manuel-du-candidat-tcf.pdf';
const PORTAL = 'https://tcfcandidat.france-education-international.fr/vous-preparer';
const IRCC_EE = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html';

const tcf = TABLES.TCF_CANADA;
const LEVELS = [10, 9, 8, 7, 6, 5, 4];
const SKILL_ORDER = ['speaking', 'listening', 'reading', 'writing'];

function span(skill, level) {
  const row = tcf.bands[skill].find((b) => b.level === level);
  return row.min === row.max ? String(row.min) : `${row.min}–${row.max}`;
}

function link(label, url) {
  return { label, url, lastChecked: REVIEWED };
}

const nclc7 = `speaking ${span('speaking', 7)}, listening ${span('listening', 7)}, reading ${span('reading', 7)} and writing ${span('writing', 7)}`;

export const TCF_GUIDE = {
  slug: 'tcf-canada',
  planner: { exam: 'TCF_CANADA', label: 'TCF Canada' },
  h1: 'Which TCF to take, and how to study for it',
  byline: 'Written by Jadiss EL ANTAKI. The figures are copied from the official pages linked on this page. This is not a coaching pitch, and it does not promise a score.',
  lastReviewed: REVIEWED,
  intro: [
    'TCF is a French test run by France Éducation international. The letters are the easy part. “The TCF” is not one exam. It is a family of versions, and the office that will read your result is picky about which one you sat.',
    'Think of a weekly grocery list. You do not buy “food”. You buy what this week’s meals actually need. A bag of the wrong flour still costs you the trip. This page is that list: TCF Canada for Canada, TCF IRN for a prefecture in France, what each paper contains, how IRCC reads a TCF Canada score, and three schedules (4, 8 and 12 weeks).',
    'On 3 December 2026 the France Éducation international website stopped on its own security check and did not return the HTML pages. The format below is from the candidate manual that the official TCF candidate space points to: Version Q, September 2026, Bureau des tests. The PDF that opened that day is linked at the bottom. It names France Éducation international as the certifying body. TCF is not TEF. TEF is a different test, run by the Chambre de commerce et d’industrie de Paris Île-de-France. IRCC accepts both TEF Canada and TCF Canada for Express Entry. They are not substitutes for each other.'
  ],
  decision: {
    title: 'Which TCF you need',
    intro: 'Walk down this list in order. Stop at the first step that names the office in front of you. The manual describes several versions. Sitting the wrong one does not become the right one after the fact.',
    steps: [
      {
        name: 'Write down who will read the result',
        text: 'Write the name of the programme, not the word TCF. Canadian immigration, Canadian citizenship, a French prefecture, a Quebec programme and a university do not ask for the same papers. If you cannot name the office, you are not ready to pay a centre.'
      },
      {
        name: 'Canada, for immigration or citizenship',
        text: 'If the reader is Immigration, Refugees and Citizenship Canada, book TCF Canada. The manual says TCF Canada is for economic immigration to Canada or for Canadian citizenship, and that you file with IRCC. It is four compulsory papers, sat as one test, lasting 2 hours 47 minutes: listening 39 multiple-choice questions in 35 minutes, reading 39 multiple-choice questions in 60 minutes, writing 3 tasks in 60 minutes, and speaking 3 tasks face to face with an examiner in 12 minutes. There is no language-structures paper. IRCC’s Express Entry list, read on 3 December 2026, names TCF Canada. It does not name TCF tout public, and it does not name TCF IRN. The level your programme wants is on the IRCC page, not in a slogan.',
        links: [
          { label: 'IRCC: Express Entry language tests', url: IRCC_EE },
          { label: 'Candidate manual, Version Q, September 2026', url: MANUAL }
        ]
      },
      {
        name: 'France: a prefecture, a resident card, or nationality',
        text: 'For a procedure in France, the manual points to TCF IRN (Intégration, Résidence et Nationalité). It is four compulsory papers and 1 hour 35 minutes in total: listening 25 multiple-choice questions in 20 minutes, reading 25 multiple-choice questions in 35 minutes, writing 3 tasks in 30 minutes, and speaking 3 tasks face to face in 10 minutes. The manual says TCF IRN tests language only. It does not test history, culture or French society. In the IRN chapter, under the law applied from 1 January 2026, it says a multi-year residence card (carte de séjour pluriannuelle) needs global A2, a resident card needs global B1, and naturalisation needs global B2. Later in the same manual, a question titled “How is the global level of TCF IRN calculated?” still describes a different Interior formula: for the multi-year card it talks about global B1 from three skills at A2 and the fourth at the top of A1; for the resident card, global B1 from three skills at B1 and the fourth at the top of A2; for naturalisation, global B1 from three skills at B2 and the fourth at the top of B1. Those two passages do not say the same thing. I will not pick a level for you while the manual disagrees with itself. Open it the week you apply, and ask the prefecture which line it wants. The manual says only the prefecture can grant an exemption.',
        links: [
          { label: 'Candidate manual, Version Q, September 2026', url: MANUAL }
        ]
      },
      {
        name: 'Studies, or Quebec',
        text: 'For study, the manual describes TCF tout public. For a first-year university application in France (the DAP procedure) or entry to a school of architecture, it says you need TCF tout public with the writing paper as well. That version is a different guide on this site. Quebec has its own version, TCF Québec. The manual says you may sit one, two, three or four of its papers, and that the total time can run from 12 minutes to 2 hours 47. The points are set by Quebec. This page does not copy that grid. IRCC’s Express Entry table further down is for TCF Canada only.'
      },
      {
        name: 'If your case is not on this list',
        text: 'Ask the office before you pay. Centres set the date and the fee. This guide does not list a price, because the manual it cites does not publish one worldwide fee.'
      }
    ]
  },
  formatLead: 'The table under this line is TCF Canada, the four compulsory papers, from the September 2026 candidate manual. TCF IRN is a shorter sitting. Its timings are in the note under the table, and in the decision step above. Do not mix the two clocks.',
  formatNote: 'Listening and reading are multiple choice. Four choices, one of them correct. The questions get harder as you go. Each recording is played once, and the question comes after the audio. On paper, you tick the square box on the first line. The round box on the second line is only for a correction, and you may correct once. Two ticks on the same line make the answer void. A wrong answer or a blank counts as 0. Only correct answers count, and the raw total is not your score: a scale uses the difficulty of each question. Writing for TCF Canada, TCF tout public and TCF Québec is three tasks: 60 to 120 words, then 120 to 150, then 120 to 180, and you must stay inside each window. Speaking for those three versions is three tasks: 2 minutes with no preparation, then 3 minutes 30 of dialogue plus 2 minutes to prepare, then 4 minutes 30 with no preparation. The examiner may interrupt you if the answer sounds memorised, and the manual says a recited text can be treated as fraud. TCF IRN writing is shorter: 30 to 60 words, then 40 to 90, then 40 to 90. TCF IRN speaking is 3 minutes, then 3 minutes 30 with no preparation time, then 3 minutes 30. The paper itself is 10 minutes.',
  scoring: {
    title: 'How the score is read',
    paragraphs: [
      'A TCF Canada attestation shows, for the papers you sat, a score for listening and a score for reading, a mark out of 20 for writing and a mark out of 20 for speaking, and a CEFR level per skill from “A1 not reached” to C2. There is no overall average of the four papers. For Express Entry you report the Canadian level, the NCLC, that matches each skill. The table below is IRCC’s TCF Canada grid, levels 4 to 10, in the order IRCC prints them. The September 2026 manual prints the same bands. Listening and reading run up to 699. Speaking and writing run up to 20. A result under the NCLC 4 row is below NCLC 4. IRCC’s Express Entry table does not print a row for every level the attestation can show.',
      'On the IRCC page read on 3 December 2026, Canadian Experience Class asks for NCLC 7 in all four abilities for TEER 0 or 1 jobs, and NCLC 5 in all four for TEER 2 or 3. Federal Skilled Worker asks for NCLC 7 in all four as a first official language, and NCLC 5 as a second official language. Federal Skilled Trades asks for NCLC 5 in speaking and listening, and NCLC 4 in reading and writing. Use the row for your programme. IRCC says the results must be less than 2 years old when you complete your Express Entry profile and when you apply for permanent residence.',
      'The manual says there is no pass or fail on the TCF itself. Pass or fail belongs to the office that asked for a level. It also says the attestation is valid for 2 years, and that TCF is a photograph of your French on that day, not a diploma for life. DELF and DALF, which the same manual distinguishes from TCF, are state diplomas. Results for a computer session that is multiple choice only are issued at the latest 10 working days after the session closes. Results for a paper session are issued at the latest 15 working days after France Éducation international receives the scripts. You collect the attestation from the TCF candidate space. You do not get the answer sheet, the writing, the recording, or a count of how many multiple-choice answers were right. There is no commented copy.',
      'TCF IRN is scored on a different sentence, and the manual prints more than one. Listening and reading are given as CEFR levels from “A1 not reached” up to B2. Writing and speaking are marks out of 20, translated into levels from “A1 not reached” up to C2. The attestation also has a table of whether global A1, A2, B1 and B2 were reached. In the marking chapter, correct answers become a score from 100 to 699, or from 100 to 399 for TCF IRN. A footnote on the results pages says TCF IRN is a score from 100 to 499, with a level up to B2. A later sentence says multiple-choice scores are out of 699, or out of 499 for TCF IRN. I am not going to collapse those three sentences into one number. Read the attestation you are given, and the line the prefecture asked for.',
      'The results pages also print a CEFR scale for the scores: under A1 is 0 to 99, A1 is 100 to 199, A2 is 200 to 299, B1 is 300 to 399, B2 is 400 to 499, C1 is 500 to 599, and C2 is 600 to 699. The detailed grid on the next page starts the A1 multiple-choice band at 101, not 100. For writing and speaking, that grid prints 1/20 for A1, 2 to 5 for A2, 6 to 9 for B1, 10 to 13 for B2, 14 to 17 for C1, and 18 to 20 for C2. Those rows are the manual’s CEFR scale. They are not the IRCC table.'
    ],
    table: {
      caption: 'TCF Canada to NCLC. IRCC’s Express Entry table. Listening and reading are scores. Speaking and writing are marks out of 20.',
      ariaLabel: 'IRCC TCF Canada NCLC table',
      columns: ['NCLC', ...SKILL_ORDER.map((id) => SKILL_LABELS[id].en)],
      rows: LEVELS.map((level) => [level === 10 ? '10 and above' : String(level), ...SKILL_ORDER.map((id) => span(id, level))]),
      notes: [
        'The September 2026 candidate manual prints these same bands, including the CEFR labels it adds beside them. For the file, use IRCC’s page. A score under the NCLC 4 row is below NCLC 4.'
      ],
      sourceLabel: 'IRCC: Express Entry, language test results (TCF Canada)',
      sourceUrl: IRCC_EE
    },
    extraTable: {
      title: 'What the IRN chapter says a prefecture asks for, from 1 January 2026',
      intro: 'These three lines are the IRN chapter of the September 2026 manual. They are not the Canadian table above, and they are not the older formula printed later in the same manual. The decision step at the top of this page quotes both.',
      caption: 'TCF IRN global levels named in the IRN chapter for procedures from 1 January 2026.',
      ariaLabel: 'TCF IRN levels from the September 2026 candidate manual',
      columns: ['Procedure in the IRN chapter', 'Global level that chapter names'],
      rows: [
        ['Carte de séjour pluriannuelle', 'A2'],
        ['Carte de résident', 'B1'],
        ['Naturalisation', 'B2']
      ],
      notes: [
        'The same manual’s later answer on how the global level is calculated still uses a different formula, and it calls the naturalisation level B1 while asking for three skills at B2. Confirm with the prefecture before you book.'
      ],
      sourceLabel: 'Candidate manual, Version Q, September 2026 (TCF IRN chapter)',
      sourceUrl: MANUAL
    }
  },
  plans: {
    title: 'A 4-week, 8-week or 12-week plan',
    intro: 'These are practice schedules, the way a grocery list is a plan for the week and not a promise about dinner. They use the free simulator and the speaking exercises that the official TCF candidate space names (600 multiple-choice questions, plus podcasts and exercises for speaking), and the task lengths in the September 2026 manual. They are not a prediction of an NCLC level. A score on a simulator is not an attestation.',
    items: [
      {
        id: '4-week',
        totalTime: 'P4W',
        title: '4 weeks, if French is already part of your week',
        intro: 'One month. Each week is a short list: one official task, done to the clock, then a note about what the task cost you. Do not add a second exam’s books on top.',
        weeks: [
          {
            name: 'Week 1. The list, before the shopping',
            text: 'Read the TCF Canada pages of the candidate manual and the IRCC language page. Write down the four papers, and the NCLC your programme asks for. Then open the free simulator on the candidate space and sit a listening set in 35 minutes, without pausing the audio to look words up. The manual says each recording is played once.',
            links: [link('TCF candidate space', PORTAL), link('IRCC language tests', IRCC_EE)]
          },
          {
            name: 'Week 2. Reading, then the word windows',
            text: 'Sit a reading set in 60 minutes. The next day, write the three Canada tasks to the manual’s windows: 60 to 120 words, then 120 to 150, then 120 to 180, inside 60 minutes. Count the words. A text outside the window is a miss even when the French is fine.',
            links: [link('Candidate manual, Version Q, September 2026', MANUAL)]
          },
          {
            name: 'Week 3. Speaking, out loud',
            text: 'Use the speaking exercises on the candidate space. Record yourself on the Canada timings: 2 minutes with no notes, then 3 minutes 30 after 2 minutes of preparation, then 4 minutes 30 with no notes. If you hear yourself reciting, stop and answer in your own words. The manual says an examiner may interrupt a memorised answer.',
            links: [link('TCF candidate space', PORTAL)]
          },
          {
            name: 'Week 4. One full basket, then stop',
            text: 'On one day, sit all four papers in order with the real timings: 35, 60, 60 and 12 minutes. The next day, re-read how you will type the result: listening and reading as scores, speaking and writing as marks out of 20, then the NCLC row. Then rest. Adding a new paper the night before does not change the format.',
            links: [link('IRCC language tests', IRCC_EE)]
          }
        ]
      },
      {
        id: '8-week',
        totalTime: 'P8W',
        title: '8 weeks, if you need a steadier list',
        intro: 'Two months. The first half is one paper at a time. The second half is the full sitting, twice, with a week between them so you can see what actually moved.',
        weeks: [
          {
            name: 'Week 1. Name the version',
            text: 'Write the office, then the version. If it is IRCC, the version is TCF Canada, four papers, no language-structures paper. If it is a prefecture, stop and use the IRN timings instead of this Canada list. Read the manual’s TCF Canada pages once, slowly.',
            links: [link('Candidate manual, Version Q, September 2026', MANUAL)]
          },
          {
            name: 'Week 2. Listening, once through',
            text: 'Two simulator listenings, each in 35 minutes. Do not pause. After the second, write down the question types you missed. That note is the shopping list for week 6. It is not a new course.',
            links: [link('TCF candidate space', PORTAL)]
          },
          {
            name: 'Week 3. Reading, one hour',
            text: 'Two simulator readings, each in 60 minutes. Mark only the questions you would still miss if you could not go back. The papers get harder as they go, so the last questions are supposed to feel harder.',
            links: [link('TCF candidate space', PORTAL)]
          },
          {
            name: 'Week 4. Writing windows',
            text: 'One full writing paper: three tasks, 60 minutes, inside 60 to 120, 120 to 150, and 120 to 180 words. Do it again two days later. Keep both texts. You are looking for the task where you run out of words, or run past the maximum.',
            links: [link('Candidate manual, Version Q, September 2026', MANUAL)]
          },
          {
            name: 'Week 5. Speaking, recorded',
            text: 'Three recorded runs of the three tasks, on the Canada timings, using the candidate-space speaking exercises. Listen back once. Note one thing you recited and one thing you actually answered.',
            links: [link('TCF candidate space', PORTAL)]
          },
          {
            name: 'Week 6. The misses only',
            text: 'Go back to the notes from weeks 2 and 3. Sit one more listening and one more reading, still to the clock. Do not open a new book this week.',
            links: [link('TCF candidate space', PORTAL)]
          },
          {
            name: 'Week 7. A full basket',
            text: 'All four papers in one day, real timings, no dictionary. The next day, convert each score with the IRCC table on this page. Write the four NCLC levels. They do not have to match.',
            links: [link('IRCC language tests', IRCC_EE)]
          },
          {
            name: 'Week 8. One more basket, then the form',
            text: 'Repeat the full sitting. Then read the IRCC rules for your programme again, and the two-year validity. Stop adding tasks after that.',
            links: [link('IRCC language tests', IRCC_EE)]
          }
        ]
      },
      {
        id: '12-week',
        totalTime: 'P12W',
        title: '12 weeks, if French is not yet a weekly habit',
        intro: 'Three months. The first month is the shape of the test. The second month is the clock. The third month is two full sittings and then rest. Still no promise of a level.',
        weeks: [
          {
            name: 'Weeks 1 and 2. Learn the shape',
            text: 'Read the manual’s pages on TCF Canada and on the four papers. Write the timings on a card you can see: 35, 60, 60, 12. Open the simulator and do a short set without caring about a score. You are learning where the buttons are.',
            links: [link('TCF candidate space', PORTAL), link('Candidate manual, Version Q, September 2026', MANUAL)]
          },
          {
            name: 'Weeks 3 and 4. Listening and reading, short of the clock',
            text: 'One listening and one reading a week from the simulator. The first week you may pause. The second week you do not. Each recording is played once on the day.',
            links: [link('TCF candidate space', PORTAL)]
          },
          {
            name: 'Weeks 5 and 6. Writing, one task at a time',
            text: 'Week 5 is task 1 only, 60 to 120 words, more than once. Week 6 adds task 2, 120 to 150 words. Do not start task 3 until both of those stay inside the window.',
            links: [link('Candidate manual, Version Q, September 2026', MANUAL)]
          },
          {
            name: 'Weeks 7 and 8. Task 3, then speaking',
            text: 'Week 7 is the third writing task, 120 to 180 words, comparing two points of view and giving yours. Week 8 is speaking, recorded, on the three Canada timings, from the candidate-space exercises.',
            links: [link('TCF candidate space', PORTAL)]
          },
          {
            name: 'Weeks 9 and 10. To the clock',
            text: 'Each week, one paper at the real length. Listening 35, reading 60, writing 60, speaking 12. Keep a one-line note of what you ran out of: time, words, or the question.',
            links: [link('TCF candidate space', PORTAL)]
          },
          {
            name: 'Week 11. The first full basket',
            text: 'All four papers in one day. The next day, read the four results against the IRCC table. Circle the skill that is furthest from the level your programme asks for. That skill is the only extra work in the last week.',
            links: [link('IRCC language tests', IRCC_EE)]
          },
          {
            name: 'Week 12. One skill, then stop',
            text: 'Two sessions on the skill you circled, then one calm reading of how the attestation is filed. Do not sit a new full test the day before the real one.',
            links: [link('IRCC language tests', IRCC_EE)]
          }
        ]
      }
    ],
    caution: 'These weeks are a practice list. They are not an NCLC, and a simulator score is not the attestation. The manual says a result can move from one sitting to the next because the papers are not the same paper. If a prefecture is the reader, use the IRN timings, not the Canada ones.'
  },
  mistakes: {
    title: 'Common mistakes',
    items: [
      {
        title: 'Booking tout public, or TCF IRN, for an IRCC file',
        text: 'IRCC’s Express Entry list names TCF Canada. TCF tout public has a language-structures paper and optional writing and speaking. TCF IRN is the short test for procedures in France. The centre is following the version you booked. Check the convocation before the day.'
      },
      {
        title: 'Typing a listening score into the speaking box',
        text: 'Listening and reading are scores, up to 699. Speaking and writing are marks out of 20. The NCLC rows are not the same shape. A 16 in speaking is a high mark. A 16 in listening is not a score on that scale.'
      },
      {
        title: 'Counting correct answers and calling it the score',
        text: 'Only correct answers count, and a blank is 0. The manual then applies a scale that uses the difficulty of the question. You cannot average the four papers yourself, and France Éducation international does not tell you how many answers were right.'
      },
      {
        title: 'Pausing the audio, or writing outside the word window',
        text: 'Each recording is played once. The question comes after it. For TCF Canada the writing windows are 60 to 120, 120 to 150, and 120 to 180 words. For TCF IRN they are 30 to 60, 40 to 90, and 40 to 90. The manual says you have to respect the minimum and the maximum.'
      },
      {
        title: 'Reciting a prepared speech',
        text: 'The examiner may interrupt you if the answer sounds learned by heart, and the manual says that can be treated as fraud. Practise the task types. Do not memorise one script.'
      },
      {
        title: 'Treating the two IRN paragraphs as one rule',
        text: 'The IRN chapter, for procedures from 1 January 2026, names global A2, B1 and B2. A later answer in the same manual still describes a different formula and still says “global B1” for naturalisation. Ask the prefecture which line it is using this month. This page will not choose for you.'
      }
    ]
  },
  links: {
    intro: 'Each link is a page opened on the date under it. The France Éducation international HTML pages did not get past their security check on that date, so the format is cited from the candidate manual the official candidate space points to.',
    items: [
      link('TCF candidate space: the manual, the free simulator and the speaking exercises', PORTAL),
      link('Candidate manual, Version Q, September 2026 (the PDF that opened; it names France Éducation international)', MANUAL),
      link('IRCC: Express Entry language test results, including the TCF Canada table', IRCC_EE)
    ]
  },
  faq: [
    {
      q: 'Is TCF Canada the same test as TCF tout public?',
      a: 'No. The September 2026 candidate manual gives TCF Canada four compulsory papers and 2 hours 47 minutes, with no language-structures paper. TCF tout public is a different version, with its own guide on this site. IRCC’s Express Entry list names TCF Canada.'
    },
    {
      q: 'What is TCF IRN, and which level does a prefecture want?',
      a: 'TCF IRN is the version for integration, residence and nationality in France. The manual gives it four compulsory papers and 1 hour 35 minutes, and says it tests language only. From 1 January 2026 the IRN chapter names global A2 for a carte de séjour pluriannuelle, global B1 for a carte de résident, and global B2 for naturalisation. A later answer in the same manual still describes a different formula. Ask the prefecture which line it wants.'
    },
    {
      q: 'What TCF Canada scores are NCLC 7?',
      a: `On IRCC’s Express Entry table, NCLC 7 is ${nclc7}. Listening and reading are scores. Speaking and writing are marks out of 20. The level your programme asks for can be higher or lower than 7. Read the IRCC page for that programme.`
    },
    {
      q: 'How long is a TCF attestation valid?',
      a: 'The September 2026 manual says the attestation is valid for 2 years. It is not a diploma for life. IRCC, for Express Entry, says the results must be less than 2 years old when you complete your profile and when you apply for permanent residence.'
    },
    {
      q: 'Can I see which multiple-choice answers I got right?',
      a: 'No. The manual says you do not get the answer sheet, the writing, the recording, or a count of correct multiple-choice answers, and that the copies are not annotated.'
    },
    {
      q: 'Is OpenExam Hub affiliated with France Éducation international or IRCC?',
      a: 'No. OpenExam Hub is an independent, free project. It is not affiliated with, endorsed by or sponsored by France Éducation international or IRCC. It only links to material they publish.'
    }
  ]
};
