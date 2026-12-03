/**
 * English IELTS guide. Figures are copied from pages opened on REVIEWED.
 * The CLB grid is TABLES.IELTS_GT. IRCC prints the lowest score that earns
 * each level, and a range only on the top row, so that is what this page
 * prints. The filled-in gaps used by the converter are not presented as
 * IRCC’s own ranges.
 */
import { TABLES, SKILL_LABELS } from '../../tools/clbData.js';

export const REVIEWED = '2026-12-03';

const ACADEMIC = 'https://ielts.org/take-a-test/test-types/ielts-academic-test';
const GENERAL = 'https://ielts.org/take-a-test/test-types/ielts-general-training-test';
const CEFR = 'https://ielts.org/organisations/ielts-for-organisations/compare-ielts/ielts-and-the-cefr';
const BC_FORMAT = 'https://takeielts.britishcouncil.org/take-ielts/prepare/test-format';
const IDP_TIME = 'https://ielts.idp.com/prepare/article-how-to-manage-your-time-during-the-ielts-test';
const IRCC_EE = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html';

const ielts = TABLES.IELTS_GT;
const LEVELS = [10, 9, 8, 7, 6, 5, 4];
const SKILL_ORDER = ['speaking', 'listening', 'reading', 'writing'];

function band(value) {
  return Number.isInteger(value) ? value.toFixed(1) : String(value);
}

function cell(skill, level) {
  const row = ielts.bands[skill].find((b) => b.level === level);
  if (level === 10) return `${band(row.min)}–${band(row.max)}`;
  return band(row.min);
}

function link(label, url) {
  return { label, url, lastChecked: REVIEWED };
}

