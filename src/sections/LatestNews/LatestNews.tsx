import { useEffect, useState } from 'react';
import type { NewsStory } from './newsData';
import { stories } from './newsData';
import { PartnerLockup } from './PartnerLockup';

type PhotoCarouselProps = { story: NewsStory; onOpen: () => void };

function PhotoCarousel({ story, onOpen }: PhotoCarouselProps) {
  const images = story.images ?? [story.image];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return undefined;
    const timer = window.setInterval(() => setActiveIndex((current) => (current + 1) % images.length), 3600);
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <button className="news-card__media" type="button" onClick={onOpen} aria-label={`Open details for ${story.title}`}>
      {images.map((image, index) => <img className={`news-card__image${index === activeIndex ? ' is-active' : ''}`} key={image} src={image} alt={story.alt} loading="lazy" />)}
      {story.id === 'eipico-pharma-4-0' && <span className="news-card__partner-overlay"><PartnerLockup compact /></span>}
      <span className="news-card__index">01</span>
      {images.length > 1 && <span className="news-card__count">{activeIndex + 1} / {images.length}</span>}
      {images.length > 1 && <span className="news-card__controls" aria-hidden="true"><span className="news-card__dots">{images.map((image, index) => <i className={index === activeIndex ? 'is-active' : ''} key={image} />)}</span></span>}
    </button>
  );
}

type LatestNewsProps = { onOpenStory: (story: NewsStory) => void };

export function LatestNews({ onOpenStory }: LatestNewsProps) {
  return (
    <section className="latest-news" id="news" aria-labelledby="latest-news-title">
      <div className="latest-news__inner">
        <div className="latest-news__heading">
          <div>
            <span className="section-label">LATEST NEWS</span>
            <h2 id="latest-news-title">Company updates, contracts, and progress.</h2>
          </div>
          <p>News from the partnerships, protocols, and connected systems we are building with our partners.</p>
        </div>

        <div className="latest-news__grid">
          {stories.slice(0, 3).map((story, index) => (
            <article className="news-card" key={story.id}>
              <PhotoCarousel story={story} onOpen={() => onOpenStory(story)} />
              <div className="news-card__body">
                <div className="news-card__meta"><span>{story.category}</span><time>{story.date}</time></div>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
                <button className="news-card__link" type="button" onClick={() => onOpenStory(story)}>View details <span aria-hidden="true">↗</span></button>
              </div>
              <span className="news-card__number">0{index + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
