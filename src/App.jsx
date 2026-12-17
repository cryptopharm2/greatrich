import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import ExploreServicesSection from './components/ExploreServicesSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import RealEstateSection from './components/RealEstateSection.jsx';
import LivestockSection from './components/LivestockSection.jsx';
import LogisticsSection from './components/LogisticsSection.jsx';
import TruckRentalsSection from './components/TruckRentalsSection.jsx';
import WhyChooseAndCta from './components/WhyChooseAndCta.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton.jsx';
import { SERVICE_DROPDOWN_OPTIONS } from './data/servicesData.js';

const ROUTE_TO_SECTION = {
  '/': 'home',
  '/about': 'about',
  '/farmlands': 'farmlands',
  '/real-estate': 'farmlands',
  '/livestock': 'livestock',
  '/logistics': 'logistics',
  '/truck-rentals': 'truck-rentals',
  '/contact': 'contact',
};

const TRACKED_SECTIONS = [
  'home',
  'services',
  'about',
  'farmlands',
  'livestock',
  'logistics',
  'truck-rentals',
  'contact',
];

function CorporateSite() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('home');

  const scrollToElement = useCallback((targetId) => {
    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      const headerOffset = 72;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (targetId, path) => {
      setActiveSection(targetId);
      if (path && location.pathname !== path) {
        navigate(path);
      }
      window.requestAnimationFrame(() => scrollToElement(targetId));
    },
    [location.pathname, navigate, scrollToElement]
  );

  useEffect(() => {
    const targetId = ROUTE_TO_SECTION[location.pathname];
    if (targetId && targetId !== 'home') {
      const timer = window.setTimeout(() => scrollToElement(targetId), 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location.pathname, scrollToElement]);

  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollMarker = window.scrollY + 160;
      let current = 'home';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const handleServiceSearch = useCallback(
    (rawQuery, selectedValue) => {
      const q = (rawQuery || '').trim().toLowerCase();

      if (selectedValue && selectedValue !== 'all') {
        const option = SERVICE_DROPDOWN_OPTIONS.find((item) => item.value === selectedValue);
        if (option) {
          handleNavigateSection(option.targetId, option.route);
          return option;
        }
      }

      if (q) {
        if (
          q.includes('livestock') ||
          q.includes('cattle') ||
          q.includes('cow') ||
          q.includes('goat') ||
          q.includes('poultry') ||
          q.includes('ranch') ||
          q.includes('animal')
        ) {
          const target = { label: 'Livestock Farming', targetId: 'livestock', route: '/livestock' };
          handleNavigateSection(target.targetId, target.route);
          return target;
        }
        if (
          q.includes('truck') ||
          q.includes('tipper') ||
          q.includes('flatbed') ||
          q.includes('rental') ||
          q.includes('fleet')
        ) {
          const target = { label: 'Truck Rentals & Sales', targetId: 'truck-rentals', route: '/truck-rentals' };
          handleNavigateSection(target.targetId, target.route);
          return target;
        }
        if (
          q.includes('haulage') ||
          q.includes('logistics') ||
          q.includes('goods') ||
          q.includes('produce') ||
          q.includes('harvest') ||
          q.includes('transport') ||
          q.includes('moving') ||
          q.includes('delivery')
        ) {
          const target = { label: 'Moving Farm Goods & Agro-Logistics', targetId: 'logistics', route: '/logistics' };
          handleNavigateSection(target.targetId, target.route);
          return target;
        }
        if (
          q.includes('farmland') ||
          q.includes('farm') ||
          q.includes('agro') ||
          q.includes('land') ||
          q.includes('acre') ||
          q.includes('hectare') ||
          q.includes('buy') ||
          q.includes('sell') ||
          q.includes('estate')
        ) {
          const target = { label: 'Agro Real Estate & Farmlands', targetId: 'farmlands', route: '/farmlands' };
          handleNavigateSection(target.targetId, target.route);
          return target;
        }
        if (q.includes('about') || q.includes('ceo') || q.includes('santos') || q.includes('company')) {
          const target = { label: 'About GreatRich', targetId: 'about', route: '/about' };
          handleNavigateSection(target.targetId, target.route);
          return target;
        }
        if (q.includes('contact') || q.includes('address') || q.includes('lagos') || q.includes('phone')) {
          const target = { label: 'Contact Us', targetId: 'contact', route: '/contact' };
          handleNavigateSection(target.targetId, target.route);
          return target;
        }
      }

      const fallback = { label: 'Explore Our Services', targetId: 'services', route: '/' };
      handleNavigateSection(fallback.targetId, fallback.route);
      return fallback;
    },
    [handleNavigateSection]
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#202820]">
      <Navbar onNavigateSection={handleNavigateSection} activeSection={activeSection} />

      <main>
        <HeroSection
          onServiceSearch={handleServiceSearch}
          onExploreMore={() => handleNavigateSection('services', '/')}
        />
        <ExploreServicesSection onNavigateSection={handleNavigateSection} />
        <AboutSection onNavigateSection={handleNavigateSection} />
        <RealEstateSection />
        <LivestockSection />
        <LogisticsSection onNavigateSection={handleNavigateSection} />
        <TruckRentalsSection />
        <WhyChooseAndCta onNavigateSection={handleNavigateSection} />
        <ContactSection />
      </main>

      <Footer onNavigateSection={handleNavigateSection} />
      <WhatsAppFloatingButton />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<CorporateSite />} />
      </Routes>
    </BrowserRouter>
  );
}
