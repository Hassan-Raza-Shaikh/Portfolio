/**
 * The black marks down the edge that a scanner uses to find each row.
 * Here they darken as you scroll, so they double as a progress bar.
 */
export default function TimingTrack() {
  return (
    <div className="track" aria-hidden="true">
      <div className="track-read" />
    </div>
  );
}