export const IELTS_GUIDE = {
  slug: 'ielts',
  h1: 'Which IELTS to take, and how to study for it',
  byline: 'Written by Jadiss EL ANTAKI. The figures are copied from the official pages linked on this page. This is not a coaching pitch, and it does not promise a band.',
  lastReviewed: REVIEWED,
  intro: [
    'IELTS is an English test. There are two versions that people mix up, the way two shopping lists can share the milk and the bread and still not be the same list. Listening and Speaking are the shared items. Reading and Writing are not.',
    'IELTS.org says to choose Academic for undergraduate or postgraduate study, or for professional registration such as doctors and nurses, and General Training to migrate to an English-speaking country (it names Australia, Canada, New Zealand and the UK) or to train or study below degree level. IRCC, for Express Entry, is more particular than that: it accepts IELTS General Training only. It does not accept IELTS Academic, and it does not accept IELTS One Skill Retake.',
    'This page is the list: which version, what each section contains on the pages that describe it, how IRCC reads a General Training score, and three schedules (4, 8 and 12 weeks). Where two official pages do not describe the clock the same way, both sentences are here. I am not going to pick one and hide the other.'
  ],
  decision: {
    title: 'Which IELTS you need',
    intro: 'Walk down this list in order. Stop at the first step that names the office in front of you. A strong Academic result does not become a General Training result because you needed the other one.',
    steps: [
      {
        name: 'Write down who will read the result',
        text: 'Write the name of the university, the professional order, or the immigration programme. “IELTS” is not an answer. If you cannot name the reader, you are not ready to pay for a seat.'
      },
      {
        name: 'A university, or a professional order',
        text: 'IELTS.org says Academic is for undergraduate or postgraduate study, or for professional registration such as doctors and nurses. You can take it at a test centre or remotely online, and that page says the format is the same wherever it is taken. The test time on that page is 2 hours 45 minutes. Confirm the band the school or the order actually asks for. This page does not keep a list of their cut-offs.',
        links: [{ label: 'IELTS Academic (IELTS.org)', url: ACADEMIC }]
      },
      {
        name: 'Migration, or study below a degree',
        text: 'IELTS.org says General Training is for migrating to an English-speaking country, or for training or study below degree level. The General Training page I read describes the test at a test centre. It does not describe an online sitting. Listening and Speaking are the same as Academic. Reading and Writing are different.',
        links: [{ label: 'IELTS General Training (IELTS.org)', url: GENERAL }]
      },
      {
        name: 'Canada, Express Entry',
        text: 'IRCC’s Express Entry page, read on 3 December 2026, says you must take IELTS General Training. It says IELTS One Skill Retake is not accepted for Express Entry. Academic is not the option on that list. The English tests IRCC does name, besides IELTS General Training, are CELPIP-General and PTE Core. Your results must be less than 2 years old when you complete your Express Entry profile and when you apply for permanent residence. The CLB table is further down this page.',
        links: [
          { label: 'IRCC: Express Entry language tests', url: IRCC_EE },
          { label: 'CELPIP guide', href: '/exams/celpip' }
        ]
      },
      {
        name: 'If your case is not on this list',
        text: 'Ask the office before you pay. Test centres set the date and the fee. This guide does not list a price, because the pages it cites for the format do not publish one worldwide fee.'
      }
    ]
  },
  formatLead: 'The table under this line is the timing IELTS.org prints. Academic and General Training do not describe the listening clock in the same sentence, so read the note under the table before you treat the four rows as identical.',
  formatNote: 'IELTS.org says Listening and Speaking are the same in both versions, and Reading and Writing differ. On the Academic page, Listening is about 30 minutes, Reading is 60 minutes including transfer time, Writing is 60 minutes, and Speaking is 11 to 14 minutes. On the General Training page, Listening is about 30 minutes plus 10 minutes to transfer answers to an answer sheet, and Reading is again 60 minutes including transfer time. The British Council format page says the test is 2 hours 45 minutes: Listening 30, Reading 60, Writing 60, Speaking 11 to 14. It says Listening, Reading and Writing are on the same day with no breaks, and Speaking is on the same day or within 7 days before or after. For IELTS Online, that page says Speaking is usually before Listening, Reading and Writing, on the same day or on a different day. Its table gives both versions the same Listening line: four parts, two monologues and two conversations, 40 questions. Reading is three passages from academic texts and 40 questions for Academic, and 5 or 6 short texts from everyday sources and 40 questions for General Training. Writing is an academic-style report and a formal essay, or a letter and a formal essay. Speaking is three parts for both: introductions, a solo talk, and a discussion. IDP’s time article, read the same day, says you hear the recording once, that Listening is 30 minutes with four recordings and 40 questions, and that Reading is 60 minutes, 3 texts and 40 questions for both versions, with no extra time to transfer answers, while the text types differ. So the British Council table and the IDP article do not describe General Training reading as the same number of texts. I am leaving both sentences here. IDP also says Writing Task 2 is worth more marks than Task 1, and it recommends 20 minutes and at least 150 words for Task 1, and 40 minutes and at least 250 words for Task 2. That recommendation is IDP’s, for either version. Task 1 is a description of visual information on Academic, and a letter on General Training. Task 2 is an essay on both. The British Council page says Listening can include accents from the UK, the USA, Australia, Ireland or New Zealand, and that a Speaking examiner may be a non-native speaker with a high level of English.',
  scoring: {
    title: 'How the score is read',
    paragraphs: [
      'IELTS.org reports the test in bands. The pages linked here do not reprint the 0-to-9 scale in the format sections, so this guide does not invent a band descriptor. What they do say about CEFR is narrower. The IELTS and CEFR page says the comparison is of overall bands, not the four skill bands, and that there is no one-to-one match. It says a C1 threshold falls between 6.5 and 7, so an institution that wants a high degree of confidence someone is at C1 may ask for 7 rather than 6.5. It says bands 8.5 and higher are recognised as C2, and that band 8 is borderline. It uses band 5 as an example of a score that is not clearly one level or the next. It tells institutions to read the band descriptors rather than treat the map as exact.',
      'For Express Entry, IRCC converts each skill on its own. The table below is the score IRCC prints for each CLB level: the lowest score that earns the level, and a range only on CLB 10. IRCC does not say what to do with a score that sits between two listed values. The converter on this site places that score at the lower level, and it says so. Confirm the row on canada.ca before you type it into a profile. Only General Training scores belong in that table. Academic scores do not.',
      'On the IRCC page read on 3 December 2026, Canadian Experience Class asks for CLB 7 in all four abilities for TEER 0 or 1 jobs, and CLB 5 in all four for TEER 2 or 3. Federal Skilled Worker asks for CLB 7 in all four as a first official language, and CLB 5 as a second official language. Federal Skilled Trades asks for CLB 5 in speaking and listening, and CLB 4 in reading and writing. Use the row for your programme. Results must be less than 2 years old at the profile and at the permanent-residence application.'
    ],
    table: {
      caption: 'IELTS General Training to CLB. The score IRCC lists for each level. CLB 10 is the range IRCC prints. The other rows are the lowest score that earns the level.',
      ariaLabel: 'IRCC IELTS General Training CLB table',
      columns: ['CLB', ...SKILL_ORDER.map((id) => SKILL_LABELS[id].en)],
      rows: LEVELS.map((level) => [level === 10 ? '10 and above' : String(level), ...SKILL_ORDER.map((id) => cell(id, level))]),
      notes: [
        'Express Entry accepts IELTS General Training only. IELTS Academic and IELTS One Skill Retake are not accepted. A score below the CLB 4 row is below CLB 4.'
      ],
      sourceLabel: 'IRCC: Express Entry, language test results (IELTS General Training)',
      sourceUrl: IRCC_EE
    }
  },
  plans: {
    title: 'A 4-week, 8-week or 12-week plan',
    intro: 'These are practice schedules, the way a grocery list is a plan for the week and not a promise about dinner. They follow the timings on the official pages linked here, and the free official practice already listed on this guide. They are not a prediction of a band. A practice score is not a Test Report Form.',
    items: [
      {
        id: '4-week',
        totalTime: 'P4W',
        title: '4 weeks, if English is already part of your week',
        intro: 'One month. Each week is one section, to the clock, in the version you will actually sit. Do not practise Academic reading if the office asked for General Training.',
        weeks: [
          {
            name: 'Week 1. The list, before the shopping',
            text: 'Write the version, then read the matching IELTS.org page and the British Council format table. If the reader is IRCC, write “General Training” on the card, and the CLB your programme asks for. Then sit one listening to the clock: about 30 minutes, four recordings, 40 questions, played once. Do not pause to look words up.',
            links: [link('British Council: test format', BC_FORMAT), link('IRCC language tests', IRCC_EE)]
          },
          {
            name: 'Week 2. Reading, in the right version',
            text: 'Sit one reading in 60 minutes. Academic is three passages, on the British Council table. General Training is 5 or 6 short texts on that same table. IDP’s time article instead says 3 texts for both, with different text types, and no extra time to transfer. Use the version you booked, and give yourself the 60 minutes. Do not add a second hour for copying answers.',
            links: [link('IDP: how to use the time', IDP_TIME), link('IELTS Academic', ACADEMIC), link('IELTS General Training', GENERAL)]
          },
          {
            name: 'Week 3. Writing, both tasks',
            text: 'One writing paper in 60 minutes. IDP recommends about 20 minutes and at least 150 words for Task 1, and about 40 minutes and at least 250 words for Task 2, and says Task 2 is worth more marks. Task 1 is a report of visual information if you are on Academic, and a letter if you are on General Training. Task 2 is an essay on both. Count the words.',
            links: [link('IDP: how to use the time', IDP_TIME), link('British Council: test format', BC_FORMAT)]
          },
          {
            name: 'Week 4. Speaking, then one full list',
            text: 'Record a speaking run of 11 to 14 minutes: introductions, a solo talk, and a discussion. Then, on one day, sit Listening, Reading and Writing in that order with no break, which is how the British Council describes the test day. The next day, if Canada is the reason, read your four scores against the CLB table. Then stop.',
            links: [link('British Council: test format', BC_FORMAT), link('IRCC language tests', IRCC_EE)]
          }
        ]
      },
      {
        id: '8-week',
        totalTime: 'P8W',
        title: '8 weeks, if you need a steadier list',
        intro: 'Two months. The first half is one section at a time. The second half is the full written test, twice, with speaking in between.',
        weeks: [
          {
            name: 'Week 1. Name the version',
            text: 'Write the office and the version. Read the IELTS.org page for that version once. If you are still unsure, you are not ready to open a practice book. The wrong version is a wasted week.',
            links: [link('IELTS Academic', ACADEMIC), link('IELTS General Training', GENERAL)]
          },
          {
            name: 'Week 2. Listening, once through',
            text: 'Two listenings, each about 30 minutes, four parts, 40 questions. IDP says you hear each recording once. After the second, note the part you lost, not every unknown word.',
            links: [link('IDP: how to use the time', IDP_TIME)]
          },
          {
            name: 'Week 3. Reading, the right texts',
            text: 'Two readings, each in 60 minutes, in your version. Use the British Council split as the shape: academic passages, or short everyday texts. Keep the transfer inside the hour.',
            links: [link('British Council: test format', BC_FORMAT)]
          },
          {
            name: 'Week 4. Writing Task 1 only',
            text: 'Three Task 1 pieces, about 20 minutes each, at least 150 words, in the right genre. A letter is not a report. Do not start the essay until the letter or the report stays inside the time.',
            links: [link('IDP: how to use the time', IDP_TIME)]
          },
          {
            name: 'Week 5. Writing Task 2',
            text: 'Two essays, about 40 minutes each, at least 250 words. IDP says this task is worth more marks than Task 1. Leave a few minutes to read the spelling back.',
            links: [link('IDP: how to use the time', IDP_TIME)]
          },
          {
            name: 'Week 6. Speaking',
            text: 'Three recorded runs, 11 to 14 minutes, three parts. Listen once. Note one answer you recited and replace it with an answer you can give in your own words.',
            links: [link('British Council: test format', BC_FORMAT)]
          },
          {
            name: 'Week 7. Listening, Reading and Writing in one sitting',
            text: 'No break between them, as the British Council describes the test day. The next day, if you need CLB levels, write the four levels from the table on this page. They do not have to match.',
            links: [link('IRCC language tests', IRCC_EE)]
          },
          {
            name: 'Week 8. One more sitting, then the form',
            text: 'Repeat the written papers. Then re-read the rule for your programme, including the two-year limit if the reader is IRCC. Do not add a new book after that.',
            links: [link('IRCC language tests', IRCC_EE)]
          }
        ]
      },
      {
        id: '12-week',
        totalTime: 'P12W',
        title: '12 weeks, if English is not yet a weekly habit',
        intro: 'Three months. The first month is the shape of the test. The second month is the clock. The third month is two full written sittings and then rest. Still no promise of a band.',
        weeks: [
          {
            name: 'Weeks 1 and 2. Learn the shape',
            text: 'Read the format table until you can say the four sections without looking. Write the version on a card. Do one short listening and one short reading from the free official practice on this page, without caring about a band. You are learning the shape.',
            links: [link('British Council: test format', BC_FORMAT)]
          },
          {
            name: 'Weeks 3 and 4. Listening, then reading',
            text: 'Week 3 is one listening to the 30-minute clock, played once. Week 4 is one reading to the 60-minute clock, in your version. One line afterwards: what you ran out of, time or the question.',
            links: [link('IDP: how to use the time', IDP_TIME)]
          },
          {
            name: 'Weeks 5 and 6. Task 1, then Task 2',
            text: 'Week 5 is Task 1 only, about 20 minutes, at least 150 words, the right genre. Week 6 is Task 2 only, about 40 minutes, at least 250 words. Do not combine them yet.',
            links: [link('IDP: how to use the time', IDP_TIME)]
          },
          {
            name: 'Weeks 7 and 8. Both writing tasks, then speaking',
            text: 'Week 7 is the full 60-minute writing paper. Week 8 is speaking, recorded, 11 to 14 minutes, three parts. Listen back once.',
            links: [link('British Council: test format', BC_FORMAT)]
          },
          {
            name: 'Weeks 9 and 10. One section a week, to the clock',
            text: 'Repeat the section that hurt most in the earlier weeks, still at the official length. Do not add a fifth skill. IELTS has four.',
            links: [link('IELTS Academic', ACADEMIC), link('IELTS General Training', GENERAL)]
          },
          {
            name: 'Week 11. The first full written basket',
            text: 'Listening, Reading and Writing in one sitting, no break. The next day, if Canada is the reader, convert the four scores with the CLB table. Circle the skill furthest from the level you need. That skill is the only extra work next week.',
            links: [link('IRCC language tests', IRCC_EE)]
          },
          {
            name: 'Week 12. One skill, then stop',
            text: 'Two sessions on the skill you circled, then one calm reading of the booking rule for your version. Do not sit a new full test the day before the real one.',
            links: [link('IRCC language tests', IRCC_EE)]
          }
        ]
      }
    ],
    caution: 'These weeks are a practice list. They are not a band score, and a practice test is not a Test Report Form. The 20 and 40 minutes are IDP’s recommendation for how to split the 60-minute writing paper. The test itself gives you the hour.'
  },
  mistakes: {
    title: 'Mistakes that cost the sitting',
    items: [
      {
        title: 'Booking Academic for an Express Entry file',
        text: 'IRCC says General Training. Academic is a different test, and One Skill Retake is not accepted for Express Entry. A high Academic band does not fill the General Training box.'
      },
      {
        title: 'Practising the other reading, or the other Task 1',
        text: 'The British Council table gives Academic three academic passages and a report, and General Training 5 or 6 short everyday texts and a letter. Writing the wrong genre is not extra credit. It is the wrong paper.'
      },
      {
        title: 'Adding time to copy the answers',
        text: 'IELTS.org includes transfer in the 60 minutes of Reading. The General Training page adds 10 minutes only to Listening, on top of about 30. IDP’s time article says Reading gives no extra transfer time. Do not invent a third clock.'
      },
      {
        title: 'Pausing the listening',
        text: 'IDP’s time article says you hear the recording once. Pausing to look a word up is a different test from the one you will sit.'
      },
      {
        title: 'Treating an overall band as four CLB levels',
        text: 'IRCC converts each skill on its own. CLB 7 on its table is 6.0 in speaking, listening, reading and writing. CLB 8 is not 6.0 across the board: the listed scores are 6.5 speaking, 7.5 listening, 6.5 reading and 6.5 writing. An overall 7 is not a substitute for those four numbers.'
      },
      {
        title: 'Reading the CEFR map as a promise',
        text: 'IELTS says the CEFR comparison is approximate, about overall bands, and not one-to-one. Band 8.5 and above is the C2 it states. Band 8 is the borderline it states. A school that wants to be sure of C1 may ask for 7 rather than 6.5. Ask the school. Do not convert a band into a CEFR level and call it official equivalence.'
      }
    ]
  },
  links: {
    intro: 'Each link is a page opened on the date under it. Where two of them disagree, the guide says so in the section above, instead of smoothing the numbers.',
    items: [
      link('IELTS Academic (IELTS.org)', ACADEMIC),
      link('IELTS General Training (IELTS.org)', GENERAL),
      link('IELTS and the CEFR (IELTS.org)', CEFR),
      link('British Council: IELTS test format', BC_FORMAT),
      link('IDP: how to manage your time during the test', IDP_TIME),
      link('IRCC: Express Entry language test results, including the IELTS General Training table', IRCC_EE)
    ]
  },
  faq: [
    {
      q: 'Should I take IELTS Academic or General Training?',
      a: 'IELTS.org says Academic for undergraduate or postgraduate study, or for professional registration such as doctors and nurses, and General Training for migration to an English-speaking country or for training or study below degree level. IRCC’s Express Entry list accepts General Training only. It does not accept Academic, and it does not accept One Skill Retake.'
    },
    {
      q: 'How long is the IELTS test?',
      a: 'IELTS.org and the British Council both say 2 hours 45 minutes. Listening is about 30 minutes, Reading 60, Writing 60, and Speaking 11 to 14 minutes. The General Training page on IELTS.org adds 10 minutes to transfer Listening answers. The Academic page does not add that 10 minutes. The British Council says Listening, Reading and Writing are on the same day with no breaks, and Speaking is the same day or within 7 days before or after.'
    },
    {
      q: 'What IELTS General Training scores are CLB 7?',
      a: 'On IRCC’s Express Entry table, CLB 7 is a band of 6.0 in speaking, 6.0 in listening, 6.0 in reading and 6.0 in writing. Those are the lowest scores that earn CLB 7. The level your programme asks for can be higher or lower. Read the IRCC page for that programme. Academic scores do not belong in this table.'
    },
    {
      q: 'Are the writing times 20 minutes and 40 minutes?',
      a: 'The writing paper is 60 minutes. IDP recommends about 20 minutes and at least 150 words for Task 1, and about 40 minutes and at least 250 words for Task 2, and says Task 2 is worth more marks. That split is a recommendation, not a second official clock.'
    },
    {
      q: 'Does a band match a CEFR level exactly?',
      a: 'No. The IELTS and CEFR page says there is no one-to-one match, and that the figure is about overall bands. It says 8.5 and higher are recognised as C2, band 8 is borderline, and a C1 threshold falls between 6.5 and 7.'
    },
    {
      q: 'Is OpenExam Hub affiliated with IELTS, the British Council, IDP or Cambridge?',
      a: 'No. OpenExam Hub is an independent, free project. It is not affiliated with, endorsed by or sponsored by IELTS, the British Council, IDP or Cambridge University Press & Assessment. It only links to material they publish.'
    }
  ]
};
