/**
 * Visible copy for the home, about and funding pages. English is the source.
 * Locale overlays replace these strings; they do not carry a second copy of any figure.
 */

export const HOME = {
  eyebrow: 'Free study plans · TEF Canada · TCF · IELTS · TOEFL · CELPIP · Goethe · DELE',
  h1Before: 'Prepare for your language exam',
  h1Em: 'without',
  h1After: 'paying for a course.',
  lead: 'OpenExam Hub started at our kitchen table, while my wife was preparing for her language certification exams. It turns the free material that exam bodies already publish into a calm, day-by-day plan.',
  cta: 'Build my free plan',
  seeHow: 'See how it works',
  heroAltDesk: 'Screenshot of a 30-day TCF B2 plan in OpenExam Hub: three official resources with verified links, and a checklist with a progress coach.',
  heroAltPhone: 'Screenshot of the plan builder on a phone: pick your exam, target level and days until the exam.',
  freeLine: 'Free. Create a free account to generate your plan. Open source (MIT).',
  learnersFirst: 'Be one of the first learners.',
  learnersJoin: 'Join {count} learners.',
  howEyebrow: 'See how it works',
  howTitle: 'Three choices, then a plan you can actually follow.',
  howLead: 'A 75-second walkthrough, from creating a free account to building a plan.',
  videoLabel: 'OpenExam Hub demo: signing up and building a TEF Canada plan',
  captions: 'English captions are available in the player. Background music: “Everyone is so alive” by Loyalty Freak Music, released under CC0 1.0.',
  steps: [
    {
      title: 'Tell it about your exam',
      body: 'Choose TEF Canada, TCF, IELTS, TOEFL, CELPIP, Goethe or DELE, the level you’re aiming for (A1 to C2) and how many days you have. Not sure of your level? There’s a short placement check.'
    },
    {
      title: 'Get a day-by-day plan',
      body: 'You get phases and daily tasks, each pointing to a free page from an official source. Every link is checked automatically, and its status is shown right next to it.'
    },
    {
      title: 'Tick things off, adjust as you go',
      body: 'Ticks are saved as you go. If you fall behind, the progress coach re-paces the rest of the plan. You can also export your plan as Markdown or JSON.'
    }
  ],
  examsEyebrow: 'Exams and sources',
  examsTitle: 'TEF Canada, TCF, IELTS, TOEFL, CELPIP, Goethe and DELE. Only official, free sources.',
  examsLead: 'These are the organisations whose free pages are in our library today. We link; we never copy. Plans can only point to websites on an allowlist, and links are re-checked every night.',
  guidesTitle: 'Free exam guides',
  guidesLead: 'Format, timings, scoring and the free official practice material for each exam, all in one place.',
  guideSuffix: 'guide',
  allGuides: 'All exam guides',
  independent: 'OpenExam Hub is independent. We are not affiliated with, endorsed by or sponsored by any of these organisations. Their names are used only to tell you where a link leads.',
  newTab: '(opens the official site in a new tab)',
  faqEyebrow: 'Questions',
  faqTitle: 'Common questions',
  faqAll: 'Read all the questions and answers',
  ctaTitle: 'Your exam date is set. Make the weeks before it calmer.',
  ctaLead: 'Three choices and you have a plan. Free. Create a free account to generate yours — no card needed.'
};

