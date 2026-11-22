import { useEffect, useState } from 'react';
import './App.css';
import { useLenis } from './animations/useLenis';
import { Navbar } from './components/Navbar';
import { SectionDivider } from './components/SectionDivider';
import { About } from './sections/About';
import { CaseStudies } from './sections/CaseStudies';
import { Connect } from './sections/Connect/Connect';
import { Dashboard } from './sections/Dashboard';
import { Hero } from './sections/Hero';
import { FounderStory } from './sections/FounderStory';
import { Footer } from './sections/Footer';
import { LatestNews, NewsDetailPage, stories, type NewsStory } from './sections/LatestNews';
import { Partners } from './sections/Partners';
import { Services } from './sections/Services';
import { useTheme } from './theme/useTheme';

function App() {
  useLenis();
  const { theme, toggleTheme } = useTheme();
  const [activeStory, setActiveStory] = useState<NewsStory | null>(() => {
    const storyId = window.location.hash.startsWith('#/news/') ? window.location.hash.replace('#/news/', '') : '';
    return stories.find((story) => story.id === storyId) ?? null;
  });

  useEffect(() => {
    const syncStory = () => {
      const storyId = window.location.hash.startsWith('#/news/') ? window.location.hash.replace('#/news/', '') : '';
      setActiveStory(stories.find((story) => story.id === storyId) ?? null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncStory);
    return () => window.removeEventListener('hashchange', syncStory);
  }, []);

  function openStory(story: NewsStory) {
    window.location.hash = `/news/${story.id}`;
    setActiveStory(story);
  }

  function closeStory() {
    window.location.hash = 'news';
    setActiveStory(null);
    window.setTimeout(() => document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' }), 0);
  }

  if (activeStory) return <NewsDetailPage story={activeStory} onBack={closeStory} />;

  return (
    <main id="top">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <Dashboard />
      <SectionDivider />
      <LatestNews onOpenStory={openStory} />
      <SectionDivider />
      <Services />
      <SectionDivider />
      <CaseStudies />
      <SectionDivider />
      <Partners />
      <SectionDivider />
      <FounderStory />
      <About />
      <Connect />
      <Footer />
    </main>
  );
}

export default App;
