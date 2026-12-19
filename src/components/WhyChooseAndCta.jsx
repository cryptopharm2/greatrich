import { Award, MapPin, Sprout, Truck } from 'lucide-react';
import { IMAGES, WHY_CHOOSE_ITEMS } from '../data/servicesData.js';
import SafeImage from './SafeImage.jsx';

const ICON_MAP = {
  MapPin,
  Sprout,
  Truck,
  Award,
};

export default function WhyChooseAndCta({ onNavigateSection }) {
  return (
    <>
      {/* Why Choose GreatRich Section */}
      <section className="bg-[#F7F8F4] py-20 md:py-24 border-t border-black/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#24784C]">
              Agribusiness Advantage
            </p>
            <h2
              className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#153D2B]"
              style={{ textWrap: 'balance' }}
            >
              Why Choose GreatRich
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = ICON_MAP[item.icon] || Award;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-black/8 bg-white p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#153D2B] text-[#D8AD55]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.015em] text-[#1A241E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#202820]/78">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Green Call-To-Action Banner */}
      <section className="relative overflow-hidden bg-[#153D2B] py-20 md:py-24 text-white">
        <div className="absolute inset-0 opacity-25" aria-hidden="true">
          <SafeImage
            src={IMAGES.heroAgroHaulage}
            alt=""
            fallbackTitle="GreatRich Agro Real Estate Banner"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#153D2B]/95 via-[#153D2B]/85 to-[#153D2B]/75"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center lg:px-8">
          <h2
            className="mx-auto max-w-3xl font-display text-3xl sm:text-4xl lg:text-[54px] font-semibold tracking-[-0.025em] leading-[1.08] text-white"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s Cultivate, Move and{' '}
            <span className="italic font-medium text-[#E8C472]">Grow Together.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-[18px] leading-[1.65] text-white/88">
            Whether you are buying or selling farmland, scaling livestock farming, or moving farm
            goods across Nigeria, GreatRich is ready to partner with you.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigateSection('contact', '/contact')}
              className="w-full sm:w-auto min-h-[46px] rounded-full bg-[#D8AD55] px-7 py-3 text-xs font-semibold tracking-wider text-[#153D2B] uppercase hover:bg-[#e3be6f] transition-colors cursor-pointer"
            >
              CONTACT OUR TEAM
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('farmlands', '/farmlands')}
              className="w-full sm:w-auto min-h-[46px] rounded-full border border-white/35 bg-white/10 px-7 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-white/20 transition-colors cursor-pointer"
            >
              EXPLORE OUR SERVICES
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
