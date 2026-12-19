import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronDown, Search } from 'lucide-react';
import { IMAGES, SERVICE_DROPDOWN_OPTIONS } from '../data/servicesData.js';

export default function HeroSection({ onServiceSearch, onExploreMore }) {
  const [query, setQuery] = useState('');
  const [selectedService, setSelectedService] = useState('all');
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [searchFeedback, setSearchFeedback] = useState('');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const handleScroll = () => {
      const y = window.scrollY;
      if (y <= 760) {
        setParallaxOffset(y * 0.18);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const matched = onServiceSearch(query, selectedService);
    if (matched && matched.label) {
      setSearchFeedback(`Navigated to ${matched.label}`);
      window.setTimeout(() => setSearchFeedback(''), 3000);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[650px] lg:h-[680px] w-full items-center overflow-hidden bg-[#153D2B]"
    >
      {/* Background Photography with subtle parallax */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.06)` }}
        aria-hidden="true"
      >
        <img
          src={IMAGES.heroAgroHaulage}
          alt="Commercial agro-logistics cargo truck travelling along a Nigerian highway beside lush cultivated farmlands and modern farm estate buildings"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Measured contrast scrims so white text maintains >4.5:1 contrast while golden-hour imagery shines */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0b2318]/86 via-[#153D2B]/46 to-[#0b2318]/12"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/38 via-transparent to-black/32"
        aria-hidden="true"
      />

      {/* Hero Foreground Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 pb-20 lg:px-8">
        <div className="max-w-2xl">
          <h1
            className="animate-fade-up font-display text-[38px] sm:text-[50px] lg:text-[62px] font-semibold leading-[1.06] tracking-[-0.025em] text-white"
            style={{ textWrap: 'balance' }}
          >
            Securing Farmlands.
            <br />
            Raising Livestock.
            <br />
            <span className="italic font-medium text-[#E8C472]">Moving Farm Goods.</span>
          </h1>

          <p className="animate-fade-up-delay-1 mt-6 max-w-xl text-base sm:text-[18px] leading-[1.65] text-white/92">
            Your trusted Nigerian partner in agro real estate, buying and selling verified
            farmlands, commercial livestock farming, farm produce haulage, and truck solutions.
          </p>

          {/* Rounded Search / Service Action Bar */}
          <form
            onSubmit={handleSubmit}
            className="animate-fade-up-delay-2 mt-8 w-full max-w-2xl"
            role="search"
            aria-label="Search GreatRich services"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl sm:rounded-full bg-white p-2 shadow-2xl">
              <div className="flex flex-1 items-center gap-2.5 pl-3 pr-2 py-1.5 sm:py-0">
                <Search className="h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                <label htmlFor="hero-service-query" className="sr-only">
                  What service are you looking for?
                </label>
                <input
                  id="hero-service-query"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What service are you looking for?"
                  className="w-full min-w-0 bg-transparent text-sm text-[#202820] placeholder:text-[#202820]/50 focus:outline-none"
                />
              </div>

              <div className="h-px bg-black/10 sm:h-6 sm:w-px sm:mx-1" aria-hidden="true" />

              <div className="relative flex items-center px-2 py-1 sm:py-0">
                <label htmlFor="hero-service-select" className="sr-only">
                  Select a service category
                </label>
                <select
                  id="hero-service-select"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full sm:w-auto appearance-none bg-transparent pr-7 pl-1 py-1.5 text-sm font-medium text-[#153D2B] focus:outline-none cursor-pointer"
                >
                  {SERVICE_DROPDOWN_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2 h-4 w-4 text-[#153D2B]/70"
                  aria-hidden="true"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl sm:rounded-full bg-[#24784C] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 hover:bg-[#153D2B] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153D2B]"
              >
                <span>SEARCH</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </button>
            </div>
            {searchFeedback && (
              <p className="mt-2.5 pl-4 text-xs font-medium text-[#D8AD55]" role="status">
                {searchFeedback}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Bottom-Right Explore More Indicator */}
      <button
        type="button"
        onClick={onExploreMore}
        className="group absolute right-5 bottom-6 z-10 inline-flex items-center gap-3 text-sm font-medium text-white/90 hover:text-white transition-colors cursor-pointer lg:right-8 lg:bottom-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8AD55] rounded-full"
      >
        <span className="tracking-wide">Explore More</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#153D2B] shadow-md transition-transform duration-200 group-hover:translate-y-0.5">
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>
    </section>
  );
}
