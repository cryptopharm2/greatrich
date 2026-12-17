import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, buildWhatsAppUrl } from '../config/siteConfig.js';

export default function AboutSection({ onNavigateSection, defaultExpanded = false }) {
  const [showProfileBrief, setShowProfileBrief] = useState(defaultExpanded);

  return (
    <section id="about" className="bg-[#F7F8F4] py-20 md:py-24 border-y border-black/5">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Corporate Narrative */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#24784C] uppercase">
              About GreatRich
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.16] text-[#202820]"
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
                Registered Corporate Entity · Lagos State, Nigeria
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

          {/* Right Column: Executive Portrait Placeholder (Non-fabricated monogram crest) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-white border border-black/8 shadow-sm">
              {/* Architectural Portrait Frame */}
              <div className="relative flex aspect-[4/3] flex-col items-center justify-center bg-gradient-to-br from-[#153D2B] via-[#184833] to-[#0f2b1e] p-8 text-center">
                {/* Subtle geometric framing lines */}
                <div
                  className="pointer-events-none absolute inset-4 rounded-xl border border-[#D8AD55]/25"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#D8AD55]/70 bg-[#153D2B]/90 shadow-inner">
                  <span className="font-display text-2xl font-semibold tracking-wider text-[#D8AD55]">
                    SA
                  </span>
                </div>
                <p className="relative z-10 mt-5 text-[11px] font-medium tracking-[0.18em] text-[#D8AD55]/90 uppercase">
                  Executive Leadership
                </p>
                <p className="relative z-10 mt-1 text-xs text-white/70">
                  GreatRich Property And Food Ltd.
                </p>
              </div>

              {/* Executive Identity Caption */}
              <div className="p-6 sm:p-7">
                <p className="text-xs font-medium tracking-wide text-[#24784C] uppercase">
                  Leadership Profile
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#202820]">
                  {COMPANY_INFO.chairman}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#202820]/70">
                  {COMPANY_INFO.chairmanTitle}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-black/8 pt-4 text-xs text-[#202820]/60">
                  <span className="tabular-nums">RC Number: {COMPANY_INFO.rcNumber}</span>
                  <span>Lagos, Nigeria</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
