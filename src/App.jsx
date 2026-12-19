import { useCallback, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import FarmlandsPage from './pages/FarmlandsPage.jsx';
import LivestockPage from './pages/LivestockPage.jsx';
import LogisticsPage from './pages/LogisticsPage.jsx';
import TruckRentalsPage from './pages/TruckRentalsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { SERVICE_DROPDOWN_OPTIONS } from './data/servicesData.js';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function MultiPageLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigatePage = useCallback(
    (_targetId, path) => {
      const destination = path || '/';
      if (location.pathname !== destination) {
        navigate(destination);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [location.pathname, navigate]
  );

  const handleServiceSearch = useCallback(
    (rawQuery, selectedValue) => {
      const q = (rawQuery || '').trim().toLowerCase();

      if (selectedValue && selectedValue !== 'all') {
        const option = SERVICE_DROPDOWN_OPTIONS.find((item) => item.value === selectedValue);
        if (option) {
          navigate(option.route);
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
          const target = { label: 'Livestock Farming', route: '/livestock' };
          navigate(target.route);
          return target;
        }
        if (
          q.includes('truck') ||
          q.includes('tipper') ||
          q.includes('flatbed') ||
          q.includes('rental') ||
          q.includes('fleet')
        ) {
          const target = { label: 'Truck Rentals & Sales', route: '/truck-rentals' };
          navigate(target.route);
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
          const target = { label: 'Moving Farm Goods & Agro-Logistics', route: '/logistics' };
          navigate(target.route);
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
          const target = { label: 'Agro Real Estate & Farmlands', route: '/farmlands' };
          navigate(target.route);
          return target;
        }
        if (
          q.includes('about') ||
          q.includes('ceo') ||
          q.includes('md') ||
          q.includes('santos') ||
          q.includes('ajaka') ||
          q.includes('company')
        ) {
          const target = { label: 'About GreatRich', route: '/about' };
          navigate(target.route);
          return target;
        }
        if (
          q.includes('contact') ||
          q.includes('address') ||
          q.includes('warri') ||
          q.includes('delta') ||
          q.includes('orhuworun') ||
          q.includes('lagos') ||
          q.includes('phone') ||
          q.includes('whatsapp')
        ) {
          const target = { label: 'Contact Us', route: '/contact' };
          navigate(target.route);
          return target;
        }
      }

      const fallback = { label: 'Farmlands & Agro Real Estate', route: '/farmlands' };
      navigate(fallback.route);
      return fallback;
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-white text-[#202820]">
      <ScrollToTopOnRoute />
      <Navbar activePath={location.pathname} onNavigateSection={handleNavigatePage} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onNavigatePage={handleNavigatePage}
                onServiceSearch={handleServiceSearch}
              />
            }
          />
          <Route path="/about" element={<AboutPage onNavigatePage={handleNavigatePage} />} />
          <Route path="/farmlands" element={<FarmlandsPage />} />
          <Route path="/real-estate" element={<Navigate to="/farmlands" replace />} />
          <Route path="/livestock" element={<LivestockPage />} />
          <Route path="/logistics" element={<LogisticsPage onNavigatePage={handleNavigatePage} />} />
          <Route path="/truck-rentals" element={<TruckRentalsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onNavigateSection={handleNavigatePage} />
      <WhatsAppFloatingButton />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MultiPageLayout />
    </BrowserRouter>
  );
}
