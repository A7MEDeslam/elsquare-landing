import { useState, type CSSProperties } from 'react';
import worldMap from '../../assets/world-map.svg';

type Country = 'egypt' | 'saudi' | 'cyprus';

export function ProjectMap() {
  const [selected, setSelected] = useState<Country>('egypt');

  return (
    <section className="project-map-section" id="locations" aria-labelledby="project-map-title">
      <div className="project-map-inner">
        <div className="project-map-heading">
          <span className="section-label">WHERE WE WORK</span>
          <h2 id="project-map-title">Connected across<br /><em>Egypt, Saudi Arabia & Cyprus.</em></h2>
          <p>Projects in Egypt and Saudi Arabia, with a branch in Cyprus.</p>
        </div>

        <div className="project-map-panel">
          <div className="project-map-stage" aria-label="Map showing Egypt, Saudi Arabia, and our Cyprus branch">
            <div className="project-map-scene" style={{ '--map-mask': `url("${worldMap}")` } as CSSProperties}>
              <div className="project-map-art" aria-hidden="true" />
              <svg className="project-map-route" viewBox="0 0 950 620" aria-hidden="true">
                <path className="project-map-route__line" d="M 535 263 Q 552 249 569 278" />
                <path className="project-map-route__line project-map-route__line--cyprus" d="M 528 258 Q 516 247 530 237" />
              </svg>
              <button type="button" className={`project-map-pin project-map-pin--egypt${selected === 'egypt' ? ' is-active' : ''}`} onClick={() => setSelected('egypt')} aria-label="Show projects in Egypt" aria-pressed={selected === 'egypt'}>
                <span className="project-map-pin__dot" /><span className="project-map-pin__label">Egypt</span>
              </button>
              <button type="button" className={`project-map-pin project-map-pin--saudi${selected === 'saudi' ? ' is-active' : ''}`} onClick={() => setSelected('saudi')} aria-label="Show projects in Saudi Arabia" aria-pressed={selected === 'saudi'}>
                <span className="project-map-pin__dot" /><span className="project-map-pin__label">Saudi Arabia</span>
              </button>
              <button type="button" className={`project-map-pin project-map-pin--cyprus${selected === 'cyprus' ? ' is-active' : ''}`} onClick={() => setSelected('cyprus')} aria-label="Cyprus branch" aria-pressed={selected === 'cyprus'}>
                <span className="project-map-pin__dot" /><span className="project-map-pin__label">Cyprus</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
