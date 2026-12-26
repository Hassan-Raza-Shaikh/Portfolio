import NameGrid from '@/components/common/NameGrid';
import { portfolioData } from '@/lib/portfolioData';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-sheet">
        <NameGrid name={portfolioData.name} animate />
      </div>
      <div className="hero-text">
        <h1>
          <span className="sr-only">{portfolioData.name}. </span>
          I build for whoever’s stuck next to me.
        </h1>
        <p>
          I’m Hassan, a third-year AI student at GIK Institute in Pakistan. My classmates kept asking around for past
          papers. Final-year projects were being run on paper. Somebody always had a stack of handwriting to mark. So my
          friends and I built something for each of them.
        </p>
        <p>
          AI can write a lot of the app these days. Somebody still has to notice who’s stuck, and check that the thing
          really works for them. That’s the part I care about.
        </p>
        <div className="actions">
          <a className="btn btn-solid" href="#work">
            See what we built
          </a>
          <a className="btn" href={portfolioData.cv}>
            Download my CV
          </a>
        </div>
      </div>
    </section>
  );
}
