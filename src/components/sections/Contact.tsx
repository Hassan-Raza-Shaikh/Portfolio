import SignSheet from '@/components/common/SignSheet';
import { portfolioData } from '@/lib/portfolioData';

export default function Contact() {
  const { email, linkedin, github, cv } = portfolioData;
  return (
    <footer className="contact" id="contact">
      <div>
        <h2>Got a problem for me?</h2>
        <p>An internship, a research idea or something you want built. I go looking for them anyway.</p>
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
