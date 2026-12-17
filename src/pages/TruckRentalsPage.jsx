import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import TruckRentalsSection from '../components/TruckRentalsSection.jsx';
import { IMAGES } from '../data/servicesData.js';

export default function TruckRentalsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Truck Rentals & Sales"
        title="Commercial Agro-Truck Rentals & Sales Nationwide"
        description="Reliable produce cargo trucks, heavy-duty haulers, flatbeds, and tippers ready for agricultural freight and commercial fleet operations."
        image={IMAGES.commercialTruckFleet}
        imageAlt="Fleet of commercial agro-logistics and cargo trucks parked in alignment"
      />

      <TruckRentalsSection />

      <section className="bg-white py-16 border-t border-black/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#202820]">
              Planning Recurring Farm Produce Movement?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#202820]/70">
              Combine our truck solutions with managed farm-to-market haulage contracts.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/logistics"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#153D2B] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] transition-colors"
            >
              <span>Explore Agro-Logistics</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 px-6 py-3 text-xs font-semibold tracking-wider text-[#153D2B] uppercase hover:bg-[#F7F8F4] transition-colors"
            >
              <span>Request Fleet Quote</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
