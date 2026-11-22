import { useEffect, useRef, useState } from 'react';
import eipicoLogo from '../../assets/eipico-logo.png';
import eipicoFactory from '../../assets/eipico-factory.png';
import eipicoDashboard from '../../assets/eipico-dashboard-preview.png';
import taqaFacility from '../../assets/taqa-facility.png';
import taqaLogo from '../../assets/partners/taqa-petroleum-logo.png';
import taqaDashboard from '../../assets/taqa-dashboard-reference.png';

type Project = {
  id: string;
  number: string;
  sector: string;
  logo: string;
  logoAlt: string;
  name: string;
  title: string;
  description: string;
  stats: Array<[string, string]>;
  tags: string[];
  visual: 'factory' | 'scada';
};

const projects: Project[] = [
  {
    id: 'eipico', number: '01 / 03', sector: 'MEDICAL MANUFACTURING', logo: eipicoLogo, logoAlt: 'EIPICO', name: 'EIPICO',
    title: 'Real-time visibility for production.',
    description: 'IoT sensors, a central dashboard, and operational alerts give production teams a clearer view across their manufacturing environment.',
    stats: [['IoT', 'connected sensing'], ['SCADA', 'operational visibility'], ['UI', 'decision support']],
    tags: ['IoT Monitoring', 'Dashboard', 'Alerts'], visual: 'factory',
  },
  {
    id: 'taqa', number: '02 / 03', sector: 'ENERGY & GAS OPERATIONS', logo: taqaLogo, logoAlt: 'TAQA Petroleum', name: 'TAQA',
    title: 'Monitoring gas consumption.',
    description: 'Connected sensors and a centralized monitoring dashboard help teams track performance and identify operational issues earlier.',
    stats: [['IoT', 'connected sensing'], ['SCADA', 'process visibility'], ['Alerts', 'faster response']],
    tags: ['Gas Monitoring', 'Performance', 'Operational Alerts'], visual: 'scada',
  },
];

export function CaseStudies() {
  const [activeProjectId, setActiveProjectId] = useState('eipico');
  const touchStartX = useRef<number | null>(null);
  const activeProject = projects.find((project) => project.id === activeProjectId) ?? projects[0];

  const moveProject = (direction: 1 | -1) => {
    const currentIndex = projects.findIndex((project) => project.id === activeProjectId);
    setActiveProjectId(projects[(currentIndex + direction + projects.length) % projects.length].id);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveProjectId((currentId) => {
        const currentIndex = projects.findIndex((project) => project.id === currentId);
        return projects[(currentIndex + 1) % projects.length].id;
      });
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="case-studies-section" id="projects" aria-labelledby="case-studies-title">
      <div className="case-studies-inner">
        <div className="case-studies-heading">
          <div>
            <span className="section-label">OUR WORK</span>
            <h2 id="case-studies-title">Our work.</h2>
          </div>
          <p>Real systems, connected operations, and clearer decisions for teams working at scale.</p>
        </div>

        <div className="case-study-dots" aria-label="Select a project">
          {projects.map((project) => <button key={project.id} className={`case-study-dot${project.id === activeProject.id ? ' is-active' : ''}`} type="button" aria-label={`Show ${project.name} project`} aria-current={project.id === activeProject.id ? 'true' : undefined} onClick={() => setActiveProjectId(project.id)} />)}
        </div>

        <article
          className="case-study-feature"
          aria-roledescription="carousel"
          onTouchStart={(event) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const distance = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
            if (Math.abs(distance) > 48) moveProject(distance < 0 ? 1 : -1);
            touchStartX.current = null;
          }}
        >
          <div className="case-study-feature__visual">
            {activeProject.visual === 'factory' ? <div className="case-study-gallery"><figure className="case-study-gallery__factory"><img src={eipicoFactory} alt="Pharmaceutical manufacturing line" /><figcaption>Manufacturing environment · illustrative image</figcaption></figure><figure className="case-study-gallery__dashboard"><img src={eipicoDashboard} alt="Illustrative industrial operations dashboard preview" /><figcaption>Dashboard preview · sample data</figcaption></figure></div> : <div className="case-study-gallery"><figure className="case-study-gallery__factory case-study-gallery__factory--facility"><img src={taqaFacility} alt="Illustrative industrial gas processing facility" /><figcaption>Gas processing facility · illustrative image</figcaption></figure><figure className="case-study-gallery__dashboard case-study-gallery__dashboard--taqa"><img src={taqaDashboard} alt="Illustrative TAQA gas volume dashboard preview" /><figcaption>Dashboard reference · sample data</figcaption></figure></div>}
          </div>
          <div className="case-study-feature__content">
            <div className="case-study-feature__meta"><span>{activeProject.number}</span><span>{activeProject.sector}</span></div>
            <div className="case-study-feature__brand"><img src={activeProject.logo} alt={activeProject.logoAlt} /><span>{activeProject.name}</span></div>
            <h3>{activeProject.title}</h3>
            <p>{activeProject.description}</p>
            <div className="case-study-feature__stats">{activeProject.stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
            <div className="case-study-feature__tags">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <button className="case-study-feature__cta" type="button">View case study <span>↗</span></button>
          </div>
        </article>
      </div>
    </section>
  );
}
