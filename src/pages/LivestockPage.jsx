import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import LivestockSection from '../components/LivestockSection.jsx';
import { IMAGES } from '../data/servicesData.js';
import { buildWhatsAppUrl } from '../config/siteConfig.js';

const LIVESTOCK_FOCUS = [
  {
    title: 'Cattle Ranching & Fattening',
    description:
      'Pasture-supported cattle operations managed with clean housing, structured feeding regimes, and scheduled veterinary monitoring.',
  },
  {
    title: 'Goats & Sheep Husbandry',
    description:
      'Commercial small-ruminant breeding and rearing tailored for steady year-round market supply and wholesale off-takers.',
  },
  {
    title: 'Poultry & Agribusiness Supply',
    description:
      'Biosecure poultry management and farm-to-market coordination linking livestock production directly with our haulage fleet.',
  },
];

export default function LivestockPage() {
  return (
    <>
      <PageHeader
        eyebrow="Livestock Farming"
        title="Commercial Livestock Farming & Food Supply"
        description="Sustainable cattle, small-ruminant, and poultry operations supported by fertile pastureland and direct agro-logistics."
        image={IMAGES.livestockRanch}
        imageAlt="Cattle grazing on green pasture beside modern livestock barns"
      />

      <LivestockSection />

      <section className="bg-[#F7F8F4] py-20 border-t border-black/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#24784C] uppercase">
              Livestock Operations
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#202820]">
              Integrated Animal Husbandry &amp; Supply
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LIVESTOCK_FOCUS.map((item) => (
              <div key={item.title} className="rounded-2xl border border-black/8 bg-white p-7">
                <h3 className="font-display text-xl font-semibold text-[#202820]">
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
              href={buildWhatsAppUrl('Commercial Livestock Farming & Supply')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#153D2B] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] transition-colors"
            >
              <span>Message Livestock Desk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/logistics"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-xs font-semibold tracking-wider text-[#153D2B] uppercase hover:bg-black/5 transition-colors"
            >
              <span>View Farm-Goods Haulage</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
