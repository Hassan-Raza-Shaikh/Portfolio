import type { PortfolioData } from '@/types/portfolio';

const GITHUB = 'https://github.com/Hassan-Raza-Shaikh';
const POST = 'https://www.linkedin.com/feed/update/urn:li:';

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

  questions: [
    {
      id: 'q1',
      ask: 'We rebuilt a published AI job scheduler and raced it against simple rules. Which one finished the jobs fastest?',
      options: [
        'The reinforcement learning agent from the paper',
        'The simple rule the paper compared it with',
        'That same rule, with short jobs moved to the front',
      ],
      answer: 2,
      result: 'Two extra lines of logic won.',
      body: [
        'An AI cloud has to decide which job gets a GPU next, and a 2025 IEEE paper trained a reinforcement learning agent to do it. There was no public code, so we rebuilt the simulator and the agent from the text and timed real jobs on a Tesla T4 GPU and a Xeon CPU.',
        'Rebuilt as described, the agent did no better than first come, first served. Moving short jobs to the front of the paper’s own simple rule beat that rule by 5 to 36%.',
      ],
      project: 'RL job scheduler, rebuilt',
      credit: 'Operating Systems project, group of five, Oct to Dec 2026. We’re writing it up as a paper, so the code is still private.',
      figure: 'scheduler',
      links: [],
    },
    {
      id: 'q2',
      ask: 'EU law watches AI models trained with more than 10²⁵ operations. Out of 1,104 notable models, how many can we show are past that line?',
      options: ['26', '148', '522'],
      answer: 0,
      result: '26 are past it, and 556 never said.',
      body: [
        'We turned Epoch AI’s public dataset into a knowledge graph, wrote the EU AI Act’s threshold as logic, and let a reasoner classify every model.',
        'The 556 is the part I find more interesting. Those models don’t report how much compute they used, so the reasoner leaves them as unknown. A spreadsheet filter would have passed them as safe.',
      ],
      project: 'AI Act Radar',
      credit: 'Knowledge Representation project with Hamza Arif, Dec 2026.',
      figure: 'radar',
      links: [{ label: 'Code and report', url: `${GITHUB}/ai-act-radar` }],
    },
    {
      id: 'q3',
      ask: 'I gave a small maths model 5,624 extra worked solutions, every one of them checked. What happened to its accuracy?',
      options: ['It went up', 'It stayed level', 'It went down'],
      answer: 2,
      result: 'It went from 49 right to 34.',
      body: [
        'My first guess was fractions. None of the extra problems had a fraction in the answer, and 37% of the real ones did. So I made a second set that matched the real mix, and that didn’t beat the real problems either.',
        'This is part of my research with Dr. Khurram Jadoon on a tutor that adapts to how each student likes to solve a problem. It’s one training run per setup on a small test set, so I treat it as a strong hint for now.',
      ],
      project: 'Preference learning in education',
      credit: 'Research assistant at GIKI, Jul 2026 to now.',
      figure: 'extra-data',
      links: [{ label: 'Code and full results', url: `${GITHUB}/Preference-Learning-in-Education` }],
    },
    {
      id: 'q4',
      ask: 'Our AI marker got 33 marks wrong on ten handwritten scripts. How many of those did its own second opinion flag?',
      options: ['8', '20', '31'],
      answer: 1,
      result: '20 of the 33, with 55 false alarms.',
      body: [
        'Classify marks handwritten assignments against a rubric, and it runs on one laptop, so nobody’s script goes to a cloud service. A vision-language model proposes each mark, then a small model we trained scores it again. When the two disagree, a person has a look.',
        'On those ten scripts, which we kept aside for testing, the average error was 0.43 marks a part. The person marking still has the last word.',
      ],
      project: 'Classify',
      credit: 'Deep Neural Networks project, team of three, Nov to Dec 2026.',
      figure: 'second-opinion',
      links: [{ label: 'Code and results', url: `${GITHUB}/Assignment-Grader-and-Evaluator` }],
    },
    {
      id: 'q5',
      ask: 'A shopkeeper says this into a phone. What goes on Ahmed’s account?',
      quote: {
        text: 'Ali ne 500 diye aur Ahmed ne 1200, nahi 1500 ka saman udhaar liya.',
        gloss: 'Ali paid 500, and Ahmed took goods worth 1200, no, 1500, on credit.',
      },
      options: ['Rs 1,200', 'Rs 1,500', 'Rs 2,700'],
      answer: 1,
      result: 'Rs 1,500. The first number was a slip.',
      body: [
        'Almost every shop around us runs on udhaar (credit), and most of it lives in a register or in the shopkeeper’s head. With UdhaarOS you send a voice note in Urdu, Roman Urdu or English and it becomes ledger entries. The AI only reads the sentence, and plain code does the sums.',
        'Hamza Arif and I built it at AWSome Build Hackathon 1.0, which I was also helping to organise, and we came 3rd runner-up.',
      ],
      project: 'UdhaarOS',
      credit: 'AWS Student Builder Group GIKI, Dec 2026. All data in the demo is made up.',
      figure: 'ledger',
      links: [
        { label: 'Live demo', url: 'https://32-202-59-136.sslip.io' },
        { label: 'Code', url: `${GITHUB}/awsome-hackathon` },
      ],
    },
  ],

  shots: [
    {
      src: '/work/swapsafe.webp',
      alt: 'SwapSafe listing page. A lifetime Netflix account for Rs 499 is stamped likely scam, with the reasons beside it.',
      name: 'SwapSafe',
      caption: 'Buying a gift card from a stranger online. The money waits in a contract, and AI flags the listings that look like scams.',
      url: 'https://swapsafe-delta.vercel.app',
    },
    {
      src: '/work/udhaaros.webp',
      alt: 'UdhaarOS new entry screen with one large microphone button and the words Dabayein aur bolein, press and speak.',
      name: 'UdhaarOS',
      caption: 'One big button, because the person using it is busy with a customer.',
      url: 'https://32-202-59-136.sslip.io',
    },
    {
      src: '/work/ai-act-radar.webp',
      alt: 'AI Act Radar chart of notable AI models by release date and training compute, with 26 red dots past the EU threshold line.',
      name: 'AI Act Radar',
      caption: 'Notable AI models by how much compute they were trained with, and the EU’s line drawn across.',
      url: `${GITHUB}/ai-act-radar`,
    },
  ],

  work: [
    {
      title: 'Products',
      items: [
        {
          name: 'SwapSafe',
          what: 'Escrow for gift cards and game accounts, with AI flags on scam listings. Built for BASECAMP 2026.',
          when: 'Nov 2026',
          links: [
            { label: 'Live', url: 'https://swapsafe-delta.vercel.app' },
            { label: 'Code', url: `${GITHUB}/swapsafe` },
          ],
        },
        {
          name: 'GIKI FYP Portal',
          what: 'A searchable archive of final-year projects, plus proposals, panels and marking. Team project, being set up with university IT.',
          when: 'Oct 2026 to now',
          links: [],
        },
        {
          name: 'GIKI Indent Portal',
          what: 'The university’s purchase request form as software, with approval queues and revisions nobody can edit later. Team project.',
          when: 'Aug to Sep 2026',
          links: [],
        },
        {
          name: 'GIKI Course Hub',
          what: 'Past papers, notes and slides for every course, in one place. Emaan Swati designed it, I did a lot of the debugging.',
          when: '2025 to 2026',
          links: [{ label: 'Live', url: 'https://www.gikicoursehub.app' }],
        },
        {
          name: 'Sentinel AI',
          what: 'Listens to call audio and warns you when it starts turning into a scam. Whisper, speaker separation and a LangGraph supervisor.',
          when: 'Jul to Aug 2026',
          links: [{ label: 'Code', url: `${GITHUB}/Live-Scam-Calling-Detection` }],
        },
        {
          name: 'Equi-Learn',
          what: 'Turns lecture videos into simpler text and sign language. 4th place at HackGit v2.',
          when: 'Feb 2026',
          links: [
            { label: 'Post', url: 'https://www.linkedin.com/posts/hassan-shaikh-36a744284_im-happy-to-share-this-equi-learn-project-activity-7432462084530991105-LAWr' },
            { label: 'Code', url: `${GITHUB}/HackGitV2` },
          ],
        },
      ],
    },
    {
      title: 'Models and data',
      items: [
        {
          name: 'Heart recordings benchmark',
          what: 'Eight models on 21,837 ECGs from PTB-XL. Stacking them reached 0.9182 macro ROC-AUC, against 0.9079 for the best one alone.',
          when: 'Aug to Sep 2026',
          links: [
            { label: 'Code', url: `${GITHUB}/PTB-XL-ECG-Pipeline` },
            { label: 'Transformer follow-up', url: `${GITHUB}/PTB-XL-ViT-Classifier` },
          ],
        },
        {
          name: 'EduQuery audit',
          what: 'Three prediction models on about 105,000 student records, team of five. I checked them and found two were predicting their own inputs, so we threw those scores out.',
          when: 'Aug to Sep 2026',
          links: [],
        },
        {
          name: 'Policy assistant',
          what: 'Answers questions from nine government education policy documents, and has to cite where each answer came from.',
          when: 'Aug 2026',
          links: [],
        },
        {
          name: 'Heat, solved three ways',
          what: 'The same 2D heat problem solved analytically, with finite elements and with a physics-informed neural network. A 4th-year course I took in 2nd year.',
          when: 'Feb to Apr 2026',
          links: [{ label: 'Code and report', url: `${GITHUB}/ES446` }],
        },
      ],
    },
    {
      title: 'Closer to the machine',
      items: [
        {
          name: 'Resource Tracker',
          what: 'A Mac system monitor I made because Activity Monitor didn’t cut it for me. Swift and SwiftUI.',
          when: 'Jun 2026',
          links: [{ label: 'Code', url: `${GITHUB}/Resource-Tracker` }],
        },
        {
          name: 'Aura',
          what: 'Gives every Mac app its own volume, and records the screen with the sound you actually hear.',
          when: '2026',
          links: [{ label: 'Code', url: `${GITHUB}/Aura-Audio-Mixer` }],
        },
        {
          name: 'RISC-V processor',
          what: 'A single-cycle processor in Verilog.',
          when: '2026',
          links: [{ label: 'Code', url: `${GITHUB}/CE222` }],
        },
        {
          name: 'A very small browser',
          what: 'An HTML parser, DOM tree and command-line browser in C++.',
          when: 'Oct to Dec 2025',
          links: [{ label: 'Code', url: `${GITHUB}/CS221-Project` }],
        },
      ],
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

  posts: [
    {
      hook: 'University is the scariest place to be…',
      about: 'On saying yes to one thing and ending up with a whole platter.',
      url: `${POST}share:7495483517028499456`,
    },
    {
      hook: 'From having no idea what I was getting into to getting 2nd place',
      about: 'AI Battle Arena at FAST-NUCES, where the last round was video generation.',
      url: `${POST}ugcPost:7523677462292135936`,
    },
    {
      hook: 'I made a mistake last year',
      about: 'On racing to 100 online courses, and what I missed while doing it.',
      url: `${POST}share:7473252201700794370`,
    },
    {
      hook: 'This Semester Really Let Me Have it',
      about: 'On what’s left for me to bring when AI can write the code.',
      url: `${POST}share:7471659450748203008`,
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
