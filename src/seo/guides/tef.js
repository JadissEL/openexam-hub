/**
 * English TEF guide. Every figure is copied from a page opened on REVIEWED.
 * Bump REVIEWED, and any link lastChecked you re-read, when the sources move.
 * Do not type a score, a fee or a pass rate that is not on those pages.
 *
 * The NCLC grid is not retyped here. It is TABLES.TEF_EXPRESS_ENTRY, which is
 * checked against the IRCC Express Entry language page.
 */
import { TABLES, SKILL_LABELS } from '../../tools/clbData.js';

export const REVIEWED = '2026-12-03';

const TEF_HOME = 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/';
const TEF_WHICH = 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/choix-motivation/';
const TEF_CANADA = 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/presentation/';
const TEF_RESULTS = 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/resultats/';
const TEF_ATTESTATION = 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/attestation/';
const TEF_PREP = 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/preparation/';
const TEF_IRN = 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-irn/presentation/';
const TEF_QUEBEC = 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-quebec/presentation/';
const TEF_ETUDES = 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-etudes/presentation/';
const TEF_CE = 'https://www.lefrancaisdesaffaires.fr/wp-content/uploads/2024/10/tef-exemples-epreuves-ce.pdf';
const TEF_CO = 'https://www.lefrancaisdesaffaires.fr/wp-content/uploads/2024/10/tef-exemples-epreuves-co.pdf';
const TEF_CO_AUDIO = 'https://www.lefrancaisdesaffaires.fr/wp-content/uploads/2024/10/tef-bandes-sons-co.zip';
const TEF_EE = 'https://www.lefrancaisdesaffaires.fr/wp-content/uploads/2024/10/tef-exemples-epreuve-ee.pdf';
const TEF_EO = 'https://www.lefrancaisdesaffaires.fr/wp-content/uploads/2024/10/tef-exemples-epreuve-eo.pdf';
const TEF_NCLC_PDF = 'https://www.lefrancaisdesaffaires.fr/wp-content/uploads/2024/10/correspondance-tef-nclc.pdf';
const TEF_GUIDE_CE = 'https://www.lefrancaisdesaffaires.fr/se-preparer-a-lepreuve-de-comprehension-ecrite-du-tef/';
const TEF_GUIDE_CO = 'https://www.lefrancaisdesaffaires.fr/se-preparer-a-lepreuve-de-comprehension-orale-du-tef/';
const TEF_GUIDE_EE_A = 'https://www.lefrancaisdesaffaires.fr/le-fait-divers-preparer-la-section-a-de-lexpression-ecrite-du-tef/';
const TEF_GUIDE_EE_B = 'https://www.lefrancaisdesaffaires.fr/largumentation-preparer-la-section-b-de-lexpression-ecrite-du-tef/';
const TEF_GUIDE_EO = 'https://www.lefrancaisdesaffaires.fr/se-preparer-a-lepreuve-dexpression-orale-du-tef/';
const IRCC_EE = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html';
const IRCC_CITIZENSHIP = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship/adult-minor/how/adult-forms-documents.html';
const IRCC_CITIZENSHIP_STEP2 = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship/become-canadian-citizen/eligibility/language-proof/step-2.html';
const INTERIOR = 'https://www.immigration.interieur.gouv.fr/devenir-francais/procedures-dacces-a-nationalite-francaise';
const QUEBEC = 'https://www.quebec.ca/immigration/permanente';

const tef = TABLES.TEF_EXPRESS_ENTRY;

function range(skill, level) {
  const row = tef.bands[skill].find((b) => b.level === level);
  return `${row.min}–${row.max}`;
}

const NCLC_LEVELS = [10, 9, 8, 7, 6, 5, 4];
const SKILL_ORDER = ['speaking', 'listening', 'reading', 'writing'];

const nclc7 = `speaking ${range('speaking', 7)}, listening ${range('listening', 7)}, reading ${range('reading', 7)} and writing ${range('writing', 7)}`;

