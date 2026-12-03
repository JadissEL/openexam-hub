/**
 * Makes each study plan's outline specific to that exam. Tasks stay in planPages.js;
 * this file replaces the shared "baseline, skills, timed papers, rest" headings and
 * adds the mistakes and booking notes that only apply to one exam.
 */

const L = (label, url) => ({ label, url });

const OVERRIDES = {
  'tcf-canada/official-practice-study-path': {
    approach:
      'This month is organised by paper, not by a generic skills week. TCF Canada has no structures paper. Each paper is scored alone, and IRCC reads each one against its own NCLC band.',
    phases: [
      ['Days 1–7: Compréhension orale, 35 minutes', '39 questions. NCLC 7 on IRCC’s table (checked 20 November 2026) is 458–502. TV5Monde audio is practice, not a result.'],
      ['Days 8–18: Compréhension écrite, 60 minutes', '39 questions. NCLC 7 is 453–498. Do not average this paper with listening.'],
      ['Days 19–26: Expression écrite, 60 minutes, 3 tasks', 'Three tasks, scored on their own. NCLC 7 is 10–11. There is no overall average to hide a weak task.'],
      ['Days 27–30: Expression orale, then one full sitting', '12 minutes, 3 tasks. NCLC 7 is 10–11. Then sit all four papers in order under the published timings.']
    ],
    mistakes: [
      { title: 'Practising TCF tout public papers', detail: 'Tout public has a 15-minute structures paper and optional writing and speaking. None of that is the TCF Canada format.' },
      { title: 'Averaging the four scores', detail: 'France Éducation international does not publish an overall mark, and IRCC does not use one.' },
      { title: 'Letting the result expire', detail: 'For Express Entry, IRCC requires results less than two years old both when you create the profile and when you apply.' }
    ],
    booking: {
      lead: 'The centre sets the date and the fee. Confirm both on the centre’s page. The links below are the format and the IRCC table, not a price list.',
      links: [
        L('France Éducation international: TCF Canada', 'https://www.france-education-international.fr/test/tcf-canada'),
        L('IRCC: Express Entry language tests', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html')
      ]
    }
  },
  'tef-canada/30-day-study-plan': {
    approach:
      'The month starts with the score column IRCC actually reads, then splits writing into section A and section B and speaking into section A and section B. Immigration and citizenship do not use the same papers.',
    phases: [
      ['Days 1–7: Équivalence ancien score, not Score/699', 'IRCC’s NCLC bands use the old-score column. NCLC 7 (checked 20 November 2026) is speaking 310–348, listening 249–279, reading 207–232, writing 310–348.'],
      ['Days 8–17: Writing A, then writing B', 'Section A is a fait divers: 25 minutes, at least 80 words. Section B is an argument: 35 minutes, at least 200 words. They are not one essay.'],
      ['Days 18–26: Speaking A, then speaking B', 'Section A is 5 minutes to obtain information. Section B is 10 minutes to convince. Listening is 40 items, played once.'],
      ['Days 27–30: Immigration or citizenship, then rest', 'Immigration: all four tests, same day. Citizenship: listening and speaking only. A retake waits 20 days. There is no remark.']
    ],
    mistakes: [
      { title: 'Typing Score/699 into an Express Entry profile', detail: 'IRCC says that column is not compatible with its system. Enter Équivalence ancien score.' },
      { title: 'Writing one 250-word essay', detail: 'TEF Canada writing is two sections with two minimum lengths and two timers, not an IELTS task 2.' },
      { title: 'Booking a retake inside 20 days, or asking for a remark', detail: 'Le français des affaires says you may retake after 20 days, and that papers are not remarked.' }
    ],
    booking: {
      lead: 'Results are issued in 1 to 10 business days, and the certificate is valid for two years from the date of issue. The centre sets the sitting and the fee.',
      links: [
        L('Le français des affaires: TEF Canada presentation', 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/presentation/'),
        L('Le français des affaires: results', 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-canada/results/'),
        L('IRCC: Express Entry language tests', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html')
      ]
    }
  },
  'ielts/8-week-study-plan': {
    approach:
      'Week 1 is the module decision (Academic or General Training), not a generic diagnostic. Later weeks keep Listening-once and the double weight of writing task 2 in view. Express Entry is General Training only.',
    phases: [
      ['Week 1: Academic or General Training', 'Listening and Speaking are shared. Reading and Writing are not. Open only the samples for the module you will sit. Express Entry accepts General Training, not Academic.'],
      ['Weeks 2–4: Listening once, then writing task 2', 'Listening is about 30 minutes and is heard once. Writing task 2 is at least 250 words and about 40 minutes; it counts more than task 1 (at least 150 words, about 20 minutes).'],
      ['Weeks 5–7: Full sections on the module you booked', 'General Training reading and writing if the goal is Express Entry. Academic papers do not count for that list. One Skill Retake and IELTS Online are not on IRCC’s Express Entry list.'],
      ['Week 8: Centre fee, then rest', 'There is no worldwide fee. Snapshots checked 20 November 2026: IDP Mumbai INR 19,000 (computer Academic or General Training) and IDP Toronto CAD 379 (computer) or CAD 389 (writing on paper). Confirm the centre.']
    ],
    mistakes: [
      { title: 'Mixing Academic reading into a General Training week', detail: 'The texts and writing task 1 are different. Practise the paper you will sit.' },
      { title: 'Giving writing task 1 half the hour', detail: 'IELTS’s own timing is about 20 minutes for task 1 and about 40 minutes for task 2, and task 2 counts more.' },
      { title: 'Quoting one centre’s price as the IELTS fee', detail: 'The Mumbai and Toronto figures above are those centres’ prices on 20 November 2026. IDP India said its INR 19,000 fee would be revised on 1 January 2027. Other countries are not that notice.' }
    ],
    booking: {
      lead: 'Use the centre finder. Book the module the reader of your result accepts. CLB 7 on IRCC’s General Training table (checked 20 November 2026) is 6.0 in each skill.',
      links: [
        L('IELTS: find a test centre', 'https://ielts.org/test-centres'),
        L('IDP Mumbai fee snapshot', 'https://ielts.org/test-centres/idp-education-india-mumbai'),
        L('IDP Toronto fee snapshot', 'https://ielts.org/test-centres/idp-ielts-canada-toronto'),
        L('IRCC: Express Entry language tests', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html')
      ]
    }
  },
  'tcf/b2-30-day-study-plan': {
    approach:
      'The month follows the compulsory 1 hour 25 minute block first, and spends a week on the structures paper that TCF Canada does not have. Optional writing and speaking are a decision, not the default.',
    phases: [
      ['Days 1–10: The compulsory 1 h 25 block', 'Listening 25 minutes (29 questions), structures 15 minutes (18 questions), reading 45 minutes (29 questions). This is the tout public compulsory sitting.'],
      ['Days 11–20: Maîtrise des structures de la langue', '18 questions in 15 minutes. TCF Canada has no equivalent paper. Do not skip it because a Canada plan never mentions it.'],
      ['Days 21–30: Optional papers, only if you need them', 'Writing (60 minutes, 3 tasks) and speaking (12 minutes, 3 tasks) are optional. Sit them in practice only if the organisation reading the result asks for them. The result is a CEFR level, not an NCLC.']
    ],
    mistakes: [
      { title: 'Following the TCF Canada plan', detail: 'That plan has four compulsory papers and no structures paper. Tout public is the reverse on both points.' },
      { title: 'Quoting an NCLC level', detail: 'IRCC’s NCLC table is for TCF Canada. Tout public is reported on the CEFR scale, from below A1 to C2.' },
      { title: 'Assuming you must book writing and speaking', detail: 'They are optional. Confirm whether the reader of the certificate requires them before you add them.' }
    ],
    booking: {
      lead: 'The approved centre publishes the session and the fee. France Éducation international’s page describes the papers; it is not a price list.',
      links: [
        L('France Éducation international: TCF tout public', 'https://www.france-education-international.fr/test/tcf-tout-public')
      ]
    }
  },
  'goethe/b1-30-day-study-plan': {
    approach:
      'Each block is one B1 module. Skip a module you are not registered for. The Goethe-Institut allows the four modules individually or together.',
    phases: [
      ['Days 1–7: Modul Lesen, 65 minutes', 'Use the official B1 Übungssatz. Do not borrow a telc mock for this module.'],
      ['Days 8–18: Modul Hören, about 40 minutes', 'The listening module is separate from reading. Time it on its own.'],
      ['Days 19–26: Modul Schreiben, 60 minutes', 'One hour, from the official practice set. Keep the text you would actually hand in.'],
      ['Days 27–30: Modul Sprechen, then only the modules you booked', 'About 15 minutes in a pair, or about 10 minutes alone, plus 15 minutes of preparation. Rest before the modules on your registration, not before modules you are not sitting.']
    ],
    mistakes: [
      { title: 'Training all four modules for a partial registration', detail: 'If the institute registered you for one module, the other three are a different booking.' },
      { title: 'Treating 30 days as the path from A2 to B1', detail: 'The Goethe-Institut estimates 350 to 650 units of 45 minutes to reach B1. This plan is for people already working at B1.' },
      { title: 'Using another school’s fee', detail: 'The institute where you sit the exam sets the date and the price. This plan does not state one.' }
    ],
    booking: {
      lead: 'Book the modules you need with the Goethe-Institut or the centre that runs them. The B1 information page and the exam regulations describe the modules.',
      links: [
        L('Goethe-Institut: Goethe-Zertifikat B1', 'https://www.goethe.de/ins/mm/de/spr/prf/gzb1/inf.html'),
        L('Goethe-Institut: B1 exam regulations (PDF)', 'https://www.goethe.de/pro/relaunch/prf/de/Durchfuehrungsbestimmungen_B1.pdf'),
        L('Goethe-Institut: B1 practice', 'https://www.goethe.de/de/spr/prf/ueb/pb1.html')
      ]
    }
  }
};

const DELF_PLAN = {
  guide: 'delf',
  slug: 'official-samples',
  label: 'DELF and DALF official samples',
  breadcrumb: 'Official samples',
  level: 'One diploma level',
  duration: 'Sample papers',
  tags: ['DELF', 'DALF'],
  title: 'DELF and DALF: a study path through the official sample papers',
  description:
    'A free DELF and DALF practice path using the official sample subjects, with one centre’s 2027 sessions and fees as a worked example. No invented paper timings.',
  h1: 'DELF and DALF: practise from the official sample papers',
  subhead:
    'Each diploma is one CEFR level. This schedule tells you which official samples to use. It does not predict a result, and it does not invent how long a paper lasts.',
  whoFor: [
    'Candidates who already know which diploma they will sit (DELF A1, A2, B1 or B2, or DALF C1 or C2) and want a way through the free official subjects.',
    'Not a plan for TEF Canada or TCF Canada. Those are the French tests IRCC names for Express Entry. DELF and DALF are not on that list.',
    'Paper timings are not printed here, because this site does not have an official timing table for DELF. Use the subject booklet for the level you booked.'
  ],
  facts: [
    ['Diplomas', 'DELF A1, A2, B1, B2 and DALF C1, C2. Each level is its own exam.'],
    ['Skills', 'Reading, listening, writing and speaking, on the official subject for that level.'],
    ['Validity', 'Université Clermont Auvergne describes DELF and DALF as national diplomas, recognised worldwide and valid for life.'],
    ['Express Entry', 'IRCC’s language-test page names TEF Canada and TCF Canada, not DELF or DALF.'],
    ['One centre’s fees', 'UCA, checked 27 November 2026: A1 and A2 €130, B1 €160, B2 €200, C1 €220. Not a national price.']
  ],
  factsNote:
    'The UCA dates and fees were read on the university’s certifications page on 27 November 2026. Another centre can offer different levels and different prices on the same group dates.',
  materials: [
    L('DELF–DALF Canada: sample subjects', 'https://delf-dalf.ambafrance-ca.org/fr/exemples-de-sujets'),
    L('DELF–DALF Canada: tout public', 'https://delf-dalf.ambafrance-ca.org/fr/delf-dalf-tout-public'),
    L('RFI: listening practice for French diplomas and tests', 'https://francaisfacile.rfi.fr/fr/diplômes-tests/'),
    L('Université Clermont Auvergne: certifications', 'https://www.uca.fr/en/certifications'),
    L('IRCC: Express Entry language tests', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html')
  ],
  phases: [
    {
      title: 'Step 1: Pick the diploma, not a range',
      focus: 'A1 is not preparation for B2. Open only the sample set for the level you will register for.',
      tasks: [
        { when: 'First sitting', text: 'Read the DELF–DALF Canada overview and choose one level. Then open the sample-subject index and download that level only.', links: [L('Tout public', 'https://delf-dalf.ambafrance-ca.org/fr/delf-dalf-tout-public'), L('Sample subjects', 'https://delf-dalf.ambafrance-ca.org/fr/exemples-de-sujets')] },
        { when: 'Same day', text: 'Write down which skills the sample contains. Do not copy timings from TCF or TEF. Those exams use different papers.', links: [] }
      ]
    },
    {
      title: 'Step 2: Work the sample, skill by skill',
      focus: 'Listening practice can come from RFI’s diploma pages. Writing and speaking follow the tasks in the official subject, not a TCF task.',
      tasks: [
        { when: 'Listening', text: 'Use RFI’s listening pages for French diplomas and tests. Replay only as the player allows; do not invent a “heard once” rule that the sample does not state.', links: [L('RFI diplomas and tests', 'https://francaisfacile.rfi.fr/fr/diplômes-tests/')] },
        { when: 'Reading and writing', text: 'Complete the reading and writing tasks in the official subject for your level. Keep your answers so you can compare them with the answer key if the subject includes one.', links: [L('Sample subjects', 'https://delf-dalf.ambafrance-ca.org/fr/exemples-de-sujets')] },
        { when: 'Speaking', text: 'Prepare the oral tasks printed in the same subject. The preparation time is whatever that subject states.', links: [] }
      ]
    },
    {
      title: 'Step 3: Read one centre’s calendar as an example',
      focus: 'France Éducation international sets group dates. The centre chooses levels, the window and the fee.',
      tasks: [
        { when: 'UCA, January 2027', text: 'Université Clermont Auvergne lists 12–13 January 2027 for A1 and A2 only, with pre-registration from 21 to 29 November 2026. That window was still open on 27 November 2026. It is not a B2 session at this centre.', links: [L('UCA certifications', 'https://www.uca.fr/en/certifications')] },
        { when: 'UCA, March 2027', text: 'The same page lists 16–18 March 2027 for A2, B1, B2 and C1, with pre-registration from 30 January to 7 February 2027. UCA says A2 and B2 take place over two days under France Éducation international’s rules.', links: [L('UCA certifications', 'https://www.uca.fr/en/certifications')] },
        { when: 'Fees at this centre', text: 'UCA’s published fees on that page were A1 €130, A2 €130, B1 €160, B2 €200 and C1 €220. Other centres set their own prices.', links: [] }
      ]
    }
  ],
  caution:
    'Do not treat UCA’s calendar or fees as the national rule. Do not send a DELF or DALF diploma where IRCC asks for TEF Canada or TCF Canada. This path does not promise a diploma.',
  faq: [
    { q: 'Why are there no paper timings on this plan?', a: 'OpenExam Hub does not have an official DELF timing table to cite. The sample subject for your level is the source for what the paper contains. Timings from TCF or TEF do not transfer.' },
    { q: 'Can I use this for Express Entry?', a: 'No. IRCC’s Express Entry language page names TEF Canada and TCF Canada for French, not DELF or DALF.' },
    { q: 'Are the January and March 2027 dates national?', a: 'They are Université Clermont Auvergne’s sessions, read on 27 November 2026. France Éducation international sets the group dates; each centre chooses levels, registration windows and fees.' }
  ],
  sources: [
    L('DELF–DALF Canada: sample subjects', 'https://delf-dalf.ambafrance-ca.org/fr/exemples-de-sujets'),
    L('Université Clermont Auvergne: certifications', 'https://www.uca.fr/en/certifications'),
    L('IRCC: Express Entry language tests', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html')
  ],
  lastChecked: '2026-11-27',
  related: [
    { type: 'guide', guide: 'tcf' },
    { type: 'guide', guide: 'tcf-canada' },
    { type: 'guide', guide: 'tef-canada' }
  ],
  approach:
    'Three steps, not four generic weeks: choose one diploma, work that level’s official sample, then read a real centre calendar without treating it as a national fee.',
  mistakes: [
    { title: 'Borrowing TCF timings', detail: 'TCF tout public and TCF Canada publish their own minutes and question counts. DELF subjects are a different exam.' },
    { title: 'Using January at UCA for B2', detail: 'On the page checked 27 November 2026, UCA’s January session is A1 and A2 only. B2 at that centre is on the March dates.' },
    { title: 'Calling €130 the DELF fee', detail: '€130 is UCA’s A1 and A2 fee on that page. It is not France Éducation international’s national price.' }
  ],
  booking: {
    lead: 'Register with the centre that will examine you. UCA’s page is a worked example of how to read a centre calendar.',
    links: [
      L('Université Clermont Auvergne: certifications', 'https://www.uca.fr/en/certifications'),
      L('Sample subjects', 'https://delf-dalf.ambafrance-ca.org/fr/exemples-de-sujets')
    ]
  }
};

export function extraPlans() {
  return [DELF_PLAN];
}

/** Mutates a plan from planPages.js: new headings, plus mistakes and booking. */
export function applyPlanExtras(plan) {
  const extra = OVERRIDES[`${plan.guide}/${plan.slug}`];
  if (!extra) return plan;
  if (extra.phases && plan.phases) {
    extra.phases.forEach((pair, i) => {
      if (!plan.phases[i] || !pair) return;
      plan.phases[i].title = pair[0];
      plan.phases[i].focus = pair[1];
    });
  }
  if (extra.approach) plan.approach = extra.approach;
  if (extra.mistakes) plan.mistakes = extra.mistakes;
  if (extra.booking) plan.booking = extra.booking;
  return plan;
}
