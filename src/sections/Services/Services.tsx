import { useState } from 'react';
import serviceIot from '../../assets/service-iot.png';
import servicePredictive from '../../assets/service-predictive.png';
import serviceScada from '../../assets/service-scada.png';
import serviceSoftware from '../../assets/service-software.png';

type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
};

const services: Service[] = [
  {
    id: 'iot',
    number: '01',
    title: 'Industrial IoT & Embedded Systems',
    description: 'Connect machines, sensors, and assets so every signal is ready for smarter decisions.',
    tags: ['Device connectivity', 'Real-time data', 'Remote monitoring'],
    image: serviceIot,
  },
  {
    id: 'scada',
    number: '02',
    title: 'SCADA & Industrial Control',
    description: 'Monitor and control industrial operations with a clear view of what is happening in real time.',
    tags: ['Process monitoring', 'Alarm management', 'PLC integration'],
    image: serviceScada,
  },
  {
    id: 'predictive',
    number: '03',
    title: 'Predictive Insights',
    description: 'Analyze performance, detect anomalies, and surface the risks that matter before they grow.',
    tags: ['Anomaly detection', 'Predictive insights', 'Performance analysis'],
    image: servicePredictive,
  },
  {
    id: 'software',
    number: '04',
    title: 'Cloud & Software Platforms',
    description: 'Turn connected intelligence into custom web, mobile, and dashboard experiences for your teams.',
    tags: ['Web', 'Mobile', 'Dashboards'],
    image: serviceSoftware,
  },
];

export function Services() {
  const [activeService, setActiveService] = useState('iot');

  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <div className="services-inner">
        <div className="services-heading">
          <div className="services-heading__copy">
            <span className="section-label"><span aria-hidden="true">•</span> OUR SERVICES</span>
            <h2 id="services-title">One Connected Ecosystem.</h2>
            <p>EL2 Labs delivers integrated technology solutions that connect, monitor, analyze, and optimize your operations.</p>
          </div>
        </div>

        <div className="services-flow" aria-label="EL2 Labs connected service ecosystem">
          <div className="services-flow__track" aria-hidden="true">
            <span className="services-flow__track-base" />
            <span className="services-flow__beam" />
          </div>

          <div className="services-flow__steps">
            {services.map((service) => (
              <article
                key={service.id}
                className={`service-step${activeService === service.id ? ' is-active' : ''}`}
                tabIndex={0}
                onMouseEnter={() => setActiveService(service.id)}
                onFocus={() => setActiveService(service.id)}
              >
                <div className="service-step__visual">
                  <div className="service-step__media">
                    <img src={service.image} alt="" loading="lazy" decoding="async" />
                    <span className="service-step__signal" aria-hidden="true" />
                    <span className="service-step__pulse" aria-hidden="true" />
                  </div>
                  <span className="service-step__node" aria-hidden="true" />
                </div>
                <div className="service-step__body">
                  <span className="service-step__number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-step__tags">
                    {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="services-ecosystem" aria-label="Service integration path">
          {services.map((service, index) => (
            <span key={service.id} className={activeService === service.id ? 'is-active' : ''}>
              {service.id === 'predictive' ? 'AI' : service.id === 'software' ? 'Software' : service.id.toUpperCase()}
              {index < services.length - 1 && <b aria-hidden="true">→</b>}
            </span>
          ))}
        </div>
        <p className="services-ecosystem__caption">Integrated with ERP, SAP, Odoo, MES, and existing enterprise systems.</p>
      </div>
    </section>
  );
}
