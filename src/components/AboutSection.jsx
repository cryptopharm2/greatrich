import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, buildWhatsAppUrl } from '../config/siteConfig.js';
import SafeImage from './SafeImage.jsx';

export default function AboutSection({ onNavigateSection, defaultExpanded = false }) {
  const [showProfileBrief, setShowProfileBrief] = useState(defaultExpanded);

  return (
    <section id="about" className="bg-[#F7F8F4] py-20 md:py-24 border-y border-black/5">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Corporate Narrative */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#24784C]">
              About GreatRich
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#153D2B]"
              style={{ textWrap: 'balance' }}
            >
              Connecting Land, Livestock, and Agricultural Supply Chains
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#202820]/80 max-w-2xl">
              <p>
                GreatRich Property And Food Ltd is an integrated Nigerian agro-real-estate and food
                logistics enterprise focused on buying and selling verified farmlands, commercial
                livestock farming, and moving agricultural goods reliably across the country.
              </p>
              <p>
                We bridge landowners, agricultural investors, livestock operators, and wholesale
                food markets through transparent farmland transactions, disciplined husbandry, and
                dependable haulage execution.
              </p>
            </div>

            {/* Corporate Registration Line */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-black/10 pt-6 text-sm text-[#202820]">
              <div className="inline-flex items-center gap-2 font-medium">
                <ShieldCheck className="h-4 w-4 text-[#24784C]" aria-hidden="true" />
                <span className="tabular-nums font-semibold text-[#153D2B]">
                  RC: {COMPANY_INFO.rcNumber}
                </span>
              </div>
              <span className="hidden sm:inline text-black/20" aria-hidden="true">
                ·
              </span>
              <span className="text-[#202820]/75">
                Registered Corporate Entity · Delta &amp; Lagos States, Nigeria
              </span>
            </div>

            {showProfileBrief && (
              <div className="mt-6 rounded-2xl border border-[#153D2B]/15 bg-white p-6 transition-all">
                <h3 className="font-display text-base font-semibold text-[#153D2B]">
                  Core Agribusiness &amp; Logistics Divisions
                </h3>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#202820]/80">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                    <span>Buying &amp; Selling Verified Farmlands</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                    <span>Commercial Livestock Farming</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                    <span>Moving Farm Goods &amp; Harvest Haulage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                    <span>Agro-Logistics Truck Rentals &amp; Sales</span>
                  </li>
                </ul>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigateSection('contact', '/contact')}
                    className="text-xs font-semibold tracking-wider text-[#153D2B] uppercase underline underline-offset-4 hover:text-[#24784C] cursor-pointer"
                  >
                    Connect with Corporate Desk
                  </button>
                  <span className="text-black/20" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={buildWhatsAppUrl('Corporate Partnership & Services')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold tracking-wider text-[#24784C] uppercase underline underline-offset-4 hover:text-[#153D2B]"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            )}

            <div className="mt-8">
              {defaultExpanded ? (
                <button
                  type="button"
                  onClick={() => onNavigateSection('contact', '/contact')}
                  className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#153D2B] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153D2B]"
                >
                  <span>CONNECT WITH OUR TEAM</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileBrief(true);
                    onNavigateSection('about', '/about');
                  }}
                  className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#153D2B] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153D2B]"
                >
                  <span>DISCOVER OUR COMPANY</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Executive Leadership Team */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
              {COMPANY_INFO.leadership.map((leader) => (
                <article
                  key={leader.name}
                  className="flex flex-col overflow-hidden rounded-2xl bg-white border border-black/8 shadow-sm"
                >
                  <div
                    className={`relative aspect-[4/4] overflow-hidden border-b border-black/5 ${leader.frameClass}`}
                  >
                    <SafeImage
                      src={leader.photo}
                      alt={`${leader.name}, ${leader.role} of ${COMPANY_INFO.name}`}
                      loading="eager"
                      fallbackTitle={leader.name}
                      className={leader.imgClass}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold tracking-[0.04em] text-[#24784C]">
                      Leadership Profile
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-[#1A241E]">
                      {leader.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#202820]/75">
                      {leader.role}
                    </p>
                    <div className="mt-auto pt-4">
                      <div className="flex items-center justify-between border-t border-black/8 pt-3 text-[11px] text-[#202820]/60">
                        <span className="tabular-nums">RC {COMPANY_INFO.rcNumber}</span>
                        <span>Warri &amp; Lagos</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
