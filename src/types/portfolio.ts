export interface Link {
  label: string;
  url: string;
}

export type FigureId = 'scheduler' | 'radar' | 'extra-data' | 'second-opinion' | 'ledger';

/** One filled-in option under "Why should you notice me?" */
export interface Reason {
  claim: string;
  proof: string;
  links: Link[];
}

export interface Shot {
  src: string;
  alt: string;
}

/** A project shown in full, with its result as the headline */
export interface Case {
  id: string;
  name: string;
  headline: string;
  body: string[];
  credit: string;
  shot?: Shot;
  figure?: FigureId;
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

export interface Role {
  title: string;
  where: string;
  when: string;
  detail: string;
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
  reasons: Reason[];
  cases: Case[];
  work: WorkGroup[];
  roles: Role[];
  record: RecordRow[];
  skills: RecordRow[];
}
