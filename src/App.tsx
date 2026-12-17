import { lazy, useEffect, useState } from 'react';
import './App.css';
import { useLenis } from './animations/useLenis';
import { Navbar } from './components/Navbar';
import { DeferredSection } from './components/DeferredSection';
import { SectionDivider } from './components/SectionDivider';
import { Hero } from './sections/Hero';
import { stories, type NewsStory } from './sections/LatestNews/newsData';
import { useTheme } from './theme/useTheme';

const Dashboard = lazy(() => import('./sections/Dashboard').then((m) => ({ default: m.Dashboard })));
const LatestNews = lazy(() => import('./sections/LatestNews/LatestNews').then((m) => ({ default: m.LatestNews })));
const NewsDetailPage = lazy(() => import('./sections/LatestNews/NewsDetailPage').then((m) => ({ default: m.NewsDetailPage })));
const Services = lazy(() => import('./sections/Services').then((m) => ({ default: m.Services })));
const CaseStudies = lazy(() => import('./sections/CaseStudies').then((m) => ({ default: m.CaseStudies })));
const Partners = lazy(() => import('./sections/Partners').then((m) => ({ default: m.Partners })));
const ProjectMap = lazy(() => import('./sections/ProjectMap/ProjectMap').then((m) => ({ default: m.ProjectMap })));
const FounderStory = lazy(() => import('./sections/FounderStory').then((m) => ({ default: m.FounderStory })));
const About = lazy(() => import('./sections/About').then((m) => ({ default: m.About })));
const Connect = lazy(() => import('./sections/Connect/Connect').then((m) => ({ default: m.Connect })));
const Footer = lazy(() => import('./sections/Footer').then((m) => ({ default: m.Footer })));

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

  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (!anchor || anchor.startsWith('/')) return;
    let frame = window.requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'auto' }));
    const observer = new MutationObserver(() => {
      const section = document.querySelector(`section#${CSS.escape(anchor)}`);
      if (!section) return;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => section.scrollIntoView({ behavior: 'auto' }));
    });
    observer.observe(document.getElementById('root')!, { childList: true, subtree: true });
    return () => { observer.disconnect(); window.cancelAnimationFrame(frame); };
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

  if (activeStory) return <DeferredSection id="news-detail" height="100svh"><NewsDetailPage story={activeStory} onBack={closeStory} /></DeferredSection>;

  return (
    <main id="top">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <DeferredSection id="solutions" height="80svh"><Dashboard /></DeferredSection>
      <SectionDivider />
      <DeferredSection id="case-studies" height="70svh"><CaseStudies /></DeferredSection>
      <SectionDivider />
      <DeferredSection id="services" height="110svh"><Services /></DeferredSection>
      <SectionDivider />
      <DeferredSection id="partners" height="70svh"><Partners /></DeferredSection>
      <SectionDivider />
      <DeferredSection id="locations" height="100svh"><ProjectMap /></DeferredSection>
      <SectionDivider />
      <DeferredSection id="about" height="100svh"><About /></DeferredSection>
      <DeferredSection id="team" height="100svh"><FounderStory /></DeferredSection>
      <SectionDivider />
      <DeferredSection id="news" height="85svh"><LatestNews onOpenStory={openStory} /></DeferredSection>
      <DeferredSection id="contact" height="100svh"><Connect /></DeferredSection>
      <DeferredSection id="footer" height="50svh"><Footer /></DeferredSection>
    </main>
  );
}

export default App;
