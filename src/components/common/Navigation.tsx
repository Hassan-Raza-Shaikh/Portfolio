import { portfolioData } from '@/lib/portfolioData';

const SECTIONS = [
  { href: '#paper', label: 'Questions' },
  { href: '#work', label: 'Work' },
  { href: '#people', label: 'Teaching' },
  { href: '#posts', label: 'Posts' },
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