function link(label, url) {
  return { label, url, lastChecked: REVIEWED };
}

const READING = link('Official reading sample (PDF)', TEF_CE);
const LISTENING = link('Official listening sample (PDF)', TEF_CO);
const AUDIO = link('Official listening audio (ZIP)', TEF_CO_AUDIO);
const WRITING = link('Official writing tasks (PDF)', TEF_EE);
const SPEAKING = link('Official speaking tasks (PDF)', TEF_EO);

export const TEF_GUIDE = {
  slug: 'tef-canada',
  h1: 'Which TEF to take, and how to study for it',
  byline: 'Written by Jadiss EL ANTAKI. The figures are copied from the official pages linked on this page. This is not a coaching pitch, and it does not promise a score.',
  lastReviewed: REVIEWED,
  intro: [
    'TEF is a French test. The letters are the easy part. “The TEF” is not one exam. It is a family of versions, and the office that will read your result is picky about which one you sat.',
    'Think of a weekly grocery list. You do not buy “food”. You buy what this week’s meals actually need. A bag of the wrong flour still costs you the trip. This page is that list: which version, what each paper contains, how Canada reads the score, and three schedules (4, 8 and 12 weeks) that use the free official practice.',
    'TEF has been issued since 1998 by the Chambre de commerce et d’industrie de Paris Île-de-France, through Le français des affaires. It is not the TCF. The TCF is a different test, run by France Éducation international. IRCC accepts both TEF Canada and TCF Canada for Express Entry. They are not substitutes for each other.'
  ],
  decision: {
    title: 'Which TEF you need',
    intro: 'Walk down this list in order. Stop at the first step that names the office in front of you. Le français des affaires says it is your job to register for the right version, and that the centre is not responsible if the papers are wrong.',
    steps: [
      {
        name: 'Write down who will read the result',
        text: 'Write the name of the programme, not the word TEF. Canadian immigration, Canadian citizenship, Quebec, a French prefecture, a university and a professional order do not ask for the same papers. If you cannot name the office, you are not ready to pay a centre.'
      },
      {
        name: 'Canada, for immigration',
        text: 'If the reader is Immigration, Refugees and Citizenship Canada for immigration, including Express Entry, book TEF Canada. The TEF Canada presentation says the four papers, reading, listening, writing and speaking, are compulsory and sat on the same day. The motivation page says those four are required for the principal applicant, and optional for their spouse. IRCC’s Express Entry list names TEF Canada and TCF Canada. The TEF Québec page says IRCC does not accept TEFAQ for an immigration application to Canada. TEF IRN is a different test, built for procedures in France.',
        links: [
          { label: 'TEF Canada presentation', url: TEF_CANADA },
          { label: 'IRCC: Express Entry language tests', url: IRCC_EE },
          { label: 'TEF Québec presentation', url: TEF_QUEBEC }
        ]
      },
      {
        name: 'Canada, for citizenship',
        text: 'Le français des affaires says Canadian citizenship uses listening and speaking, taken the same day, and that you can sit TEF Canada, TEF Québec (TEFAQ) or TEF IRN. IRCC’s citizenship forms page, read on 3 December 2026, applies the language proof to adults aged 18 to 54. For TEF Canada and TEFAQ it asks for level 3 or higher in listening and speaking if you were tested on or before 30 June 2012, and for B1 or higher in listening and speaking if you were tested on or after 1 July 2012. It says expired TEF results are accepted. For TEF IRN it asks for B1 or higher. The TEF Canada presentation says a minimum of NCLC 4 in speaking and listening for citizenship, and the TEF Québec page says a minimum of EQNCF 4 for those two papers. Those are three different sentences, from three pages. Use the IRCC forms page for the file you are about to send.',
        links: [
          { label: 'IRCC: citizenship forms and language proof', url: IRCC_CITIZENSHIP },
          { label: 'IRCC: citizenship language proof, step 2', url: IRCC_CITIZENSHIP_STEP2 },
          { label: 'Which TEF for which purpose', url: TEF_WHICH }
        ]
      },
      {
        name: 'Quebec',
        text: 'For immigration to Quebec, Le français des affaires says you can take TEFAQ, TEF Canada or TEF. TEFAQ papers can be sat separately, and you may need one, two, three or four of them depending on the programme. The TEF Québec page says a TEF Canada attestation less than two years old is accepted by Quebec’s ministry for a Quebec immigration application, and it says TEFAQ is not accepted by IRCC for immigration to Canada. The level and the papers are on Quebec’s own site, not on this one.',
        links: [
          { label: 'TEF Québec presentation', url: TEF_QUEBEC },
          { label: 'Quebec: permanent immigration', url: QUEBEC }
        ]
      },
      {
        name: 'France: a prefecture, a resident card, or nationality',
        text: 'For a French prefecture, Le français des affaires points you to TEF IRN. It is for someone over 16, and the four papers are sat the same day. Read on 3 December 2026, the TEF IRN page says A2 for a carte de séjour pluriannuelle, B1 for a 10-year resident card (the same page also calls this a carte de résident de longue durée), B1 for a private-security professional card, and B2 for French naturalisation. The “which motivation” page, read the same day, still says A1 for the OFII civic path, A2 for a long-term resident card, and B1 for French nationality, and it says the Interior ministry also accepts the general TEF, TEF Canada, TEFAQ and the Diplôme de français professionnel for those procedures. The Interior ministry’s procedure page says, in its main text, that from 1 January 2026 naturalisation needs B2 in writing and in speaking. A video transcript further down that same page still says B1. I will not pick a level for you while those pages disagree. Open them the week you apply, and ask the prefecture which attestation it wants.',
        links: [
          { label: 'TEF IRN presentation', url: TEF_IRN },
          { label: 'Which TEF for which purpose', url: TEF_WHICH },
          { label: 'French Interior ministry: nationality procedures', url: INTERIOR }
        ]
      },
      {
        name: 'Studies, or a job that names a level',
        text: 'For a first university application in France (the DAP procedure), the TEF Études page says four compulsory papers the same day: reading, listening, vocabulary and structure, and writing. Speaking is optional. That page says a score of 400/699 or more on the written papers is what it asks for that application. A bachelor’s or master’s programme sets its own rule. The TEF IRN page says TEF IRN is not the right test for higher-education applications. For the Canadian nursing, pharmacy, Ontario naturopathy, and New Brunswick speech-language orders named on the motivation page, that page says you sit TEF Canada, all four papers, and the order sets the level. Anything else: ask the school or the employer before you book.',
        links: [
          { label: 'TEF Études presentation', url: TEF_ETUDES },
          { label: 'Which TEF for which purpose', url: TEF_WHICH }
        ]
      },
      {
        name: 'If your case is not on this list',
        text: 'Use the motivation page on Le français des affaires before you pay. Centres set the date and the fee. This guide does not list a price, because the pages it cites do not publish one worldwide fee.'
      }
    ]
  },
  formatLead: 'The four papers below are the immigration version of TEF Canada, copied from the TEF Canada presentation. Canadian citizenship uses two of them: listening and speaking, with the same timings. Every paper you need has to be sat on the same day, or the Canadian authorities will not treat the attestation as valid. That is the presentation page’s own warning.',
  formatNote: 'Reading and listening are multiple choice, one correct answer. A right answer is 1 point. A wrong answer or a blank is 0. On the results page, that raw total is not your score: it is converted to a calibrated score that takes the difficulty of the questions into account. Writing is two sections, A then B. Speaking is two sections. The results page says it is marked twice: once by the examiner in the centre, then again from the recording.',
  scoring: {
    title: 'How the score is read',
    paragraphs: [
      'Your TEF Canada attestation shows three things for each paper: a score from 0 to 699, a CEFR level from A1 to C2, and an NCLC level from 1 to 12. A result below A1 is marked <A1. The second page of the attestation describes what that level can do. There is also a column for the older score scale. Some procedures still use it.',
      'For Express Entry, both IRCC and Le français des affaires say to type the numbers from the column “Équivalence ancien score”, not the column “Score / 699”. IRCC says the /699 numbers are not compatible with its system at this time, and that the wrong numbers can lead to a refusal. The form or certificate number is the part of the attestation number before the dash. The PIN is the part after the dash.',
      'IRCC uses Canadian Language Benchmarks (CLB) for English and Niveaux de compétence linguistique canadiens (NCLC) for French. The table below is IRCC’s TEF Canada grid for Express Entry, levels 4 to 10, in the order IRCC prints them. It is the “Équivalence ancien score” grid. The attestation can show NCLC 1 to 12. IRCC’s Express Entry table does not print a row for every one of those levels. If your level is not on this grid, read the IRCC page rather than guessing a band.',
      'Le français des affaires gives two examples of its own: NCLC 7 on every paper for Express Entry, and NCLC 5 for Mobilité francophone. IRCC’s page is more precise, and the two are not the same claim. On the IRCC page read on 3 December 2026, Canadian Experience Class asks for NCLC 7 in all four abilities for TEER 0 or 1 jobs, and NCLC 5 in all four for TEER 2 or 3. Federal Skilled Worker asks for NCLC 7 in all four as a first official language, and NCLC 5 as a second official language. Federal Skilled Trades asks for NCLC 5 in speaking and listening, and NCLC 4 in reading and writing. Use the row for your programme.',
      'Two clocks run, and they are not the same clock. Le français des affaires says the attestation is valid for 2 years from the date it is issued, that results arrive in 1 to 10 business days, that there is no paper certificate (you download it from a digital safe), and that they keep the attestation for 10 years. You may sit TEF Canada again as often as you like, with 20 days between two sittings. You cannot ask for the papers to be marked again. A serious technical problem can be raised within 30 days of the attestation date. If the centre confirms it, you resit the papers, and the old attestation is cancelled even if the new scores are lower. IRCC, for Express Entry, says the results must be less than 2 years old when you complete your profile and when you apply for permanent residence. For citizenship, IRCC’s forms page says expired TEF results are accepted. Read the rule for the application you are filing.'
    ],
    table: {
      caption: 'TEF Canada to NCLC. IRCC’s Express Entry table, “Équivalence ancien score”.',
      ariaLabel: 'IRCC TEF Canada NCLC table, Équivalence ancien score',
      columns: ['NCLC', ...SKILL_ORDER.map((id) => SKILL_LABELS[id].en)],
      rows: NCLC_LEVELS.map((level) => [String(level), ...SKILL_ORDER.map((id) => range(id, level))]),
      sourceLabel: 'IRCC: Express Entry, language test results (TEF Canada)',
      sourceUrl: IRCC_EE
    },
    extraTable: {
      title: 'TEF IRN point rules, if France is the reason you are here',
      intro: 'These rows are the TEF IRN page, not the Canadian table above. Do not mix them. The TEF IRN page also prints a second grid for a single paper: under A1 is 0 to 99, A1 is 100 to 199, A2 is 200 to 299, B1 is 300 to 399, and B2 is 400 or more.',
      caption: 'TEF IRN levels, as the TEF IRN presentation states them.',
      ariaLabel: 'TEF IRN score rules from Le français des affaires',
      columns: ['Level', 'Rule on the TEF IRN page', 'What that page says it is for'],
      rows: [
        ['A1', '100 or more on every paper', 'The page states the score. In this list it does not tie A1 to a card.'],
        ['A2', '200 or more on three papers, and 167 or more on the weakest', 'Carte de séjour pluriannuelle'],
        ['B1', '300 or more on three papers, and 267 or more on the weakest', 'Carte de résident de 10 ans (also called carte de résident de longue durée on that page), and a private-security card'],
        ['B2', '400 or more on three papers, and 367 or more on the weakest', 'French naturalisation']
      ],
      notes: [
        'The motivation page and the Interior ministry page do not all print these same levels. The steps at the top of this guide say where they differ. Confirm with the prefecture before you book.'
      ],
      sourceLabel: 'Le français des affaires: TEF IRN presentation',
      sourceUrl: TEF_IRN
    }
  },
  plans: {
    title: 'A 4-week, 8-week or 12-week plan',
    intro: 'These are practice schedules, the way a grocery list is a plan for the week and not a promise about dinner. They use the free sample papers and guides Le français des affaires publishes. They are not a prediction of an NCLC level. A score on a sample is not an attestation. If you want the same idea written as single days, the 30-day plan is linked under the schedules.',
    items: [
      {
        id: '4-week',
        totalTime: 'P4W',
        title: '4 weeks, if French is already part of your week',
        intro: 'One month. Each week is a short list: one official task, done to the clock, then a note about what the task cost you. Do not add a second exam’s books on top.',
        weeks: [
          {
            name: 'Week 1. The list, before the shopping',
            text: 'Read the TEF Canada presentation and the results page. Write down the papers your application needs, and the NCLC your programme asks for, from the IRCC page. Then sit the official reading sample in one hour, 40 questions, without pausing to look things up.',
            links: [READING, { label: 'TEF Canada presentation', url: TEF_CANADA }, { label: 'IRCC language tests', url: IRCC_EE }]
          },
          {
            name: 'Week 2. Listening, once through',
            text: 'Sit the official listening sample in 40 minutes, with the official audio, 40 questions. Then read the official listening guide and mark the question types you missed. Do not turn this into a vocabulary notebook that replaces the paper.',
            links: [LISTENING, AUDIO, link('Listening preparation guide', TEF_GUIDE_CO)]
          },
          {
            name: 'Week 3. Writing, then speaking, to the clock',
            text: 'Writing section A: 25 minutes, at least 80 words, continuing a news item. Section B: 35 minutes, at least 200 words, a point of view and the reason for it. Then speaking, out loud and recorded: section A, 5 minutes, getting information; section B, 10 minutes, arguing to convince. Use the official tasks, not a topic you invented.',
            links: [WRITING, SPEAKING, link('Writing section A guide', TEF_GUIDE_EE_A), link('Writing section B guide', TEF_GUIDE_EE_B), link('Speaking preparation guide', TEF_GUIDE_EO)]
          },
          {
            name: 'Week 4. One full basket, then stop',
            text: 'On one day, sit all four official samples in order, with the real timings. The next day, re-read how the attestation is filed: the “Équivalence ancien score” column, the 20 days before another sitting, and the fact that there is no remark. Then rest. Adding a new paper the night before does not change the format.',
            links: [link('TEF Canada attestation page', TEF_ATTESTATION)]
          }
        ]
      },
      {
        id: '8-week',
        totalTime: 'P8W',
        title: '8 weeks, two passes through the same list',
        intro: 'The first pass teaches you the shape of each paper. The second pass is the same official material, under time, aimed at the paper that went worst.',
        weeks: [
          {
            name: 'Weeks 1 and 2. Reading',
            text: 'Week 1: read the official reading guide, then sit the reading sample once without a timer so you can see the question types. Week 2: sit it again in 60 minutes. Keep the two scores next to each other. The second one is the one that resembles the exam.',
            links: [READING, link('Reading preparation guide', TEF_GUIDE_CE)]
          },
          {
            name: 'Weeks 3 and 4. Listening',
            text: 'Week 3: the official listening guide, then the sample with the audio. Week 4: the same sample in the official 40 minutes. Do not stop the audio to look words up. You are practising the time, not building a word list.',
            links: [LISTENING, AUDIO, link('Listening preparation guide', TEF_GUIDE_CO)]
          },
          {
            name: 'Weeks 5 and 6. Writing, then speaking',
            text: 'Week 5: section A for 25 minutes (at least 80 words) and section B for 35 minutes (at least 200 words), from the official writing tasks. Week 6: the two speaking sections, 5 minutes then 10, recorded, from the official speaking tasks. Listen back once. Note one thing you would say more clearly, and stop.',
            links: [WRITING, SPEAKING, link('Writing section A guide', TEF_GUIDE_EE_A), link('Speaking preparation guide', TEF_GUIDE_EO)]
          },
          {
            name: 'Week 7. The whole shop, in one trip',
            text: 'All four official samples on the same day, in order, with the timings on the presentation page. This is the closest the free material gets to the “same day” rule.',
            links: [READING, LISTENING, AUDIO, WRITING, SPEAKING]
          },
          {
            name: 'Week 8. Put the list back in the drawer',
            text: 'Re-read the presentation, the IRCC table, and your own answers. Do not start a new set. Check the 20-day gap if you are thinking of booking a second session, and check that your results will still be inside IRCC’s two-year window on the day you plan to apply.',
            links: [link('IRCC language tests', IRCC_EE), link('TEF Canada attestation page', TEF_ATTESTATION)]
          }
        ]
      },
      {
        id: '12-week',
        totalTime: 'P12W',
        title: '12 weeks, one aisle at a time',
        intro: 'Twelve weeks is for someone who wants each paper to have its own fortnight, then a second look at the weak one. It is still the same official samples. More weeks do not create more official papers.',
        weeks: [
          {
            name: 'Weeks 1 and 2. The format, then reading',
            text: 'Week 1 is only the presentation, the results page and the IRCC language page. Write the papers and the level your programme asks for. Week 2 is the official reading sample, first untimed, then again in 60 minutes if the first look was calm.',
            links: [READING, { label: 'TEF Canada presentation', url: TEF_CANADA }, { label: 'IRCC language tests', url: IRCC_EE }]
          },
          {
            name: 'Weeks 3 and 4. Listening',
            text: 'The official listening guide, then the sample with the official audio. Give the second week the 40-minute version, and do not pause the audio to look words up. You are practising the time.',
            links: [LISTENING, AUDIO, link('Listening preparation guide', TEF_GUIDE_CO)]
          },
          {
            name: 'Weeks 5 and 6. Writing',
            text: 'Week 5 is section A only: 25 minutes, at least 80 words, using the official fait-divers task and its guide. Week 6 is section B: 35 minutes, at least 200 words, a point of view. Do not merge them into one essay.',
            links: [WRITING, link('Writing section A guide', TEF_GUIDE_EE_A), link('Writing section B guide', TEF_GUIDE_EE_B)]
          },
          {
            name: 'Weeks 7 and 8. Speaking',
            text: 'Week 7: section A, 5 minutes, getting information, recorded. Week 8: section B, 10 minutes, arguing to convince, recorded. The official speaking guide is the brief. A conversation with a friend is extra, not a replacement.',
            links: [SPEAKING, link('Speaking preparation guide', TEF_GUIDE_EO)]
          },
          {
            name: 'Weeks 9 and 10. The paper that went worst',
            text: 'Pick the one paper whose timed sample went worst. Spend both weeks on that official guide and that sample only. Leave the other three alone.',
            links: [link('TEF Canada preparation hub', TEF_PREP)]
          },
          {
            name: 'Week 11. All four, same day',
            text: 'Sit the four official samples on one day, with the timings from the presentation page: reading 60 minutes, listening 40 minutes, writing 60 minutes, speaking 15 minutes.',
            links: [READING, LISTENING, WRITING, SPEAKING]
          },
          {
            name: 'Week 12. The receipt, not another list',
            text: 'No new paper. Re-read the attestation rules: 1 to 10 business days for results, 20 days before another sitting, no remark, and which column Express Entry wants. If you already have a date, check IRCC’s two-year rule against that date.',
            links: [link('TEF Canada attestation page', TEF_ATTESTATION), link('IRCC language tests', IRCC_EE)]
          }
        ]
      }
    ],
    caution: 'A sample on these pages is practice. The result IRCC or a prefecture reads is the attestation Le français des affaires issues after the test. OpenExam Hub cannot raise that score by rearranging the weeks.'
  },
  mistakes: {
    title: 'Mistakes that cost people a session',
    items: [
      {
        title: 'Booking the version that looks familiar',
        text: 'TEF Canada, TEFAQ, TEF IRN and TEF Études are different registrations. The motivation page says the centre will not fix a wrong choice for you. Name the office first, then the version.'
      },
      {
        title: 'Typing the score out of 699 into Express Entry',
        text: 'IRCC says to enter “Équivalence ancien score”. It says the “Score / 699” column is not compatible with Express Entry, and that the wrong numbers can lead to a refusal. The /699 figure is still printed on the attestation. It is the other column that the profile asks for.'
      },
      {
        title: 'Sitting two papers for an immigration file',
        text: 'Citizenship can be listening and speaking only. An immigration application, on the TEF Canada presentation, is four papers on the same day. A strong speaking score does not fill in a missing writing paper.'
      },
      {
        title: 'Treating one NCLC as the score for the whole test',
        text: 'Each paper has its own level. IRCC’s programme rules are “in all four abilities”, or they name speaking and listening separately from reading and writing. One high paper does not average a low one up. There is no official overall mark to round.'
      },
      {
        title: 'Using the raw count of correct answers',
        text: 'On the multiple-choice papers a right answer is 1 and a wrong or blank answer is 0. The results page says that total is not the final score. It is converted to a calibrated score. Do not compare a practice tally of “28 out of 40” with the NCLC table on this page. The table is in the older score scale, after calibration.'
      },
      {
        title: 'Asking for a remark, or booking the next morning',
        text: 'The results page says you cannot ask for the papers to be marked again. The attestation page says you may resit as often as you want, with 20 days between sittings. A confirmed technical problem is a resit, and it cancels the old attestation.'
      },
      {
        title: 'Trusting one page’s example as every programme’s rule',
        text: 'Le français des affaires says, as an example, that Express Entry wants NCLC 7 on every paper. IRCC’s own page sets NCLC 7, NCLC 5 or NCLC 4 depending on the programme and the ability. Copy the row for your programme from canada.ca. The same habit applies in France: the TEF IRN page, the motivation page and the Interior ministry page did not all say the same level on 3 December 2026.'
      },
      {
        title: 'Sending TEFAQ where IRCC asked for TEF Canada',
        text: 'The TEF Québec page says TEFAQ is not accepted by IRCC for immigration to Canada. It also says a recent TEF Canada attestation can be used for a Quebec immigration file. Those two directions are not reversible.'
      }
    ]
  },
  links: {
    title: 'Official pages, and the day they were read',
    intro: 'Materials move. The date on each line is the day that page was read, or, for a PDF or a ZIP, the day the file still answered. When you re-check one, change that line’s date in the guide file and the “Last reviewed” date at the top. The table of NCLC bands on this page comes from the IRCC link, not from the CCI correspondence PDF.',
    items: [
      link('Le français des affaires: TEF for candidates', TEF_HOME),
      link('Le français des affaires: which version for which purpose', TEF_WHICH),
      link('TEF Canada: presentation (format)', TEF_CANADA),
      link('TEF Canada: understanding your results', TEF_RESULTS),
      link('TEF Canada: the attestation, delays and a new sitting', TEF_ATTESTATION),
      link('TEF Canada: preparation hub', TEF_PREP),
      READING,
      LISTENING,
      AUDIO,
      WRITING,
      SPEAKING,
      link('Prepare for TEF reading', TEF_GUIDE_CE),
      link('Prepare for TEF listening', TEF_GUIDE_CO),
      link('Prepare for TEF writing, section A', TEF_GUIDE_EE_A),
      link('Prepare for TEF writing, section B', TEF_GUIDE_EE_B),
      link('Prepare for TEF speaking', TEF_GUIDE_EO),
      link('CCI: TEF–NCLC correspondence (PDF). Not the source of the table on this page.', TEF_NCLC_PDF),
      link('TEF IRN: presentation', TEF_IRN),
      link('TEF Québec (TEFAQ): presentation', TEF_QUEBEC),
      link('TEF Études: presentation', TEF_ETUDES),
      link('IRCC: Express Entry language test results', IRCC_EE),
      link('IRCC: citizenship application, language proof', IRCC_CITIZENSHIP),
      link('IRCC: citizenship language proof, step 2', IRCC_CITIZENSHIP_STEP2),
      link('French Interior ministry: nationality procedures', INTERIOR),
      link('Quebec: permanent immigration', QUEBEC)
    ]
  },
  faq: [
    {
      q: 'Which TEF do I book for Express Entry?',
      a: 'TEF Canada, from the Chambre de commerce et d’industrie de Paris Île-de-France. IRCC’s Express Entry list names TEF Canada and TCF Canada. It does not name TEFAQ or TEF IRN. For an immigration file, Le français des affaires says all four TEF Canada papers are sat on the same day.'
    },
    {
      q: 'Do I type the score out of 699 into my Express Entry profile?',
      a: 'No. IRCC says to enter the “Équivalence ancien score” column. It says the “Score / 699” column is not compatible with Express Entry at this time, and that entering the wrong numbers can lead to a refusal. The form number is the part of the attestation number before the dash. The PIN is the part after the dash.'
    },
    {
      q: 'What TEF Canada scores are NCLC 7 for Express Entry?',
      a: `On IRCC’s Express Entry table for the “Équivalence ancien score”, NCLC 7 is ${nclc7}. That table was read on the IRCC language-test page on 3 December 2026. IRCC can change it. NCLC 7 in all four abilities is the Federal Skilled Worker minimum when French is your first official language. Other programmes ask for other levels.`
    },
    {
      q: 'How long is a TEF Canada result valid?',
      a: 'Le français des affaires says the attestation is valid for 2 years from the date it is issued. For Express Entry, IRCC says the results must be less than 2 years old when you complete your profile and when you apply for permanent residence. For citizenship, IRCC’s forms page says expired TEF results are accepted. Use the rule for the application you are filing.'
    },
    {
      q: 'Can I ask for my TEF papers to be marked again?',
      a: 'No. The TEF Canada results page says a new correction is not possible. Multiple-choice papers are marked by computer. Writing and speaking are marked twice already. A serious technical problem can be raised within 30 days of the attestation date. If it is confirmed, you resit, and the old attestation is cancelled even if the new result is lower. A new sitting, when you simply want another try, waits 20 days.'
    },
    {
      q: 'Is TEF the same test as TCF?',
      a: 'No. TEF is run by CCI Paris Île-de-France (Le français des affaires). TCF is run by France Éducation international. IRCC accepts TEF Canada and TCF Canada as two different French tests for Express Entry. A TCF result is not a TEF result.'
    },
    {
      q: 'Will a 4-week plan produce NCLC 7?',
      a: 'No. The schedules on this page are a way to use the free official samples. They do not predict a level. Only the attestation issued after the test is a result. OpenExam Hub is not affiliated with CCI Paris Île-de-France, Le français des affaires, France Éducation international or IRCC.'
    },
    {
      q: 'What level does French nationality ask for?',
      a: 'On 3 December 2026 the pages did not agree. The TEF IRN presentation says B2 for French naturalisation. The “which motivation” page says B1. The Interior ministry’s procedure page says B2 from 1 January 2026 in its main text, and a video transcript on that page still says B1. Read those pages and ask the prefecture. This guide will not choose one number while they differ.'
    }
  ]
};
