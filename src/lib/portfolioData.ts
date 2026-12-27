import type { PortfolioData } from '@/types/portfolio';

const GITHUB = 'https://github.com/Hassan-Raza-Shaikh';
const LIVE = {
  udhaaros: 'https://32-202-59-136.sslip.io',
  courseHub: 'https://www.gikicoursehub.app',
};

/**
 * Every number on the site lives here. Before changing one, check it against the
 * results file or README of the project it belongs to.
 */
export const portfolioData: PortfolioData = {
  name: 'Hassan Raza Shaikh',
  siteUrl: 'https://hassan-portfolio-gold.vercel.app',
  email: 'hassan.raza.shaikh.hrs@gmail.com',
  cv: '/Hassan-Raza-Shaikh-CV.pdf',
  linkedin: 'https://www.linkedin.com/in/hassan-shaikh-36a744284/',
  github: GITHUB,

  people: [
    { who: 'Classmates hunting for past papers', project: 'GIKI Course Hub', href: '#course-hub' },
    { who: 'Whoever has to mark a stack of handwriting', project: 'Classify', href: '#classify' },
    { who: 'Final-year groups doing it all on paper', project: 'GIKI FYP Portal', href: '#fyp-portal' },
    { who: 'Shopkeepers with a full notebook', project: 'UdhaarOS', href: '#udhaaros' },
    { who: 'Students who need it explained another way', project: 'Maths tutor research', href: '#maths-tutor' },
  ],

  cases: [
    {
      id: 'course-hub',
      name: 'GIKI Course Hub',
      headline: 'Every GIKI course in one place, filled by the students taking it.',
      stuck: 'Students who had to ask around for quizzes, slides and past papers, one course at a time.',
      did: 'Emaan Swati and I built a site where anyone can upload what they have and everyone else can find it by course. Emaan designed the layout and most of what you see, and I did the debugging.',
      wrong:
        'It sat as an idea for a year and never got made. Then our databases course gave us a deadline, and it took 2 months. Every fix seemed to mess up some other small thing, so I’m still working on it.',
      credit: 'Live since May 2026.',
      shot: {
        src: '/work/course-hub.webp',
        alt: 'GIKI Course Hub’s course list, with a banner that says finals start in 2 days and asks students to upload their notes.',
        caption: 'The site counts 1,054 materials across 1,174 courses (26 Dec 2026).',
      },
      links: [{ label: 'Open Course Hub', url: LIVE.courseHub }],
    },
    {
      id: 'classify',
      name: 'Classify',
      headline: 'It marks the handwriting, then tells you where to double-check.',
      stuck: 'Anyone with a stack of handwritten scripts to mark. I grade for a course, so that’s me too.',
      did: 'Rabia Ashraf, Emaan Swati and I built an app that reads each page, marks it against the rubric and quotes the student’s own line as the reason. A second model we trained scores it again, and where the two disagree a person has a look. It runs on one laptop, so no script goes to a cloud service.',
      wrong:
        'It was fine on the scripts we made up. On the first six real ones it read page 1, lost most of the rest, and came out 19 marks out of 79 below the teacher on average. After the fixes it was still 8 out of 100 too low on ten new ones, so it only suggests and a person decides. We also tried having it learn from corrections. That made it worse, so we hid the button.',
      credit: 'Deep Neural Networks project, Nov to Dec 2026.',
      figure: 'second-opinion',
      links: [{ label: 'Code and results', url: `${GITHUB}/Assignment-Grader-and-Evaluator` }],
    },
    {
      id: 'fyp-portal',
      name: 'GIKI FYP Portal',
      headline: 'Getting final-year projects off paper.',
      stuck: 'Final-year groups, supervisors and coordinators. Registering a group, handing in reports, setting panels and marking were all done by hand and on paper.',
      did: 'My team and I built one portal for all of it, with a searchable archive of past projects. It runs on the university’s own server.',
      wrong:
        'Once it was on the server, we loaded the real archive into our own copy and tried to break it. We found things to fix, and wrote tests so they stay fixed.',
      credit: 'Team project, Oct 2026 to now. The code is private.',
      figure: 'steps',
      links: [],
    },
    {
      id: 'udhaaros',
      name: 'UdhaarOS',
      headline: 'A shopkeeper talks, and the ledger gets written.',
      stuck: 'Small shops that run on udhaar (credit) and write it in a notebook, in a hurry, with a customer waiting.',
      did: 'Hamza Arif and I built a ledger you talk to in Urdu, Roman Urdu or English. The AI only reads the sentence, and plain code does the sums. It came 3rd runner-up at AWSome Build Hackathon 1.0, which I was also helping to organise.',
      wrong:
        'Our first screens had charts and glows, which are no use when someone’s waiting at the counter. We cut it down to one big microphone and had it speak the entry back. English also came out garbled at first, because we had it always listening for Urdu.',
      credit: 'Dec 2026. All data in the demo is made up.',
      shot: {
        src: '/work/udhaaros.webp',
        alt: 'UdhaarOS new entry screen with one large microphone button and the words Dabayein aur bolein, press and speak.',
      },
      figure: 'ledger',
      links: [
        { label: 'Live demo', url: LIVE.udhaaros },
        { label: 'Code', url: `${GITHUB}/awsome-hackathon` },
      ],
    },
    {
      id: 'maths-tutor',
      name: 'Maths tutor research',
      headline: 'More training data made my maths model worse.',
      stuck: 'Students who get taught one way when another would suit them better.',
      did: 'With Dr. Khurram Jadoon, I’m building a tutor that picks the explanation to fit the student. A maths engine checks every solution before anyone sees it.',
      wrong:
        'I gave a small model 5,624 extra worked solutions, every one of them checked, and it went from 49 right to 34. I thought it was the missing fractions, so I made a second set to match, and that didn’t help either. Later a simulation result looked good and then didn’t repeat on a fresh run, so I took it back.',
      credit: 'Research assistant at GIKI, Jul 2026 to now. One training run per setup on a small test set, so I treat it as a strong hint.',
      figure: 'extra-data',
      links: [{ label: 'Code and full results', url: `${GITHUB}/Preference-Learning-in-Education` }],
    },
  ],

  roles: [
    {
      title: 'Head Organiser',
      where: 'IEEE ICET 2026, GIKI',
      when: 'Sep to Nov 2026',
      detail:
        'One of the student heads of a two-day international conference. About 160 accepted papers to collect fees for, 125 presenters, chairs and guests to get through the gate, and 28 volunteers.',
    },
    {
      title: 'Teaching Assistant',
      where: 'AI Boot Camp, GIKI',
      when: 'Jul to Aug 2026',
      detail:
        '100 students over 8 weeks, from Python basics to agentic AI. Two of the projects I supported came 2nd and 3rd at the final showcase.',
    },
    {
      title: 'Guest Lecturer',
      where: 'CS101 Computing and AI, GIKI',
      when: 'Fall 2026',
      detail: 'Two 50-minute introductions to AI for students from non-technical backgrounds, and the assignment that came after.',
    },
    {
      title: 'Teaching Assistant',
      where: 'AI341 Deep Neural Networks, GIKI',
      when: 'Fall 2026',
      detail: 'Wrote the first assignment and grade the submissions.',
    },
    {
      title: 'Events and Operations Lead',
      where: 'AWS Student Builder Group, GIKI',
      when: 'Jul 2026 to now',
      detail: 'Helped organise AWSome Build Hackathon 1.0.',
    },
    {
      title: 'Core Team',
      where: 'Google Developer Groups on Campus, GIKI',
      when: 'Nov 2025 to now',
      detail: 'Led the prompt engineering workshop and helped organise HackGit v2.',
    },
  ],

  record: [
    { label: 'Degree', value: 'BS Artificial Intelligence, GIK Institute, Topi, Pakistan. Sep 2024 to Jun 2028.' },
    { label: 'Standing', value: 'CGPA 3.64, 3rd in the AI cohort, Dean’s Roll of Honor in all 4 semesters so far.' },
    { label: 'Admission', value: '46th out of about 1,600 applicants.' },
    {
      label: 'Placed',
      value: '2nd at AI Battle Arena, FAST-NUCES (2026). 3rd runner-up at AWSome Build Hackathon 1.0 (2026). 4th at HackGit v2 (2026).',
    },
    {
      label: 'Certificates',
      value:
        'Mathematics for Machine Learning, Imperial College London. Linear Algebra, Johns Hopkins. Generative AI Applications, AWS. People Management Essentials, Google.',
    },
    { label: 'Speaks', value: 'English, Urdu and Sindhi.' },
  ],

  skills: [
    { label: 'Languages', value: 'Python, C++, SQL, TypeScript, Swift, Verilog, LaTeX' },
    { label: 'Training models', value: 'PyTorch, TensorFlow, scikit-learn, XGBoost, MLX, LoRA, SFT and DPO' },
    { label: 'Working with LLMs', value: 'LangGraph, RAG, Ollama, Whisper, Amazon Bedrock, Gemini' },
    { label: 'Data', value: 'Pandas, NumPy, SciPy, MLflow, Optuna, SHAP, Docker, Pytest' },
    { label: 'Web', value: 'Next.js, React, FastAPI, Flask, PostgreSQL, Prisma, Firebase, AWS, Vercel' },
  ],
};
