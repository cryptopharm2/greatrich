import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import LogisticsSection from '../components/LogisticsSection.jsx';
import { IMAGES } from '../data/servicesData.js';

export default function LogisticsPage({ onNavigatePage }) {
  return (
    <>
      <PageHeader
        eyebrow="Agro-Logistics & Haulage"
        title="Moving Farm Goods Across Nigeria"
        description="Dedicated agricultural produce haulage, bulk harvest movement, and livestock feed logistics connecting farms with markets nationwide."
        image={IMAGES.agroProduceHaulage}
        imageAlt="Agro-logistics truck loading stacked farm produce crates and sacks"
      />

      <LogisticsSection onNavigateSection={onNavigatePage} />

      <section className="bg-white py-16 border-t border-black/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#202820]">
              Need Dedicated Trucks for Harvest Season?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#202820]/70">
              Explore our commercial agro-truck fleet available for rental and purchase nationwide.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/truck-rentals"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#153D2B] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] transition-colors"
            >
              <span>View Truck Rentals &amp; Sales</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 px-6 py-3 text-xs font-semibold tracking-wider text-[#153D2B] uppercase hover:bg-[#F7F8F4] transition-colors"
            >
              <span>Contact Logistics Desk</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
