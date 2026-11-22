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
import { LatestNews } from './sections/LatestNews';
import { Partners } from './sections/Partners';
import { Services } from './sections/Services';
import { useTheme } from './theme/useTheme';

function App() {
  useLenis();
  const { theme, toggleTheme } = useTheme();

  return (
    <main id="top">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <Dashboard />
      <SectionDivider />
      <Services />
      <SectionDivider />
      <CaseStudies />
      <SectionDivider />
      <Partners />
      <SectionDivider />
      <LatestNews />
      <SectionDivider />
      <FounderStory />
      <About />
      <Connect />
      <Footer />
    </main>
  );
}

export default App;
