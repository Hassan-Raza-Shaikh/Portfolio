import SignSheet from '@/components/common/SignSheet';
import { portfolioData } from '@/lib/portfolioData';

export default function Contact() {
  const { email, linkedin, github, cv } = portfolioData;
  return (
    <footer className="contact" id="contact">
      <div>
        <h2>What are you stuck on?</h2>
        <p>Tell me about it, or about an internship or a research idea.</p>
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
      </div>
      <SignSheet email={email} />
    </footer>
  );
}
