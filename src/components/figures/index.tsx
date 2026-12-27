import Scribble from '@/components/common/Scribble';
import type { ReactNode } from 'react';
import BubbleRow from '@/components/common/BubbleRow';
import type { FigureId } from '@/types/portfolio';

const FYP_STEPS = ['Form a group', 'Send in the proposal', 'Hand in the report', 'Get a panel', 'Get marked'];

function Steps() {
  return (
    <>
      <ol className="steps">
        {FYP_STEPS.map((step, i) => (
          <li key={step}>
            <Scribble letter={String(i + 1)} turn={[0, 172, 8, 186, -9][i]} />
            {step}
          </li>
        ))}
      </ol>
      <figcaption>The steps the portal takes over from paper.</figcaption>
    </>
  );
}

function ExtraData() {
  const runs = [
    { name: 'Maths model, real problems only', n: 49 },
    { name: 'Maths model, plus 5,624 extra', n: 34 },
    { name: 'General model, real problems only', n: 23 },
    { name: 'General model, plus 5,624 extra', n: 12 },
  ];
  return (
    <>
      <div className="fig-grid">
        {runs.map((r) => (
          <div key={r.name}>
            <p className="fig-count">
              {r.n} <span>of 126</span>
            </p>
            <BubbleRow total={126} filled={r.n} perRow={21} size={10} gap={3} label={`${r.name}: ${r.n} of 126 right`} />
            <p className="fig-label">{r.name}</p>
          </div>
        ))}
      </div>
      <figcaption>Test solutions with the right final answer, after the same amount of training.</figcaption>
    </>
  );
}

function SecondOpinion() {
  return (
    <>
      <BubbleRow total={33} filled={20} perRow={11} size={34} gap={10} label="33 wrong marks, 20 of them flagged" />
      <figcaption>
        Every bubble is a mark on the ten new scripts that didn’t match a separate blind marking, which we had Claude do
        because there was no teacher’s mark sheet. The filled ones were flagged for a person, along with 55 false alarms.
      </figcaption>
    </>
  );
}

function Ledger() {
  return (
    <>
      <blockquote className="ledger-said">
        <p lang="ur-Latn">“Ali ne 500 diye aur Ahmed ne 1200, nahi 1500 ka saman udhaar liya.”</p>
        <footer>Ali paid 500, and Ahmed took goods worth 1200, no, 1500, on credit.</footer>
      </blockquote>
      <table className="ledger">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">What happened</th>
            <th scope="col">Rs</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ali</td>
            <td>Paid back</td>
            <td>500</td>
          </tr>
          <tr>
            <td>Ahmed</td>
            <td>Took goods on credit</td>
            <td>
              <del>1,200</del> 1,500
            </td>
          </tr>
        </tbody>
      </table>
      <figcaption>One sentence, two entries, and the correction is caught.</figcaption>
    </>
  );
}

const FIGURES: Record<FigureId, () => ReactNode> = {
  steps: Steps,
  'extra-data': ExtraData,
  'second-opinion': SecondOpinion,
  ledger: Ledger,
};

export default function Figure({ id }: { id: FigureId }) {
  const Chart = FIGURES[id];
  return (
    <figure className={`figure figure-${id}`}>
      <Chart />
    </figure>
  );
}
