import connectedStory from '../../assets/el2-connected-story.mp4';

export function Dashboard() {
  return (
    <section className="dashboard-section" id="solutions" aria-labelledby="dashboard-title">
      <div className="dashboard-video-shell">
        <video
          className="dashboard-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-labelledby="dashboard-title"
        >
          <source src={connectedStory} type="video/mp4" />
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
