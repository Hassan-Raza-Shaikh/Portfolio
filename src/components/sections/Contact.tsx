import { portfolioData } from '@/lib/portfolioData';

export default function Contact() {
  const { email, linkedin, github, cv } = portfolioData;
  return (
    <footer className="contact" id="contact">
      <h2>Found a mistake? Tell me.</h2>
      <p>Or tell me about an internship, a research idea or something you want built.</p>
      <a className="contact-email" href={`mailto:${email}`}>
        {email}
      </a>
      <ul className="contact-links">
        <li>
          <a href={linkedin}>LinkedIn</a>
        </li>
        <li>
          <a href={github}>GitHub</a>
        </li>
        <li>
          <a href={cv}>Download my CV (PDF)</a>
        </li>
      </ul>
    </footer>
  );
}
