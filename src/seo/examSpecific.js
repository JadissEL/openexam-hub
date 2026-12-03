/**
 * Exam-specific sections added to each guide so the pages are not the same template.
 * Every figure is copied from a page already cited on the guide or the study plan
 * (IRCC, France Éducation international, Le français des affaires, IELTS.org, ETS,
 * Paragon, Goethe-Institut, telc, Instituto Cervantes, or one named centre).
 * Nothing here is a pass rate, a ranking, or a testimonial.
 */

const IRCC =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html';

export const EXAM_SPECIFIC = {
  tcf: {
    difference: [
      'TCF tout public and TCF Canada are different exams. France Éducation international describes TCF tout public as three compulsory papers — compréhension orale (25 minutes, 29 questions), maîtrise des structures de la langue (15 minutes, 18 questions) and compréhension écrite (45 minutes, 29 questions) — plus two optional papers, expression écrite (60 minutes, 3 tasks) and expression orale (12 minutes, 3 tasks). The compulsory block is 1 hour 25 minutes.',
      'Results are reported on the CEFR scale, from below A1 to C2. France Éducation international does not publish a single overall average, and the test is not one of the two French tests IRCC names for Express Entry. If the application is Canadian immigration, the exam on IRCC’s list is TCF Canada, which has no structures paper and four compulsory papers.'
    ],
    mistakes: [
      { title: 'Booking TCF tout public for Express Entry', detail: 'IRCC’s Express Entry language page names TEF Canada and TCF Canada. TCF tout public is a different test, with a structures paper and optional writing and speaking. A tout public certificate is not a substitute for TCF Canada on that page.' },
      { title: 'Averaging the papers', detail: 'Each paper is scored on its own. There is no official overall mark to “round up” a weak paper.' },
      { title: 'Treating the optional papers as compulsory', detail: 'Writing and speaking are optional on TCF tout public. They are compulsory on TCF Canada. Check which test the organisation that will read the result actually asks for before you register.' }
    ],
    booking: {
      lead: 'Dates and fees are set by the approved centre, not by a single national price on this page. France Éducation international’s TCF tout public page is the place to start; the centre confirms the session and the fee.',
      links: [
        { label: 'France Éducation international: TCF tout public', url: 'https://www.france-education-international.fr/test/tcf-tout-public' },
        { label: 'IRCC: Express Entry language tests (TCF Canada and TEF Canada only)', url: IRCC }
      ]
    }
  },
  'tcf-canada': {
    difference: [
      'TCF Canada has four compulsory papers and no “maîtrise des structures de la langue” paper. France Éducation international’s timings are compréhension orale 35 minutes (39 questions), compréhension écrite 60 minutes (39 questions), expression écrite 60 minutes (3 tasks) and expression orale 12 minutes (3 tasks): 2 hours 47 minutes in all. There is no overall average.',
      'IRCC’s Express Entry table, checked on canada.ca on 20 November 2026, gives NCLC 7 as listening 458–502, reading 453–498, speaking 10–11 and writing 10–11. Results must be less than two years old when you create an Express Entry profile and when you apply. TV5Monde practice is not an official result.'
    ],
    mistakes: [
      { title: 'Using a TCF tout public score', detail: 'The structures paper, the shorter listening and reading papers, and the optional writing and speaking on TCF tout public do not match TCF Canada. IRCC’s list names TCF Canada.' },
      { title: 'Averaging the four papers into one NCLC', detail: 'IRCC reads each ability on its own. One paper below the level your programme asks for is not repaired by a higher paper.' },
      { title: 'Treating a TV5Monde score as the result', detail: 'TV5Monde publishes free practice. The result IRCC reads is the one France Éducation international issues after the test.' }
    ],
    booking: {
      lead: 'Session dates and fees are published by the approved centre. This page does not list a worldwide fee. Confirm the centre, the date and the price before you pay.',
      links: [
        { label: 'France Éducation international: TCF Canada', url: 'https://www.france-education-international.fr/test/tcf-canada' },
        { label: 'IRCC: Express Entry language tests', url: IRCC }
      ]
    }
  },
  'tef-canada': {
    difference: [
      'TEF Canada, run by the Chambre de commerce et d’industrie de Paris (Le français des affaires), is not TCF Canada. For an immigration application the four tests are compulsory and taken the same day: reading 60 minutes (40 items), listening 40 minutes (40 items, played once), writing section A 25 minutes (at least 80 words, a fait divers) and section B 35 minutes (at least 200 words), speaking section A 5 minutes (obtain information) and section B 10 minutes (convince). Canadian citizenship uses listening and speaking only.',
      'IRCC uses the column “Équivalence ancien score”, not “Score / 699”. On the Express Entry table checked 20 November 2026, NCLC 7 is speaking 310–348, listening 249–279, reading 207–232 and writing 310–348. Le français des affaires says results take 1 to 10 business days, a retake is possible after 20 days, and there is no remark of the papers. The certificate is valid for two years.'
    ],
    mistakes: [
      { title: 'Reading the /699 column', detail: 'IRCC’s TEF Canada table uses Équivalence ancien score. A number out of 699 is a different scale and does not match the NCLC bands on canada.ca.' },
      { title: 'Sitting only two papers for immigration', detail: 'Citizenship can be listening and speaking only. An immigration application on IRCC’s page requires all four tests, on the same day.' },
      { title: 'Asking for a remark, or retaking the next day', detail: 'Le français des affaires says there is no remark, and a new session is possible only after 20 days.' }
    ],
    booking: {
      lead: 'Centres set the date and the fee. Le français des affaires publishes the format, the sample papers and the NCLC correspondence; it does not publish one worldwide price on the pages this guide cites.',
      links: [
        { label: 'Le français des affaires: TEF Canada presentation', url: 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/presentation/' },
        { label: 'Le français des affaires: TEF–NCLC correspondence (PDF)', url: 'https://www.lefrancaisdesaffaires.fr/wp-content/uploads/2024/10/correspondance-tef-nclc.pdf' },
        { label: 'IRCC: Express Entry language tests', url: IRCC }
      ]
    }
  },
  ielts: {
    difference: [
      'IELTS Academic and IELTS General Training share Listening and Speaking and use different Reading and Writing papers. Listening is about 30 minutes and is heard once. Reading is 60 minutes and 40 questions. Writing is 60 minutes: task 1 at least 150 words (about 20 minutes) and task 2 at least 250 words (about 40 minutes); task 2 counts more. Speaking is 11–14 minutes. The sitting is about 2 hours 45 minutes.',
      'IRCC’s Express Entry list accepts IELTS General Training, not Academic, not IELTS Online, and not a One Skill Retake. On the table checked 20 November 2026, CLB 7 is 6.0 in each skill on General Training. The IELTS–CEFR comparison is approximate: band 6.5 sits on the border of B2 and C1. There is no single worldwide fee.'
    ],
    mistakes: [
      { title: 'Booking Academic for Express Entry', detail: 'IRCC names IELTS General Training. An Academic result is a different test and is not the one on that list.' },
      { title: 'Using a One Skill Retake or IELTS Online result for Express Entry', detail: 'IRCC’s accepted-tests list does not include IELTS Online or One Skill Retake. Confirm the current list on canada.ca before you book.' },
      { title: 'Treating a centre’s fee as the global price', detail: 'Fees are set by the test centre. As a snapshot checked 20 November 2026, IDP Mumbai listed INR 19,000 for computer-delivered Academic and General Training (UKVI INR 19,250), and IDP Toronto listed CAD 379 for computer-delivered and CAD 389 when writing is on paper. Those figures are those centres’ prices, not a worldwide fee. India’s IDP page said the INR 19,000 fee would be revised on 1 January 2027.' }
    ],
    booking: {
      lead: 'Find a centre on ielts.org. The two snapshots above were copied from the centre pages on 20 November 2026 and can change. Book the module (Academic or General Training) the organisation that will read the result actually accepts.',
      links: [
        { label: 'IELTS: find a test centre', url: 'https://ielts.org/test-centres' },
        { label: 'IDP Mumbai (fee snapshot, 20 November 2026)', url: 'https://ielts.org/test-centres/idp-education-india-mumbai' },
        { label: 'IDP Toronto (fee snapshot, 20 November 2026)', url: 'https://ielts.org/test-centres/idp-ielts-canada-toronto' },
        { label: 'IRCC: Express Entry language tests', url: IRCC }
      ]
    }
  },
  toefl: {
    difference: [
      'ETS updated the TOEFL iBT on 21 January 2026. The order is Reading, Listening, Writing, Speaking. Reading and Listening are adaptive. The test is about 2 hours and is reported on a 120-point scale. It is not the same exam as IELTS, and it is not named on IRCC’s Express Entry list of English tests (IELTS General Training, CELPIP-General and PTE Core).',
      'A university that accepts TOEFL iBT is not the same thing as an immigration programme that does not. Read the requirement you are actually meeting, then use the free ETS sample tests rather than a converted IELTS band.'
    ],
    mistakes: [
      { title: 'Assuming a TOEFL score replaces IELTS for Express Entry', detail: 'IRCC’s Express Entry language page does not name the TOEFL iBT. Check canada.ca if the application is Express Entry.' },
      { title: 'Preparing for the pre-2026 section order', detail: 'ETS’s content page for the test from 21 January 2026 is the format to use. Older books that start with a different order describe a previous version.' },
      { title: 'Converting an IELTS band into a TOEFL score', detail: 'The two tests do not publish a conversion. Your result is the score ETS reports.' }
    ],
    booking: {
      lead: 'ETS publishes the format and the free practice. The fee and the date depend on the test option and the centre. This guide does not state a price.',
      links: [
        { label: 'ETS: TOEFL iBT test content', url: 'https://www.ets.org/toefl/test-takers/ibt/about/content.html' },
        { label: 'ETS: prepare for the TOEFL iBT', url: 'https://www.ets.org/toefl/test-takers/ibt/prepare.html' }
      ]
    }
  },
  celpip: {
    difference: [
      'CELPIP-General, from Paragon Testing Enterprises, tests listening, reading, writing and speaking. CELPIP-General LS tests listening and speaking only. Levels run from 0 to 12. On Paragon’s chart, CELPIP 4 to 12 matches the same CLB number. IRCC’s Express Entry list accepts CELPIP-General, and a CELPIP-General level is the CLB level on IRCC’s table. The score report is valid for two years from the date it is issued.',
      'Listening (46–55 minutes) and reading (43–56 minutes) include unscored items used for test development. Writing is 53 minutes (an email and a survey response). Speaking is 15 minutes and eight tasks. There is no worldwide fee on the format page this guide cites.'
    ],
    mistakes: [
      { title: 'Booking CELPIP-General LS for Express Entry', detail: 'IRCC names CELPIP-General, which includes reading and writing. General LS does not.' },
      { title: 'Counting every listening item toward the score', detail: 'Paragon says listening and reading include unscored items. You cannot tell which ones they are during the test, so answer all of them.' },
      { title: 'Using an old score report', detail: 'Paragon states that the report is valid for two years from the issue date. IRCC also requires language results to be less than two years old for Express Entry.' }
    ],
    booking: {
      lead: 'Dates and fees are on celpip.ca for the sitting you choose. This page links the format and scoring page and does not copy a price.',
      links: [
        { label: 'CELPIP: test format and scoring', url: 'https://www.celpip.ca/test-format-scoring/' },
        { label: 'IRCC: Express Entry language tests', url: IRCC }
      ]
    }
  },
  delf: {
    intro: [
      'DELF (Diplôme d’études en langue française) and DALF (Diplôme approfondi de langue française) are diplomas of France Éducation international. DELF covers A1 to B2. DALF covers C1 and C2. Each diploma is a separate exam at one CEFR level and assesses reading, listening, writing and speaking. Université Clermont Auvergne, one centre, describes DELF and DALF as national diplomas, recognised worldwide and valid for life.',
      'These diplomas are not TEF Canada or TCF Canada. IRCC’s Express Entry language page names those two French tests, not DELF or DALF. A DELF or DALF diploma does not stand in for them on that page. IRCC’s citizenship guidance is a different list; read the citizenship page itself before you rely on a diploma there.',
      'There is no single national calendar or national fee. France Éducation international sets group dates; each centre chooses which levels it offers, the window, and the fee. The worked example below is one centre, not a national rule.'
    ],
    difference: [
      'A DELF or DALF diploma is awarded for one level. You do not sit “the DELF” as a single exam that returns a level from A1 to C2 the way TCF tout public reports a CEFR level. Sample papers are published by level. This site does not invent paper timings: the official subject index is the source for what a paper contains.',
      'The in-app planner does not build a personalised DELF plan. The study plan on this site is a schedule for using the official sample papers. It is not a prediction of a result.'
    ],
    mistakes: [
      { title: 'Sending a DELF diploma where IRCC asks for TEF Canada or TCF Canada', detail: 'Express Entry’s language-test list names TEF Canada and TCF Canada. DELF and DALF are different diplomas.' },
      { title: 'Treating one centre’s dates and fees as the national calendar', detail: 'The Université Clermont Auvergne page, checked 27 November 2026, is one centre’s example: January 12–13 2027 for A1–A2 (pre-registration 21–29 November 2026) and March 16–18 2027 for A2, B1, B2 and C1 (pre-registration 30 January–7 February 2027). UCA says A2 and B2 run over two days, following France Éducation international’s rules. UCA’s fees on that page were A1 and A2 €130, B1 €160, B2 €200 and C1 €220. Another centre can differ.' },
      { title: 'Waiting for a personalised planner', detail: 'OpenExam Hub does not generate a DELF plan inside the app. Use the official samples and the study plan linked on this page.' }
    ],
    booking: {
      lead: 'Start from the centre that will examine you. The links below are the public sample index, the DELF–DALF Canada overview, and one university’s 2027 sessions as a worked example (checked 27 November 2026).',
      links: [
        { label: 'DELF–DALF Canada: tout public', url: 'https://delf-dalf.ambafrance-ca.org/fr/delf-dalf-tout-public' },
        { label: 'DELF–DALF Canada: sample subjects', url: 'https://delf-dalf.ambafrance-ca.org/fr/exemples-de-sujets' },
        { label: 'Université Clermont Auvergne: certifications (one centre’s 2027 sessions and fees)', url: 'https://www.uca.fr/en/certifications' }
      ]
    },
    faq: [
      {
        q: 'What is the difference between DELF and DALF?',
        a: 'DELF covers CEFR levels A1 to B2. DALF covers C1 and C2. Each level is its own diploma. Both assess written and oral comprehension and expression.'
      },
      {
        q: 'Does Express Entry accept DELF or DALF?',
        a: 'IRCC’s Express Entry language-test page names TEF Canada and TCF Canada for French. It does not name DELF or DALF. Check canada.ca for the programme you are applying to.'
      },
      {
        q: 'When are the sessions, and what do they cost?',
        a: 'France Éducation international sets group dates; the centre chooses levels, windows and fees. One example, the Université Clermont Auvergne page checked on 27 November 2026, lists January 12–13 2027 (A1–A2) and March 16–18 2027 (A2, B1, B2, C1), with fees of €130 (A1, A2), €160 (B1), €200 (B2) and €220 (C1). That is one centre, not a national price.'
      },
      {
        q: 'Is OpenExam Hub affiliated with France Éducation international?',
        a: 'No. OpenExam Hub is independent. It links to official pages and does not award diplomas.'
      }
    ],
    relatedPlanner: null,
    sources: [
      { title: 'DELF DALF tout public (DELF-DALF Canada, France Éducation international)', url: 'https://delf-dalf.ambafrance-ca.org/fr/delf-dalf-tout-public' },
      { title: 'Sample subjects (DELF-DALF Canada)', url: 'https://delf-dalf.ambafrance-ca.org/fr/exemples-de-sujets' },
      { title: 'Université Clermont Auvergne: certifications (checked 27 November 2026)', url: 'https://www.uca.fr/en/certifications' }
    ]
  },
  goethe: {
    difference: [
      'Each Goethe-Zertifikat level (A1, A2, B1, B2, C1, C2) is its own exam. The Goethe-Institut publishes free Übungssätze for every level. The B1 exam, described on the Goethe-Institut’s B1 pages, is four modules: Lesen 65 minutes, Hören about 40 minutes, Schreiben 60 minutes, and Sprechen about 15 minutes in a pair (about 10 minutes individually) plus 15 minutes of preparation. Modules can be taken together or one at a time.',
      'The Goethe-Institut estimates 350 to 650 units of 45 minutes to reach B1, depending on prior knowledge. That is the institute’s range, not a promise that a 30-day plan produces B1. Fees and dates are set by the institute where you sit the exam. This guide does not state a fee.'
    ],
    mistakes: [
      { title: 'Assuming one Goethe level is accepted everywhere', detail: 'A requirement names a level. FH Aachen’s page for applicants with foreign school-leaving certificates, checked 27 November 2026, is one university’s example: at application it listed Goethe-Zertifikat B2 among other proofs, and at enrolment Goethe-Zertifikat C2 among other proofs. The uni-assist bachelor deadline it gave for summer semester was 15 January. That is one university, not a national rule.' },
      { title: 'Sitting every module when you only need one', detail: 'The Goethe-Institut says the four B1 modules can be taken individually or in combination. Register for the modules the requirement actually names.' },
      { title: 'Using an unofficial Modellsatz for a timed run', detail: 'Timed practice on the study plan uses the Goethe-Institut’s own Übungssätze. Sets posted elsewhere may not match the current exam.' }
    ],
    booking: {
      lead: 'Book with the Goethe-Institut or the exam centre that offers your level. The pages below describe the exam and the free practice. They are not a price list.',
      links: [
        { label: 'Goethe-Institut: practice material', url: 'https://www.goethe.de/de/spr/prf/ueb.html' },
        { label: 'Goethe-Institut: Goethe-Zertifikat B1', url: 'https://www.goethe.de/ins/mm/de/spr/prf/gzb1/inf.html' },
        { label: 'FH Aachen: applicants with foreign proofs (one university, checked 27 November 2026)', url: 'https://www.fh-aachen.de/en/studies/applying/international-applicants/applicants-with-foreign-proofs-of-education' }
      ]
    }
  },
  telc: {
    difference: [
      'telc exams are levelled tests with their own mock examinations, handbooks and regulations. The regulations in force from 15 April 2025 are the ones to read for the exam you book. telc describes telc Deutsch C1 Hochschule as a test for university admission (Hochschulzugang). That description is telc’s; the university decides what it accepts.',
      'OpenExam Hub does not build a personalised telc plan in the app. Preparation is the official mock examination and the handbook for the exact exam, not a generic German outline and not a Goethe-Zertifikat paper.'
    ],
    mistakes: [
      { title: 'Preparing with a Goethe-Zertifikat paper', detail: 'Goethe-Zertifikat and telc are different exams. A telc mock examination is the paper that matches the regulations for that telc exam.' },
      { title: 'Assuming C1 Hochschule guarantees admission', detail: 'telc describes the exam as suitable for university entrance. The institution’s own admission rules say whether it accepts that certificate, and at which level.' },
      { title: 'Using regulations from before 15 April 2025', detail: 'telc’s regulations from 15 April 2025 replace earlier ones for the exams they cover. Read the PDF for the exam you will sit.' }
    ],
    booking: {
      lead: 'Dates and fees come from the telc centre. This guide does not state a price. Start from telc’s exam page and the mock examination for your level.',
      links: [
        { label: 'telc: German certificate exams', url: 'https://www.telc.net/sprachpruefungen/zertifikatspruefung/deutsch/' }
      ]
    }
  },
  dele: {
    difference: [
      'Each DELE diploma is a separate exam at one CEFR level, from A1 to C2. The Instituto Cervantes awards it when you meet that level’s pass criteria. You do not receive a scale score that “places” you at a nearby level.',
      'A1 to C1 each have four papers. From the May 2024 session, DELE C2 has three tests: integrated language use, reading and listening (105 minutes); written expression, mediation and interaction (150 minutes); and oral expression, mediation and interaction (20 minutes plus 30 minutes of preparation). Fees are set by the centre. This guide does not state a price.'
    ],
    mistakes: [
      { title: 'Preparing for C2 with the four-paper A1–C1 format', detail: 'Since the May 2024 session, C2 has three tests, including mediation. The Instituto Cervantes C2 guide is the format to follow.' },
      { title: 'Adding preparation time into the oral exam time', detail: 'The oral test time and the preparation time before it are listed separately. The Munich format page says exam time adds up the papers and does not include that preparation.' },
      { title: 'Treating a fail as a lower diploma', detail: 'Each level is its own exam. Not meeting the pass criteria does not award the level below.' }
    ],
    booking: {
      lead: 'The Instituto Cervantes and the centre publish dates and fees. Use the format page for the level you will sit.',
      links: [
        { label: 'Instituto Cervantes: DELE', url: 'https://cervantes.org/es/examenes/dele' },
        { label: 'DELE exam format by level (Instituto Cervantes Munich)', url: 'https://munich.cervantes.es/es/dele_espanol/informacion_general_espanol/formato_pruebas_espanol.htm' }
      ]
    }
  }
};
