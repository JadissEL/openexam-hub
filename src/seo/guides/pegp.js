/**
 * English guide to the Greek citizenship knowledge exam (PEGP).
 * Every figure is copied from a mitos.gov.gr page opened on REVIEWED.
 * The procedure page does not give the written paper a length in minutes,
 * so this guide does not invent one. The procedure page and the application
 * page do not describe the fee the same way; both sentences are kept.
 */
export const REVIEWED = '2026-12-03';

const EXAM = 'https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%95%CE%BE%CE%B5%CF%84%CE%AC%CF%83%CE%B5%CE%B9%CF%82_%CE%B1%CF%80%CF%8C%CE%BA%CF%84%CE%B7%CF%83%CE%B7%CF%82_%CE%A0%CE%B9%CF%83%CF%84%CE%BF%CF%80%CE%BF%CE%B9%CE%B7%CF%84%CE%B9%CE%BA%CE%BF%CF%8D_%CE%95%CF%80%CE%AC%CF%81%CE%BA%CE%B5%CE%B9%CE%B1%CF%82_%CE%93%CE%BD%CF%8E%CF%83%CE%B5%CF%89%CE%BD_%CE%B3%CE%B9%CE%B1_%CE%A0%CE%BF%CE%BB%CE%B9%CF%84%CE%BF%CE%B3%CF%81%CE%AC%CF%86%CE%B7%CF%83%CE%B7';
const APPLY = 'https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%91%CE%AF%CF%84%CE%B7%CF%83%CE%B7_%CE%A3%CF%85%CE%BC%CE%BC%CE%B5%CF%84%CE%BF%CF%87%CE%AE%CF%82_%CF%83%CF%84%CE%B9%CF%82_%CE%B5%CE%BE%CE%B5%CF%84%CE%AC%CF%83%CE%B5%CE%B9%CF%82_%CF%84%CE%BF%CF%85_%CE%A0%CE%B9%CF%83%CF%84%CE%BF%CF%80%CE%BF%CE%B9%CE%B7%CF%84%CE%B9%CE%BA%CE%BF%CF%8D_%CE%95%CF%80%CE%AC%CF%81%CE%BA%CE%B5%CE%B9%CE%B1%CF%82_%CE%93%CE%BD%CF%8E%CF%83%CE%B5%CF%89%CE%BD_%CE%B3%CE%B9%CE%B1_%CE%A0%CE%BF%CE%BB%CE%B9%CF%84%CE%BF%CE%B3%CF%81%CE%AC%CF%86%CE%B7%CF%83%CE%B7_(%CE%A0%CE%95%CE%93%CE%A0)';
const NATURALISATION = 'https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%A0%CE%BF%CE%BB%CE%B9%CF%84%CE%BF%CE%B3%CF%81%CE%AC%CF%86%CE%B7%CF%83%CE%B7_%CE%91%CE%BB%CE%BB%CE%BF%CE%B3%CE%B5%CE%BD%CF%8E%CE%BD_%CE%91%CE%BB%CE%BB%CE%BF%CE%B4%CE%B1%CF%80%CF%8E%CE%BD';
const PORTAL = 'https://exetaseis-ithageneia.ypes.gr/aitiseis/#login';

function link(label, url) {
  return { label, url, lastChecked: REVIEWED };
}

