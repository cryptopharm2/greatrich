import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import RealEstateSection from '../components/RealEstateSection.jsx';
import { IMAGES } from '../data/servicesData.js';
import { buildWhatsAppUrl } from '../config/siteConfig.js';

const ACQUISITION_STEPS = [
  {
    step: '01',
    title: 'Requirement & Land Brief',
    description:
      'Share whether you are buying or selling farmland, preferred region or corridor, and intended agricultural use (crop cultivation, ranching, or greenhouse estate).',
  },
  {
    step: '02',
    title: 'Site Inspection & Verification',
    description:
      'Coordinate physical site visits, boundary assessment, access-road evaluation, and agricultural suitability review before committing.',
  },
  {
    step: '03',
    title: 'Documentation & Handover',
    description:
      'Structured transaction support linking verified landowners and agribusiness buyers for clean, transparent land transfer.',
  },
];

export default function FarmlandsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Farmlands & Agro Real Estate"
        title="Buying & Selling Verified Farmlands Across Nigeria"
        description="Acquire productive arable farmlands, ranching acreage, and structured agro-estates, or list genuine farmland property for qualified agribusiness buyers."
        image={IMAGES.farmlandEstate}
        imageAlt="Fertile arable farmland plots with cultivated rows and estate building"
      />

      <RealEstateSection />

      {/* 3-Step Farmland Acquisition & Brokerage Process */}
      <section className="bg-[#F7F8F4] py-20 border-t border-black/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#24784C] uppercase">
              How We Work
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#202820]">
              Structured Farmland Transactions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACQUISITION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-black/8 bg-white p-7 flex flex-col"
              >
                <span className="font-display text-sm font-semibold tabular-nums text-[#24784C]">
                  {item.step}.
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#202820]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#202820]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl('Farmland Buying or Selling Enquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#153D2B] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] transition-colors"
            >
              <span>Discuss Farmland on WhatsApp</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-xs font-semibold tracking-wider text-[#153D2B] uppercase hover:bg-black/5 transition-colors"
            >
              <span>Submit Land Enquiry Form</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
