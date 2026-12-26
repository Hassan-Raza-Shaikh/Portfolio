/** Vercel sets this to "production" only on the live site, so the note never reaches visitors. */
const isLive = process.env.VERCEL_ENV === 'production';

/** Why Hassan started Course Hub, in Hassan's own words */
export default function Start() {
  return (
    <section className={isLive ? 'start' : 'start is-draft'} aria-label="Why I started GIKI Course Hub">
      {!isLive && (
        <p className="start-note">
          Draft: why Course Hub started. These words are from LinkedIn, to keep or replace. This note and the dashed line only
          show in the preview.
        </p>
      )}
      <blockquote>
        <p>
          Wanted to do something for everyone; would always hear people saying - you got the quizzes for this course, the
          content for another course, the past papers of some instructor - wanted to resolve all of that
        </p>
        <footer>Why I started GIKI Course Hub, from my LinkedIn profile</footer>
      </blockquote>
    </section>
  );
}
