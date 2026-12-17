import type { CSSProperties } from 'react';
import founderPortrait from '../../assets/khaled-y-youssef.png';

const founderVideoUrl = '';

function PlayIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 6 9 6-9 6V6Z" /></svg>;
}

const voiceBars = [
  12, 18, 26, 16, 36, 23, 48, 30, 19, 42, 58, 31, 20, 48, 70, 42, 26, 56,
  82, 46, 28, 62, 94, 54, 34, 76, 108, 66, 40, 76, 96, 53, 30, 64, 88, 46,
  24, 52, 74, 42, 22, 46, 62, 34, 18, 38, 54, 28, 14, 30, 42, 20, 12,
];

function VoiceWave() {
  return (
    <svg className="founder-story__wave" viewBox="0 0 780 240" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path className="founder-story__wave-guide" d="M0 120H780" />
      <g className="founder-story__wave-bars">
        {voiceBars.map((height, index) => (
          <rect
            key={`${height}-${index}`}
            className="founder-story__wave-bar"
            x={index * 15 + 4}
            y={120 - height / 2}
            width="5"
            height={height}
            rx="2.5"
            style={{ animationDelay: `${index * -0.07}s` } as CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}

export function FounderStory() {
  const action = founderVideoUrl ? (
    <a className="founder-story__watch" href={founderVideoUrl} target="_blank" rel="noreferrer">
      <span className="founder-story__play"><PlayIcon /></span>
      <span><small>Watch the story</small><strong>From experience to impact</strong></span>
    </a>
  ) : (
    <span className="founder-story__watch is-pending" aria-label="Video link will be added soon">
      <span className="founder-story__play"><PlayIcon /></span>
      <span><small>Watch the story</small><strong>Video link coming soon</strong></span>
    </span>
  );

  return (
    <section className="founder-story" id="founder-story" aria-labelledby="founder-story-title">
      <div className="founder-story__grid">
        <div className="founder-story__copy">
          <span className="founder-story__eyebrow">A MESSAGE FROM EL2</span>
          <h2 id="founder-story-title">We understand the industry.<br /><span>We build what’s next.</span></h2>
          <p>With deep experience across engineering, space communications, and industrial technology, Prof. Khaled Y. Youssef shares the thinking behind EL2 Labs and the connected systems we build.</p>
          {action}
        </div>

        <div className="founder-story__visual">
          <div className="founder-story__visual-label">ENGINEERING / 01</div>
          <div className="founder-story__signal-status"><span className="founder-story__signal-dot" /><span>VIDEO MESSAGE</span><small>READY TO PLAY</small></div>
          <VoiceWave />
          <div className="founder-story__portrait"><img src={founderPortrait} alt="Prof. Khaled Y. Youssef" loading="lazy" decoding="async" /><span className="founder-story__portrait-pulse" /></div>
          <div className="founder-story__identity"><strong>Prof. Khaled Y. Youssef</strong><span>Professor · Head of Space Communications Department<br />Beni-Suef University</span></div>
        </div>
      </div>
    </section>
  );
}
