import eipicoFactory from '../../assets/eipico-factory.png';
import taqaFacility from '../../assets/taqa-facility.png';
import serviceSoftware from '../../assets/service-software.png';

const stories = [
  {
    category: 'CONTRACT ANNOUNCEMENT',
    date: '05 JUN 2026',
    dateTime: '2026-06-05',
    title: 'EIPICO production visibility program',
    description: 'A connected operations initiative bringing IoT sensing, real-time dashboards, and clearer production visibility to the factory floor.',
    image: eipicoFactory,
    alt: 'Industrial pharmaceutical manufacturing facility',
  },
  {
    category: 'NEW ENGAGEMENT',
    date: '22 MAY 2026',
    dateTime: '2026-05-22',
    title: 'TAQA connected monitoring initiative',
    description: 'Connecting operational data and monitoring workflows to help energy teams see performance earlier and act with confidence.',
    image: taqaFacility,
    alt: 'Industrial energy facility',
  },
  {
    category: 'COMPANY UPDATE',
    date: '14 MAY 2026',
    dateTime: '2026-05-14',
    title: 'Growing our connected technology ecosystem',
    description: 'EL2 Labs continues to expand the platforms, integrations, and engineering capabilities behind connected industrial operations.',
    image: serviceSoftware,
    alt: 'Connected software platform illustration',
  },
];

export function LatestNews() {
  return (
    <section className="latest-news" id="news" aria-labelledby="latest-news-title">
      <div className="latest-news__inner">
        <div className="latest-news__heading">
          <div>
            <span className="section-label">LATEST NEWS</span>
            <h2 id="latest-news-title">Signals from the systems we build.</h2>
          </div>
          <p>Ideas, field notes, and updates from the connected technology ecosystem at EL2 Labs.</p>
        </div>

        <div className="latest-news__grid">
          {stories.map((story, index) => (
            <article className="news-card" key={story.title}>
              <div className="news-card__media">
                <img src={story.image} alt={story.alt} loading="lazy" />
                <span className="news-card__index">0{index + 1}</span>
              </div>
              <div className="news-card__body">
                <div className="news-card__meta"><span>{story.category}</span><time dateTime={story.dateTime}>{story.date}</time></div>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
                <a className="news-card__link" href="#contact">Read story <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>

        <a className="latest-news__view-all" href="#contact">Explore all updates <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
