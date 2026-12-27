export interface Link {
  label: string;
  url: string;
}

export type FigureId = 'steps' | 'extra-data' | 'second-opinion' | 'ledger';

/** Someone who was stuck, and the project that came out of it */
export interface Person {
  who: string;
  project: string;
  href: string;
}

export interface Shot {
  src: string;
  alt: string;
  caption?: string;
}

/** A project told as who it was for, what we did and what went wrong */
export interface Case {
  id: string;
  name: string;
  headline: string;
  stuck: string;
  did: string;
  wrong: string;
  credit: string;
  shot?: Shot;
  figure?: FigureId;
  links: Link[];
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
  people: Person[];
  cases: Case[];
  roles: Role[];
  record: RecordRow[];
  skills: RecordRow[];
}
