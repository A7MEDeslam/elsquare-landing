import connectedStory from '../../assets/el2-connected-story.mp4';
import { useEffect, useRef, useState } from 'react';

export function Dashboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || !('IntersectionObserver' in window)) {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setNearby(entry.isIntersecting), { rootMargin: '300px 0px' });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (nearby) {
      videoRef.current?.load();
      videoRef.current?.play().catch(() => {});
    }
    else videoRef.current?.pause();
  }, [nearby]);

  return (
    <section ref={sectionRef} className="dashboard-section" id="solutions" aria-labelledby="dashboard-title">
      <div className="dashboard-video-shell">
        <video
          ref={videoRef}
          className="dashboard-video"
          muted
          loop
          playsInline
          preload="metadata"
          aria-labelledby="dashboard-title"
        >
          {nearby && <source src={connectedStory} type="video/mp4" />}
          Your browser does not support the video element.
        </video>
        <div className="dashboard-video__caption">
          <span id="dashboard-title">Connected intelligence in motion.</span>
          <span>EL2 Labs · Engineering what’s next</span>
        </div>
      </div>
    </section>
  );
}
