export interface Link {
  label: string;
  url: string;
}

export type FigureId = 'scheduler' | 'radar' | 'extra-data' | 'second-opinion' | 'ledger';

export interface Question {
  id: string;
  /** What the visitor is asked */
  ask: string;
  /** Optional line shown between the question and the options */
  quote?: { text: string; gloss: string };
  options: string[];
  /** Index into options */
  answer: number;
  /** Headline of the answer block */
  result: string;
  body: string[];
  project: string;
  credit: string;
  figure: FigureId;
  links: Link[];
}

export interface WorkItem {
  name: string;
  what: string;
  when: string;
  links: Link[];
}

export interface WorkGroup {
  title: string;
  items: WorkItem[];
}

export interface Shot {
  src: string;
  alt: string;
  name: string;
  caption: string;
  url: string;
}

export interface Role {
  title: string;
  where: string;
  when: string;
  detail: string;
}

export interface Post {
  hook: string;
  about: string;
  url: string;
}

export interface RecordRow {
  label: string;
  value: string;
}

export interface PortfolioData {
  name: string;
  siteUrl: string;
  email: string;
  cv: string;
  linkedin: string;
  github: string;
  questions: Question[];
  shots: Shot[];
  work: WorkGroup[];
  roles: Role[];
  posts: Post[];
  record: RecordRow[];
  skills: RecordRow[];
}
