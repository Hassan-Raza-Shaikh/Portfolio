import { portfolioData } from '@/lib/portfolioData';

const SECTIONS = [
  { href: '#who', label: 'Who for' },
  { href: '#work', label: 'Work' },
  { href: '#teaching', label: 'Teaching' },
  { href: '#record', label: 'Record' },
  { href: '#contact', label: 'Contact' },
];

export default function Navigation() {
  return (
    <header className="site-head">
      <a className="site-name" href="#top">
        Hassan Raza Shaikh
      </a>
      <nav aria-label="Main">
        <ul>
          {SECTIONS.map((s) => (
            <li key={s.href}>
              <a href={s.href}>{s.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="head-cv" href={portfolioData.cv}>
        CV
      </a>
    </header>
  );
}
