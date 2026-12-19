import { ArrowRight } from 'lucide-react';
import { FEATURED_SERVICES } from '../data/servicesData.js';
import SafeImage from './SafeImage.jsx';

export default function ExploreServicesSection({ onNavigateSection }) {
  const { main, sideCards } = FEATURED_SERVICES;

  return (
    <section id="services" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#153D2B]">
            Explore Our Services
          </h2>
          <p className="text-[15px] leading-relaxed text-[#202820]/75 max-w-md">
            Agro real estate, farmland buying and selling, commercial livestock farming, and nationwide farm-goods haulage.
          </p>
        </div>

        {/* Asymmetric Editorial Grid matching reference composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Featured Card */}
          <article className="lg:col-span-6 group">
            <button
              type="button"
              onClick={() => onNavigateSection(main.targetId, '/farmlands')}
              className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#153D2B] rounded-2xl"
            >
              <div className="overflow-hidden rounded-2xl bg-[#F7F8F4] aspect-[4/3]">
                <SafeImage
                  src={main.image}
                  alt={main.imageAlt}
                  loading="eager"
                  fallbackTitle={main.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#24784C]">
                  {main.category}
                </p>
                <h3
                  className="mt-2 font-display text-2xl sm:text-[28px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#1A241E] group-hover:text-[#153D2B] transition-colors"
                  style={{ textWrap: 'balance' }}
                >
                  {main.title}
                </h3>
                <p className="mt-3 text-[15px] sm:text-base leading-[1.65] text-[#202820]/78">
                  {main.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#153D2B] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors group-hover:bg-[#24784C]">
                  <span>{main.ctaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          </article>

          {/* Right Stacked Horizontal Service Cards */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {sideCards.map((card) => {
              const routeMap = {
                livestock: '/livestock',
                logistics: '/logistics',
                'truck-rentals': '/truck-rentals',
              };
              return (
                <article
                  key={card.id}
                  className="group border-b border-black/8 pb-6 last:border-b-0 last:pb-0"
                >
                  <button
                    type="button"
                    onClick={() => onNavigateSection(card.targetId, routeMap[card.targetId])}
                    className="flex w-full flex-col sm:flex-row items-start sm:items-center gap-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#153D2B] rounded-xl"
                  >
                    <div className="w-full sm:w-52 shrink-0 overflow-hidden rounded-xl bg-[#F7F8F4] aspect-[4/3]">
                      <SafeImage
                        src={card.image}
                        alt={card.imageAlt}
                        loading="eager"
                        fallbackTitle={card.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold tracking-[0.04em] text-[#24784C]">
                        {card.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-[20px] font-semibold leading-[1.24] tracking-[-0.015em] text-[#1A241E] group-hover:text-[#153D2B] transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.6] text-[#202820]/78">
                        {card.description}
                      </p>
                      <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#153D2B]">
                        <span>Learn more</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