export const ABOUT = {
  title: 'About OpenExam Hub',
  eyebrow: 'The project',
  intro: 'I built this so anyone can prepare for a language exam with the free official material that already exists, put in an order you can follow.',
  whyEyebrow: 'Why I built it',
  whyTitle: 'The day is short.',
  p1: 'I help many people with immigration procedures. Most of the questions that come up are the same: I don’t have time, I want to prepare for the test, teachers ask a lot of money, I’m not even sure they can help me, and the material out there is a lot.',
  p2: 'Real preparation is sitting down and doing tests and exercises, and filling your gaps in grammar. I did the TCF and IELTS myself and had the same issue. There was so much material out there. When I was 18 or 19, even five euros could be a very high price for me.',
  p3: 'People around the world might not be able to pay for services. I wanted to make something available to everyone that uses the free official material that already exists, but organized, so you don’t waste time. The day is short, and if you spend it figuring out which material to study, you lose the time you were going to give to studying.',
  watchEyebrow: 'Keeping an eye on the sources',
  watchTitle: 'Someone has to keep watching.',
  watchBody: 'As someone who helps people through immigration procedures, I find it hard when people ask me for materials. Official exam materials and requirements change all the time, and someone has to keep watching for those changes. It is like a bus timetable that keeps being updated: if nobody checks it, you wait at the wrong time. OpenExam Hub does that watching. We keep checking official sources, so the links and the materials stay current. Each guide and study plan shows the date we last checked.',
  whoEyebrow: 'Who it’s for',
  whoTitle: 'Anyone preparing, and the people who help them.',
  whoBody: 'It’s for you if you are preparing for a language exam and you would rather spend the day on the work itself. It’s also for me, and for other immigration helpers, advisers, officers, bureaus and staff who prepare candidates and clients for a language exam tied to immigration.',
  helpersEyebrow: 'For immigration helpers and advisers',
  helpersTitle: 'Send a client a plan, instead of a pile of links.',
  helpersBody: 'If you prepare candidates or clients, you can send them a free, up-to-date plan instead of collecting the materials yourself. Read the {guides}, or {plan} with their exam and their date.',
  helpersGuides: 'exam guides',
  helpersPlan: 'Create my free plan',
  role: 'Founder of OpenExam Hub · {write}',
  roleWrite: 'write to me',
  peekEyebrow: 'How it works',
  peekTitle: 'Free official materials, organized into day-by-day plans.',
  peekBody: 'You pick the exam, the level and the date. The plan points to free pages the exam bodies already publish. It does not copy those pages. In the library, each resource shows where it comes from and the date its link was last checked.',
  peekCta: 'Create my free plan',
  peekAlt: 'Screenshot of the OpenExam Hub library for TCF: France Éducation international, TV5Monde and RFI, each marked ‘official domain, link checked, reachable’ with the date of the last check.',
  aiEyebrow: 'A general chatbot',
  aiTitle: 'Why not just ask an AI chatbot?',
  ai1: 'I think AI should help with things like this. When I asked general chatbots, ChatGPT, Gemini and Claude, to help prepare for the TCF, I couldn’t be sure the practice matched what the real exam contains. In a long conversation their quality drops, and they start making mistakes.',
  ai2: 'I noticed this many times while helping my wife prepare for her exam, whatever approach we tried. A chatbot isn’t built for this one job. Preparing with one is like asking a friendly stranger for directions when what you need is a map of the exact route. Even when it finds material, you still have to log everything in spreadsheets, and you lose time tracking your progress.',
  ai3: 'OpenExam Hub is built only for this: official material, a structured plan, and your progress kept on that plan.',
  isntEyebrow: 'What it isn’t',
  isntTitle: 'Not a course, and not an exam body.',
  isntBody: 'OpenExam Hub is not affiliated with any exam body. It does not register you, it does not teach a class, and it does not promise a result. Exam names are here only so you know what a plan is for.',
  codeEyebrow: 'Why it’s free',
  codeTitle: 'MIT licence, fiscally hosted by Open Source Europe.',
  codeBody: 'The code is public on GitHub under the MIT licence. OpenExam Hub is fiscally hosted by Open Source Europe. A free account is how you save a plan. There is no paywall.',
  contactEyebrow: 'Contact',
  contactTitle: 'Write to me.',
  moreTitle: 'More to read',
  moreBody: 'Questions about what OpenExam Hub costs, which exams it covers, and how plans are made are answered on the {faq}. Guides on exam scores, fees and requirements are on the {blog}.',
  moreFaq: 'FAQ',
  moreBlog: 'blog'
};

export const CONTACT = {
  title: 'Contact',
  eyebrow: 'Write to me',
  intro: 'I read these notes myself. OpenExam Hub does not register candidates and it does not award results. Use the form, or the addresses under it if you would rather write from your own mail.',
  formTitle: 'Send a message',
  formLead: 'Tell me what you need. A page address helps if something on the site looks wrong.',
  nameLabel: 'Your name',
  emailLabel: 'Your email',
  topicLabel: 'What is this about?',
  topicPlaceholder: 'Choose one',
  topicGeneral: 'A general note',
  topicSupport: 'Help with the planner',
  topicPartnership: 'A partnership',
  topicLegal: 'Something legal',
  messageLabel: 'Message',
  submit: 'Send message',
  sending: 'Sending…',
  successTitle: 'Got it. Thank you.',
  successBody: 'Your message is with me. I will reply to the email you wrote above.',
  errorSend: 'That did not go through. Please try again, or use one of the addresses below.',
  errorName: 'Please add your name.',
  errorEmail: 'That email does not look right.',
  errorTopic: 'Please choose a topic.',
  errorMessage: 'Please write a short message.',
  errorTurnstile: 'Please confirm you are a person, then send it again.',
  errorRate: 'That is a lot of notes in a short time. Wait a little, then try again, or use the addresses below.',
  privacy: 'I use your message only to reply to you. I do not add you to a mailing list.',
  humanCheck: 'Check that you are a person',
  noscript: 'This form needs JavaScript. The addresses below work without it.',
  fallbackTitle: 'Or write from your own mail',
  fallbackBody: 'If the form does not work, these addresses still reach me. Please say who you are and what you need.',
  issuesTitle: 'Corrections and bugs',
  issuesBody: 'A wrong date, a broken official link, or a bug in the planner can also go on the public issue list. Include the page address and what you expected to see.',
  issuesLink: 'Open an issue on GitHub'
};

export const FUNDING = {
  title: 'How the lights stay on',
  eyebrow: 'Funding and ads',
  intro: 'Free forever. Funded openly by donations and a few dashboard ads, which go away once the next 5 years are covered.',
  h2: 'How OpenExam Hub is funded',
  body: 'The expensive part of exam prep is usually the course, not the content. We skip the course. What’s left is hosting and AI calls for writing plans. Ads appear only on the study dashboard, never on the landing page. Earnings from ads and donations, and the project’s expenses, are published so anyone can see what we take in and what we spend.',
  promises: [
    ['No paywall', 'Every feature is free, forever. There is no premium tier waiting behind it.'],
    ['Open books', 'Every euro from donations and dashboard ads, and every recorded expense, is shown publicly, so you can see exactly how the site is paid for.'],
    ['No selling data', 'We don’t sell or rent personal data, and never will.']
  ],
  more: 'Questions about cost, accounts and ads are also on the {faq}. For exam scores, fees and requirements, see the {blog}.',
  moreFaq: 'FAQ',
  moreBlog: 'blog',
  planner: 'The live totals are also on the Transparency tab inside the {planner} (free account).',
  plannerLink: 'planner'
};