export const PEGP_GUIDE = {
  slug: 'pegp',
  h1: 'The Greek citizenship test, paper by paper',
  byline: 'Written by Jadiss EL ANTAKI. The figures are copied from the official pages linked on this page. This is not a coaching pitch, and it does not promise a pass.',
  lastReviewed: REVIEWED,
  intro: [
    'The Greek name is Πιστοποιητικό Επάρκειας Γνώσεων για Πολιτογράφηση. People shorten it to PEGP. It is the certificate of knowledge for naturalisation. The Ministry of the Interior runs the exam, with the Ministry of Education. It is not a language diploma with levels A1 to C2, and it is not a score you convert into another country’s points.',
    'Think of the notice on the door of a public office. You do not arrive with a different form and hope it counts. You bring what the notice names, in the order it names them. This page is that notice, in English: who needs the certificate, what the papers contain, what a pass is, and three schedules (4, 8 and 12 weeks). There is no official question bank on the pages below, so the weeks follow the topics the procedure page lists. They are not a leaked paper.',
    'Two official pages do not describe the money the same way. The exam procedure says the procedure is provided at no cost, and it points you to the application for the fee. The application page says the fee runs from 0 to 150 euro. Both sentences are below. I am not going to pick a price and hide the other.'
  ],
  decision: {
    title: 'Whether you need this exam',
    intro: 'Walk down this list in order. The certificate is a step before a naturalisation file, not the file itself. If an exemption fits you, the exam is the wrong appointment.',
    steps: [
      {
        name: 'Name the application',
        text: 'The exam is for foreign nationals of non-Greek origin who need the certificate before they apply for Greek citizenship by naturalisation. The naturalisation page says you need enough Greek, and enough knowledge of Greek history, geography, culture and the way the institutions of the polity work. The exam is how that knowledge is checked, unless you are in the exempt group in the next step.',
        links: [{ label: 'Naturalisation of foreign nationals of non-Greek origin', url: NATURALISATION }]
      },
      {
        name: 'Check the exemption before you pay',
        text: 'The naturalisation page says you do not have to obtain the certificate if you successfully completed either nine grades of primary and secondary school, or six grades of secondary school, at a Greek school or at a school that follows the compulsory Greek curriculum. It also exempts someone who graduated from a Greek-language programme of a Greek university, or who holds a master’s degree from a Greek-language programme of a Greek university, or who wrote a doctorate in Greek at a Greek university. If one of those is you, gather that proof for the citizenship file. Do not book the exam out of habit.',
        links: [{ label: 'Naturalisation of foreign nationals of non-Greek origin', url: NATURALISATION }]
      },
      {
        name: 'Apply online, in the window that is announced',
        text: 'If you do need the exam, the application is digital, on the citizenship-exam portal, with your own TAXISnet codes. The application page says you may not sign in with someone else’s codes. You upload a valid residence permit and the details page of a valid passport, or another equivalent travel document. If the name or the date of birth on the platform, which comes from the tax registry, does not match, you correct it at the tax registry before you submit. Wrong personal details that you do not correct get the application cancelled. The application page says the fee is paid at least two days before you submit. The ordinary fee is 150 euro, e-paravolo code 2158. It is 0 euro, same code, if you already have a citizenship file pending at a Citizenship Directorate, filed before 31 March 2021, and this is your first attempt. You then enter the file number and the office. The exam procedure page, which describes the sitting itself, says that procedure is provided at no cost, and it points at this application for the fee. Read both the week you apply. The date of the exam, and the dates when applications are open, are announced on the portal. They are not a fixed day on this guide.',
        links: [
          { label: 'Application for the PEGP exams (procedure 259001)', url: APPLY },
          { label: 'Citizenship exam portal', url: PORTAL }
        ]
      },
      {
        name: 'Sit the papers the procedure page describes',
        text: 'The exam is usually held twice a year, typically in May and November, across the country, with the Ministry of Education. You need a candidate card, a valid passport, and a valid residence permit or a certificate that you have filed to renew it. Entry is only with the candidate card, from 7:00 to 8:00 in the morning. A phone is forbidden from the moment you enter until the exam is over, and being found with one means you are excluded. People with the same surname, or relatives, sit in different rooms. The papers are sent to every centre at the same time through the Ministry of Education’s secure system. The written paper is 20 knowledge questions (4 geography, 4 culture, 6 history, 6 institutions of the polity) plus 18 questions and a short composition on reading and writing. Then a 15-minute break. Then an audio extract and 10 listening questions. Then speaking, in pairs, three activities, in front of two examiners, marked on the spot. The procedure page does not say how many minutes the written paper lasts. This guide does not invent that number.',
        links: [{ label: 'Exam procedure (Ministry of the Interior)', url: EXAM }]
      },
      {
        name: 'If you are over 62, or the page’s special categories fit',
        text: 'The procedure page says candidates in special categories (over 62, and candidates with learning difficulties) are examined on the same topics, and then orally in front of a three-person committee: two teachers, and a chair who is a PE or TE official of the Ministry of the Interior. If the two teachers differ by more than 20 percent, the chair also marks, and the final mark comes from the two highest marks. Candidates with a disability over 67 percent sit a shorter knowledge paper: 10 questions on the topics, plus the 18 language questions and a short composition. The page does not split those 10 questions into geography, culture, history and institutions. I will not split them either.'
      }
    ]
  },
  formatLead: 'The table under this line follows the order on the exam procedure page. A dash in the time column means the page does not give a length in minutes. The 15 minutes are the break, which the page does state.',
  formatNote: 'A pass is not a single number. The procedure page says successful candidates are those with 20 or more on the knowledge questions, 40 or more on the language, and 70 or more overall. You need all three. Scripts are marked twice: a first marker, then the mark is covered and a second marker scores the paper. If the two marks differ by more than 20 percent, a third marker scores it. The page says the final mark is calculated from the two markers with the higher mark. That is a different sentence from the oral committee, where the page says the final mark comes from the two highest marks. There is no appeal on this procedure. Successful candidates get a digital certificate on the application site. The procedure page lists the certificate’s validity as indefinite.',
  scoring: {
    title: 'What a pass is, and what the fee lines say',
    paragraphs: [
      'The pass marks are the three rows in the table. They come from the exam procedure page, read on 3 December 2026. The page does not publish a percentage, a curve, or a “most people pass” figure, so this guide does not invent one.',
      'The fee is two official sentences. The exam procedure says it is provided at no cost, and its note says the sitting is preceded by a digital application and the required fee, pointing at procedure 259001. That application page says the cost is from 0 to 150 euro. The ordinary e-paravolo is code 2158, 150 euro, paid at least two days before you submit. The 0 euro line, same code, is for a first attempt by someone whose citizenship file was filed at a Citizenship Directorate before 31 March 2021 and is still pending. One note on the application page also says that if you filed for citizenship and the naturalisation committee has not yet examined the file, no fee is required for your first PEGP attempt. Use the line that matches your file, and check it on the page the week you pay.',
      'The certificate is digital, on the site where you applied. The procedure page says there is no right of objection or appeal against this procedure. The last legislative change listed on that page is 21 July 2025, and the page itself shows an update of 3 November 2026. The legal lines it cites are Law 4735/2020 (FEK A 197), which amends the Greek Citizenship Code, and decision 10802/2025 (FEK B 1093).'
    ],
    table: {
      caption: 'Pass marks on the exam procedure page. All three are required.',
      ariaLabel: 'PEGP pass marks from the Ministry of the Interior',
      columns: ['Part', 'Mark the procedure page calls a pass'],
      rows: [
        ['Knowledge questions', '20 or more'],
        ['Language', '40 or more'],
        ['Overall', '70 or more']
      ],
      notes: [
        'The procedure page does not say that a high overall can replace a low knowledge mark or a low language mark. It lists all three.'
      ],
      sourceLabel: 'Ministry of the Interior: PEGP exam procedure',
      sourceUrl: EXAM
    }
  },
  plans: {
    title: 'A 4-week, 8-week or 12-week plan',
    intro: 'These are practice schedules, the way a list on the fridge is a plan for the week and not a promise about the appointment. The procedure page does not publish a bank of past questions. Each week is one block that page names: geography, culture, history, institutions, then the language papers. A week is finished when you can say, in Greek, what that block is asking, not when you have collected extra facts from somewhere else.',
    items: [
      {
        id: '4-week',
        totalTime: 'P4W',
        title: '4 weeks, if you already live in Greek',
        intro: 'One month. One knowledge block a week would be too slow here, so the first three weeks pair a block with a language task. The last week is the order of the day, including the break.',
        weeks: [
          {
            name: 'Week 1. The notice, then geography and culture',
            text: 'Read the exam procedure once and write the pass marks on a card: 20, 40 and 70. Then spend the week on the two shorter knowledge blocks, geography and culture, four questions each on the ordinary paper. Alongside that, write one short Greek text of the kind the paper asks for, a short composition. Do not look up a minute limit. The page does not give you one.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 2. History, and the 18 language questions',
            text: 'History is 6 of the 20 knowledge questions. Pair it with a set of 18 language questions you write yourself from everyday Greek you actually use: a notice, a letter, a short article. Mark them. The point is the shape, 18 items plus a text, not a copied paper.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 3. Institutions, listening, speaking',
            text: 'Institutions of the polity are the other 6 knowledge questions. Then do a listening the way the page describes it: one audio extract, then 10 questions, without pausing to look words up. Then practise the speaking in pairs if you can: three activities, out loud. The page says candidates are marked immediately, in front of two examiners.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 4. The order of the day, then the bag',
            text: 'Sit the pieces in order: 20 knowledge questions, 18 language questions and a short text, a 15-minute break, 10 listening questions, three speaking activities. The next day, pack the real bag: candidate card, valid passport, valid residence permit or the renewal-filing certificate. Leave the phone out of the plan. The page says a phone from the door to the end of the exam gets you excluded.',
            links: [link('Exam procedure', EXAM), link('Application procedure 259001', APPLY)]
          }
        ]
      },
      {
        id: '8-week',
        totalTime: 'P8W',
        title: '8 weeks, one block at a time',
        intro: 'Two months. The knowledge blocks get a week each. Language gets two. The last two weeks are the full order, then the paperwork.',
        weeks: [
          {
            name: 'Week 1. Whether you should be in the room',
            text: 'Read the exemption on the naturalisation page before you read a history note. If the school or university line fits, this plan is the wrong list. If it does not, write the next exam window only after you have seen the announcement on the portal.',
            links: [link('Naturalisation page', NATURALISATION), link('Citizenship exam portal', PORTAL)]
          },
          {
            name: 'Week 2. Geography, 4 questions',
            text: 'Four is a small block. Learn it as four kinds of question, not as a book. At the end of the week, close the notes and answer four questions out loud in Greek.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 3. Culture, 4 questions',
            text: 'Same shape as geography. Four questions, in Greek, without the notes. Culture on this paper is one of the named blocks. It is not a general tour of Greece.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 4. History, 6 questions',
            text: 'Six questions, in Greek, from memory, at the end of the week. Keep the answers short enough that you could write them in an exam room. The page does not give you the minutes, so practise stopping.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 5. Institutions, 6 questions',
            text: 'The institutions of the polity are the last knowledge block. Six questions, in Greek. Then count: 4 plus 4 plus 6 plus 6 is the 20. If you are in the over-67-percent disability group, the page cuts the knowledge paper to 10 questions and does not say how those 10 are split. Practise 10 mixed questions instead of 20.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 6. The language papers',
            text: '18 questions and a short composition, then a separate day for one audio and 10 questions, then three speaking activities with another person if you can find one. The language pass is 40 or more, on top of the knowledge mark and the overall 70.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 7. The full order',
            text: 'Knowledge, language, 15-minute break, listening, speaking. No phone in the room you practise in. The next day, look only at the block you could not finish. That block is the only extra work in the last week.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 8. The fee line, then stop',
            text: 'Re-read the application page and decide which fee line is yours, 150 euro or 0 euro, code 2158, paid at least two days before you submit if you owe it. Use your own TAXISnet codes. Then stop adding topics.',
            links: [link('Application procedure 259001', APPLY)]
          }
        ]
      },
      {
        id: '12-week',
        totalTime: 'P12W',
        title: '12 weeks, if Greek is not yet a weekly habit',
        intro: 'Three months. The certificate tests Greek as well as the knowledge blocks, so the early weeks are the language of the paper, not a pile of dates. Still no promise of a pass, and still no official question bank to hide behind.',
        weeks: [
          {
            name: 'Weeks 1 and 2. The notice, in Greek',
            text: 'Read the exam procedure in Greek, not only this English page. Write a glossary of the words the page itself uses: the four topics, the candidate card, the break, the pass marks. If the exemption might fit, spend week 2 on that proof instead of on the exam.',
            links: [link('Exam procedure', EXAM), link('Naturalisation page', NATURALISATION)]
          },
          {
            name: 'Weeks 3 and 4. Short Greek, every other day',
            text: 'The paper asks for 18 language questions and a short composition, and later for 10 listening questions. These two weeks are that shape, in small pieces: a short text one day, a listening you do not pause the next. No knowledge blocks yet.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Weeks 5 and 6. Geography and culture',
            text: 'Four questions each. Answer them in Greek, out loud, then in writing. Keep the answers short.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Weeks 7 and 8. History and institutions',
            text: 'Six questions each. At the end of week 8, sit all 20 knowledge questions in one go. If the disability line applies, sit 10.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Weeks 9 and 10. Language under the real order',
            text: 'Week 9 is 18 questions and a short text. Week 10 is one audio and 10 questions, then three speaking activities. Take the 15-minute break where the page puts it, after the written paper, not in the middle of a thought.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 11. One full run',
            text: 'The whole order, once. The next day, write the three marks you would need: 20, 40 and 70. Circle the part that felt furthest away. That part is the only extra work in the last week.',
            links: [link('Exam procedure', EXAM)]
          },
          {
            name: 'Week 12. The bag, then rest',
            text: 'Candidate card, passport, residence permit or renewal certificate, your own TAXISnet check already done, fee line already chosen. One short review of the circled part. Then rest. A new topic the night before is not on the notice.',
            links: [link('Application procedure 259001', APPLY), link('Citizenship exam portal', PORTAL)]
          }
        ]
      }
    ],
    caution: 'These weeks follow the procedure page. They are not a past paper, and they are not a pass. The page does not give the written paper a length in minutes, so the weeks do not invent one. If the exemption applies to you, stop this list and use the naturalisation page instead.'
  },
  mistakes: {
    title: 'Mistakes that cost the sitting',
    items: [
      {
        title: 'Booking the exam when the exemption already fits',
        text: 'Nine grades, or six secondary grades, at a Greek school or a school on the compulsory Greek programme, or a Greek-language degree, master’s, or doctorate from a Greek university, are the exemptions the naturalisation page states. Read that page before you pay a fee.'
      },
      {
        title: 'Using someone else’s TAXISnet codes',
        text: 'The application page says the application is digital and that you may not sign in with another person’s codes. If the name or date of birth does not match the tax registry, fix it there before you submit. Details you leave wrong get the application cancelled.'
      },
      {
        title: 'Paying the wrong line, or paying too late',
        text: 'The ordinary fee on the application page is 150 euro, code 2158, at least two days before you submit. The 0 euro line is for a first attempt with a citizenship file filed before 31 March 2021 and still pending. The exam procedure page says the sitting procedure itself is provided at no cost, and points at the application for the fee. Read both. Do not invent a third price.'
      },
      {
        title: 'Bringing a phone into the centre',
        text: 'From the door until the exam is over, a phone or another communication device is forbidden. The procedure page says you are excluded if you are found with one. Entry is only with the candidate card, between 7:00 and 8:00.'
      },
      {
        title: 'Treating 70 as enough on its own',
        text: 'The page asks for 20 or more on the knowledge questions, 40 or more on the language, and 70 or more overall. One strong number does not replace the other two.'
      },
      {
        title: 'Assuming you can appeal the result',
        text: 'The exam procedure page says this procedure does not allow an objection or an appeal. The certificate, if you pass, is digital and the page lists its validity as indefinite.'
      }
    ]
  },
  links: {
    intro: 'Each link is a page on the National Registry of Administrative Procedures, or the ministry portal that page names, opened on the date under it.',
    items: [
      link('Exam procedure: Εξετάσεις απόκτησης Πιστοποιητικού Επάρκειας Γνώσεων για Πολιτογράφηση', EXAM),
      link('Application for the PEGP exams, procedure 259001', APPLY),
      link('Naturalisation of foreign nationals of non-Greek origin, including the exemption', NATURALISATION),
      link('Citizenship exam portal (exetaseis-ithageneia.ypes.gr)', PORTAL)
    ]
  },
  faq: [
    {
      q: 'What is the PEGP exam?',
      a: 'It is the exam for the Πιστοποιητικό Επάρκειας Γνώσεων για Πολιτογράφηση, the certificate of knowledge for naturalisation. The Ministry of the Interior runs it with the Ministry of Education. Foreign nationals of non-Greek origin need the certificate before a naturalisation application, unless the naturalisation page exempts them.'
    },
    {
      q: 'What are the papers?',
      a: 'The procedure page lists 20 knowledge questions (4 geography, 4 culture, 6 history, 6 institutions), then 18 language questions and a short composition, then a 15-minute break, then an audio extract with 10 listening questions, then speaking in pairs: three activities, two examiners, marked immediately. It does not state how many minutes the written paper lasts.'
    },
    {
      q: 'What is a pass?',
      a: '20 or more on the knowledge questions, 40 or more on the language, and 70 or more overall. The procedure page lists all three.'
    },
    {
      q: 'How much does it cost?',
      a: 'The exam procedure page says the procedure is provided at no cost, and it points to the application for the fee. The application page says the cost is from 0 to 150 euro. The ordinary fee is 150 euro, e-paravolo code 2158, paid at least two days before you submit. The 0 euro line, same code, is for a first attempt when a citizenship file filed before 31 March 2021 is still pending at a Citizenship Directorate.'
    },
    {
      q: 'Who does not have to take it?',
      a: 'The naturalisation page exempts someone who completed nine grades of primary and secondary school, or six grades of secondary school, at a Greek school or a school on the compulsory Greek programme. It also exempts a graduate of a Greek-language programme of a Greek university, a holder of a master’s from a Greek-language programme of a Greek university, and someone who wrote a doctorate in Greek at a Greek university.'
    },
    {
      q: 'How long is the certificate valid, and can I appeal?',
      a: 'The exam procedure page lists the validity as indefinite. It also says this procedure does not allow an objection or an appeal. The certificate for a successful candidate is digital, on the application site.'
    },
    {
      q: 'Is OpenExam Hub affiliated with the Greek Ministry of the Interior?',
      a: 'No. OpenExam Hub is an independent, free project. It is not affiliated with, endorsed by or sponsored by the Ministry of the Interior or the Ministry of Education. It only links to material they publish.'
    }
  ]
};
