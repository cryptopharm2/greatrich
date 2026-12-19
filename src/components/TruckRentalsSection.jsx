import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TRUCK_CATEGORIES } from '../data/servicesData.js';
import { buildWhatsAppUrl } from '../config/siteConfig.js';
import SafeImage from './SafeImage.jsx';

const VEHICLE_FILTERS = [
  { id: 'all', label: 'All Agro Trucks' },
  { id: 'produce', label: 'Produce & Delivery' },
  { id: 'heavy', label: 'Heavy Haulers & Flatbeds' },
];

export default function TruckRentalsSection() {
  const [filter, setFilter] = useState('all');

  const items =
    filter === 'all'
      ? TRUCK_CATEGORIES
      : TRUCK_CATEGORIES.filter((truck) => truck.filterGroup === filter);

  return (
    <section id="truck-rentals" className="bg-[#F7F8F4] py-20 md:py-24 border-y border-black/5">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#24784C]">
              Agro-Logistics Fleet Solutions
            </p>
            <h2
              className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#153D2B]"
              style={{ textWrap: 'balance' }}
            >
              Truck Rentals &amp; Sales Nationwide
            </h2>
            <p className="mt-3 text-base text-[#202820]/78 leading-[1.65]">
              Access dependable commercial trucks for moving farm goods, harvest produce,
              livestock feed, and agricultural equipment across Nigeria.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter commercial truck categories"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white p-1.5 border border-black/8 self-start"
          >
            {VEHICLE_FILTERS.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(tab.id)}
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
          {items.map((truck) => (
            <article
              key={truck.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/8 bg-white transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden bg-white">
                <SafeImage
                  src={truck.image}
                  alt={truck.imageAlt}
                  fallbackTitle={truck.category}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#202820]/65">
                  <span className="font-semibold tracking-[0.04em] text-[#24784C]">
                    {truck.modeLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Nationwide</span>
                </div>

                <h3 className="mt-2 font-display text-[22px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#1A241E]">
                  {truck.category}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#202820]/75">
                  {truck.description}
                </p>

                <div className="mt-6 border-t border-black/8 pt-4">
                  <a
                    href={buildWhatsAppUrl(truck.whatsappTopic)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#24784C] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#153D2B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153D2B]"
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
