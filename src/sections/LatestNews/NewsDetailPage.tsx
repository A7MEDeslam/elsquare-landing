import type { NewsStory } from './newsData';

type NewsDetailPageProps = { story: NewsStory; onBack: () => void };

export function NewsDetailPage({ story, onBack }: NewsDetailPageProps) {
  const images = story.images ?? [story.image];

  return (
    <main className="news-detail-page">
      <div className="news-detail-page__topbar">
        <button className="news-detail-page__back" type="button" onClick={onBack}>← Back to latest news</button>
        <span>E SQUARE / NEWS</span>
      </div>

      <div className="news-detail-page__hero">
        <div className="news-detail-page__copy">
          <span className="section-label">{story.category}</span>
          <h1>{story.title}</h1>
          <p>{story.description}</p>
          <div className="news-detail-page__meta"><span>{story.date}</span><span>{story.location}</span><span>{story.partners}</span></div>
        </div>
        <div className="news-detail-page__hero-image"><img src={images[0]} alt={story.alt} /></div>
      </div>

      <div className="news-detail-page__content">
        <div className="news-detail-page__body">
          <span className="news-detail-page__eyebrow">THE STORY</span>
          <p>{story.body}</p>
          <h2>Event highlights</h2>
          <ul>{story.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        </div>
        <div className="news-detail-page__gallery" aria-label={`${story.title} photo gallery`}>
          {images.map((image, index) => <figure key={image}><img src={image} alt={`${story.alt} — photo ${index + 1}`} /><figcaption>0{index + 1}</figcaption></figure>)}
        </div>
      </div>
    </main>
  );
}
