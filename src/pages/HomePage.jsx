import HeroSection from '../components/HeroSection.jsx';
import ExploreServicesSection from '../components/ExploreServicesSection.jsx';
import AboutSection from '../components/AboutSection.jsx';
import WhyChooseAndCta from '../components/WhyChooseAndCta.jsx';

export default function HomePage({ onNavigatePage, onServiceSearch }) {
  const handleExploreMore = () => {
    const el = document.getElementById('services');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <>
      <HeroSection onServiceSearch={onServiceSearch} onExploreMore={handleExploreMore} />
      <ExploreServicesSection onNavigateSection={onNavigatePage} />
      <AboutSection onNavigateSection={onNavigatePage} />
      <WhyChooseAndCta onNavigateSection={onNavigatePage} />
    </>
  );
}
