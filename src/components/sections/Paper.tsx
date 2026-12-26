import QuestionCard from './QuestionCard';
import Figure from '@/components/figures';
import Score from './Score';
import { portfolioData } from '@/lib/portfolioData';

export default function Paper() {
  return (
    <section className="paper" id="paper" aria-label="Five questions about my work">
      {portfolioData.questions.map((q, i) => (
        <QuestionCard key={q.id} question={q} number={i + 1} figure={<Figure id={q.figure} />} />
      ))}
      <Score />
    </section>
  );
}
