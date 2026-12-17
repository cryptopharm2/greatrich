import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Farmlands', path: '/farmlands' },
  { label: 'Livestock', path: '/livestock' },
  { label: 'Agro-Logistics', path: '/logistics' },
  { label: 'Truck Rentals', path: '/truck-rentals' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar({ activePath = '/' }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [activePath]);

  const isActivePath = (path) => {
    if (path === '/farmlands' && activePath === '/real-estate') return true;
    return activePath === path;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-black/5'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8AD55] rounded-md"
          aria-label="GreatRich Property And Food Ltd. Home"
        >
          <BrandLogo inverted={!scrolled && !mobileOpen} />
        </Link>

        {/* Center: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isActivePath(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8AD55] ${
                  scrolled
                    ? isActive
                      ? 'text-[#153D2B] font-semibold'
                      : 'text-[#202820]/80 hover:text-[#153D2B]'
                    : isActive
                      ? 'text-white font-semibold'
                      : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                      scrolled ? 'bg-[#24784C]' : 'bg-[#D8AD55]'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Client Enquiry + Primary Rounded CTA */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <Link
            to="/contact"
            className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              scrolled
                ? 'text-[#202820]/80 hover:text-[#153D2B]'
                : 'text-white/90 hover:text-white'
            }`}
          >
            Client Enquiry
          </Link>
          <Link
            to="/contact"
            className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8AD55] ${
              scrolled
                ? 'bg-[#153D2B] text-white hover:bg-[#24784C]'
                : 'bg-white text-[#153D2B] hover:bg-[#F7F8F4] shadow-sm'
            }`}
          >
            GET IN TOUCH
          </Link>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`flex h-11 w-11 items-center justify-center rounded-lg xl:hidden transition-colors cursor-pointer ${
            scrolled || mobileOpen
              ? 'text-[#153D2B] hover:bg-[#F7F8F4]'
              : 'text-white hover:bg-white/15'
          }`}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-black/5 bg-white px-5 pb-6 pt-3 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isActivePath(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F7F8F4] text-[#153D2B] font-semibold'
                      : 'text-[#202820] hover:bg-[#F7F8F4] hover:text-[#153D2B]'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-black/5 pt-4">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex w-full min-h-[44px] items-center justify-center rounded-full bg-[#153D2B] px-6 py-3 text-sm font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] transition-colors"
            >
              GET IN TOUCH
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
