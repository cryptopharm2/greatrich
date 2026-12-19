import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { AGRO_REAL_ESTATE_SOLUTIONS } from '../data/servicesData.js';
import { buildWhatsAppUrl } from '../config/siteConfig.js';
import SafeImage from './SafeImage.jsx';

const FILTER_TABS = [
  { id: 'all', label: 'All Farmland Services' },
  { id: 'sales', label: 'Buy & Sell Farmland' },
  { id: 'estates', label: 'Agro-Estates & Ranches' },
  { id: 'advisory', label: 'Investment & Irrigated Plots' },
];

export default function RealEstateSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleItems =
    activeFilter === 'all'
      ? AGRO_REAL_ESTATE_SOLUTIONS
      : AGRO_REAL_ESTATE_SOLUTIONS.filter((item) => item.filterGroup === activeFilter);

  return (
    <section id="farmlands" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#24784C]">
              Agro Real Estate Division
            </p>
            <h2
              className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#153D2B]"
              style={{ textWrap: 'balance' }}
            >
              Buying &amp; Selling Farmlands Across Nigeria
            </h2>
            <p className="mt-3 text-base text-[#202820]/78 leading-[1.65]">
              Verified agricultural land brokerage, structured farm estates, and ranch-ready
              acreage connecting genuine farmland sellers with agricultural investors and operators.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter agro real estate services"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F7F8F4] p-1.5 border border-black/5 self-start"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#153D2B] text-white shadow-sm'
                      : 'text-[#202820]/75 hover:text-[#153D2B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/8 bg-white transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F7F8F4]">
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold tracking-[0.04em] text-[#24784C]">
                  {item.category}
                </p>

                <h3 className="mt-2 font-display text-[22px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#1A241E]">
                  {item.title}
                </h3>

                <div className="mt-2 flex items-center gap-1.5 text-xs text-[#202820]/60">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D8AD55]" aria-hidden="true" />
                  <span>{item.locationPlaceholder}</span>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#202820]/75">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-black/8 pt-4">
                  <a
                    href={buildWhatsAppUrl(item.whatsappTopic)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#153D2B] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153D2B]"
                  >
                    <span>ENQUIRE NOW</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
