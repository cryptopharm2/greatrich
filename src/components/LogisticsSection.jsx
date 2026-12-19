import { ArrowRight } from 'lucide-react';
import { IMAGES, LOGISTICS_PILLARS } from '../data/servicesData.js';
import { buildWhatsAppUrl } from '../config/siteConfig.js';
import SafeImage from './SafeImage.jsx';

export default function LogisticsSection({ onNavigateSection }) {
  return (
    <section id="logistics" className="bg-[#153D2B] py-20 md:py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side: Narrative + Primary Visual */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#E8C472]">
              Farm-Goods Haulage &amp; Agro-Logistics
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.1] text-white"
              style={{ textWrap: 'balance' }}
            >
              Moving Farm Goods.{' '}
              <span className="italic font-medium text-[#E8C472]">Connecting Markets.</span>{' '}
              Delivering Fresh.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-white/88 max-w-xl">
              GreatRich Property And Food Ltd moves agricultural harvests, grains, fresh farm
              produce, livestock feed, and farming inputs safely from rural farmlands to wholesale
              markets and food processors nationwide.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 aspect-[4/3]">
              <SafeImage
                src={IMAGES.agroProduceHaulage}
                alt="Commercial agro-logistics truck being loaded with stacked farm produce crates and harvest sacks"
                fallbackTitle="GreatRich Farm Goods Haulage"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl('Moving Farm Goods & Agro-Haulage Services')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#D8AD55] px-6 py-3 text-xs font-semibold tracking-wider text-[#153D2B] uppercase hover:bg-[#e3be6f] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>REQUEST AGRO-HAULAGE SERVICES</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigateSection('contact', '/contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>Send Freight Brief</span>
              </button>
            </div>
          </div>

          {/* Right Side: 5 Structured Operational Capabilities */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-white/12 pb-4">
                <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-white">
                  Farm-to-Market Haulage Capabilities
                </h3>
                <span className="text-xs font-semibold tracking-[0.04em] text-[#E8C472]">
                  Nigeria Nationwide
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {LOGISTICS_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="py-5 first:pt-1 last:pb-1">
                    <div className="flex items-start gap-4">
                      <span className="font-display italic text-lg font-medium tabular-nums text-[#E8C472] leading-none pt-0.5">
                        {pillar.index}.
                      </span>
                      <div>
                        <h4 className="font-display text-[17px] font-semibold tracking-[-0.01em] text-white">
                          {pillar.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-[1.6] text-white/80">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
