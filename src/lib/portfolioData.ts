import type { PortfolioData } from '@/types/portfolio';

const GITHUB = 'https://github.com/Hassan-Raza-Shaikh';
const LIVE = {
  swapsafe: 'https://swapsafe-delta.vercel.app',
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

  reasons: [
    {
      claim: 'I build things you can open right now.',
      proof: 'SwapSafe, UdhaarOS and GIKI Course Hub are all live.',
      links: [
        { label: 'SwapSafe', url: LIVE.swapsafe },
        { label: 'UdhaarOS', url: LIVE.udhaaros },
        { label: 'Course Hub', url: LIVE.courseHub },
      ],
    },
    {
      claim: 'I place in competitions.',
      proof:
        '2nd at AI Battle Arena, where the last round was video generation. 3rd runner-up at AWSome Build Hackathon and 4th at HackGit v2.',
      links: [],
    },
    {
      claim: 'I check my own work.',
      proof:
        'Two of my team’s three models on 105,000 student records turned out to be predicting their own inputs. I found it, and we threw those scores out.',
      links: [],
    },
    {
      claim: 'I’m near the top of my class.',
      proof: '3rd in my AI cohort with a CGPA of 3.64, and on the Dean’s Roll of Honor in all 4 semesters so far.',
      links: [],
    },
    {
      claim: 'I can explain AI to beginners.',
      proof: 'Two lectures for students from non-technical backgrounds, and 100 students over 8 weeks as a boot camp TA.',
      links: [],
    },
    {
      claim: 'I can run the event too.',
      proof: 'I was one of the student heads of IEEE ICET 2026, with 125 presenters, chairs and guests and 28 volunteers.',
      links: [],
    },
  ],

  cases: [
    {
      id: 'udhaaros',
      name: 'UdhaarOS',
      headline: 'A shopkeeper talks, and the ledger gets written.',
      body: [
        'Almost every shop around us runs on udhaar (credit), and most of it lives in a register or in the shopkeeper’s head. With UdhaarOS you send a voice note in Urdu, Roman Urdu or English and it becomes ledger entries. The AI only reads the sentence, and plain code does the sums.',
        'Hamza Arif and I built it at AWSome Build Hackathon 1.0, which I was also helping to organise, and we came 3rd runner-up.',
      ],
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
      id: 'swapsafe',
      name: 'SwapSafe',
      headline: 'A safer way to buy a gift card from a stranger.',
      body: [
        'Gift cards and game accounts get sold in Discord and WhatsApp chats, and one side always has to go first and hope. Here the buyer’s money waits in a smart contract until the code is delivered, and AI flags the listings that look like scams before anyone pays.',
        'If the code turns out to be dead, three random jurors look at the proof and vote.',
      ],
      credit: 'Built for BASECAMP 2026, Nov 2026. The demo runs on test money, so you can try it without a wallet.',
      shot: {
        src: '/work/swapsafe.webp',
        alt: 'SwapSafe listing page. A lifetime Netflix account for Rs 499 is stamped likely scam, with the reasons beside it.',
      },
      links: [
        { label: 'Live demo', url: LIVE.swapsafe },
        { label: 'Code', url: `${GITHUB}/swapsafe` },
      ],
    },
    {
      id: 'classify',
      name: 'Classify',
      headline: 'An AI marker that gets a second opinion.',
      body: [
        'Classify marks handwritten assignments against a rubric, and it runs on one laptop, so nobody’s script goes to a cloud service. One model proposes each mark, then a small model we trained scores it again. When the two disagree, a person has a look.',
        'On ten scripts we kept aside, the second opinion caught 20 of the 33 marks the first model got wrong, with 55 false alarms. The average error was 0.43 marks a part, and the person marking still has the last word.',
      ],
      credit: 'Deep Neural Networks project, team of three, Nov to Dec 2026.',
      figure: 'second-opinion',
      links: [{ label: 'Code and results', url: `${GITHUB}/Assignment-Grader-and-Evaluator` }],
    },
    {
      id: 'radar',
      name: 'AI Act Radar',
      headline: '26 AI models are past the EU’s line, and 556 never said.',
      body: [
        'EU law watches AI models trained with more than 10²⁵ operations. We turned Epoch AI’s public dataset of 1,104 notable models into a knowledge graph, wrote that threshold as logic, and let a reasoner classify every one.',
        'The 556 is the part I find more interesting. Those models don’t report how much compute they used, so the reasoner leaves them as unknown. A spreadsheet filter would have passed them as safe.',
      ],
      credit: 'Knowledge Representation project with Hamza Arif, Dec 2026.',
      figure: 'radar',
      links: [{ label: 'Code and report', url: `${GITHUB}/ai-act-radar` }],
    },
    {
      id: 'scheduler',
      name: 'RL job scheduler, rebuilt',
      headline: 'We rebuilt a published AI scheduler, and two extra lines of logic beat it.',
      body: [
        'An AI cloud has to decide which job gets a GPU next, and a 2025 IEEE paper trained a reinforcement learning agent to do it. There was no public code, so we rebuilt the simulator and the agent from the text and timed real jobs on a Tesla T4 GPU and a Xeon CPU.',
        'Rebuilt as described, the agent did no better than first come, first served. Moving short jobs to the front of the paper’s own simple rule beat that rule by 5 to 36%.',
      ],
      credit: 'Operating Systems project, group of five, Oct to Dec 2026. We’re writing it up as a paper, so the code is still private.',
      figure: 'scheduler',
      links: [],
    },
    {
      id: 'extra-data',
      name: 'Preference learning in education',
      headline: 'More training data made my maths model worse.',
      body: [
        'I gave it 5,624 extra worked solutions, every one of them checked, and it went from 49 right to 34. My first guess was fractions. None of the extra problems had a fraction in the answer, and 37% of the real ones did. So I made a second set that matched the real mix, and that didn’t beat the real problems either.',
        'This is part of my research with Dr. Khurram Jadoon on a tutor that adapts to how each student likes to solve a problem. It’s one training run per setup on a small test set, so I treat it as a strong hint for now.',
      ],
      credit: 'Research assistant at GIKI, Jul 2026 to now.',
      figure: 'extra-data',
      links: [{ label: 'Code and full results', url: `${GITHUB}/Preference-Learning-in-Education` }],
    },
  ],

  work: [
    {
      title: 'Products',
      items: [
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
          links: [{ label: 'Live', url: LIVE.courseHub }],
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
