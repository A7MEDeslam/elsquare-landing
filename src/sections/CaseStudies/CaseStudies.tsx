import gasImage from '../../assets/industry-gas-cng.png';
import pharmaImage from '../../assets/industry-pharma.png';
import foodImage from '../../assets/industry-food.png';
import energyImage from '../../assets/industry-energy.png';

const industries = [
  {
    name: 'Gas & Fuel', image: gasImage, alt: 'Illustration of CNG refueling with a worker, dispenser and car',
    description: 'Track dispensing, consumption, and station operations.',
    signal: 'DISPENSER ACTIVITY', value: 'Live', detail: 'Flow · Volume · Sales', tone: 'cyan',
  },
  {
    name: 'Pharmaceuticals', image: pharmaImage, alt: 'Illustration of an operator monitoring a pharmaceutical packaging line',
    description: 'See production status and respond to equipment alerts.',
    signal: 'PRODUCTION LINE', value: 'Online', detail: 'Machines · Alerts', tone: 'violet',
  },
  {
    name: 'Food Manufacturing', image: foodImage, alt: 'Illustration of a food mixing and packaging line',
    description: 'Follow batches, processes, and packaging lines.',
    signal: 'BATCH STATUS', value: 'Running', detail: 'Mixing · Packaging', tone: 'amber',
  },
  {
    name: 'Energy', image: energyImage, alt: 'Illustration of an engineer inspecting industrial electrical equipment',
    description: 'Monitor usage, equipment health, and energy trends.',
    signal: 'ENERGY MONITOR', value: 'Live', detail: 'Usage · Trends', tone: 'mint',
  },
];

export function CaseStudies() {
  return (
    <section className="case-studies-section industry-section" id="projects" aria-labelledby="case-studies-title">
      <div className="case-studies-inner">
        <div className="case-studies-heading">
          <div>
            <span className="section-label">INDUSTRIES WE SERVE</span>
            <h2 id="case-studies-title">Built for the real world.</h2>
          </div>
          <p>Connected systems shaped around the work happening on the ground.</p>
        </div>
        <div className="industry-grid" aria-label="Industries we serve">
          {industries.map((industry, index) => (
            <article className={`industry-card industry-card--${industry.tone}`} key={industry.name}>
              <div className="industry-card__visual">
                <img src={industry.image} alt={industry.alt} loading="lazy" decoding="async" />
                <span className="industry-card__index">0{index + 1} / 04</span>
                <div className="industry-card__dispenser" aria-label={`Illustrative ${industry.signal} readout, sample data`}>
                  {index === 0 ? <><span>VOLUME</span><strong>18.4 <small>m³</small></strong><span>AMOUNT</span><strong>276 <small>EGP</small></strong></> :
                   index === 1 ? <><span>OUTPUT</span><strong>1,248 <small>packs</small></strong><span>ALERTS</span><strong>02 <small>active</small></strong></> :
                   index === 2 ? <><span>BATCH</span><strong>024 <small>running</small></strong><span>PACKED</span><strong>860 <small>units</small></strong></> :
                   <><span>POWER</span><strong>428 <small>kW</small></strong><span>ENERGY</span><strong>3.6 <small>MWh</small></strong></>}
                </div>
              </div>
              <div className="industry-card__copy">
                <h3>{industry.name}</h3>
                <p>{industry.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
