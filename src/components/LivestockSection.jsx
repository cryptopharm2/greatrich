import { ArrowRight, Check } from 'lucide-react';
import { IMAGES } from '../data/servicesData.js';
import { buildWhatsAppUrl } from '../config/siteConfig.js';
import SafeImage from './SafeImage.jsx';

const LIVESTOCK_HIGHLIGHTS = [
  'Cattle ranching, breeding, and pasture-fed livestock production',
  'Small ruminant farming (goats and sheep) with structured housing',
  'Commercial poultry operations and dependable farm-gate supply',
  'Biosecure veterinary oversight and sustainable feed management',
];

export default function LivestockSection() {
  return (
    <section id="livestock" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Dual Agricultural & Livestock Photography */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="overflow-hidden rounded-2xl bg-[#F7F8F4] aspect-[4/3] sm:aspect-[4/4]">
              <SafeImage
                src={IMAGES.livestockRanch}
                alt="Healthy cattle grazing on green pasture beside modern ventilated livestock farm barns"
                fallbackTitle="Livestock Ranching"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="overflow-hidden rounded-2xl bg-[#F7F8F4] aspect-[4/3] sm:aspect-[4/4] sm:mt-8">
              <SafeImage
                src={IMAGES.agroGreenhouseEstate}
                alt="Structured commercial farmstead with agricultural plots and modern farm buildings"
                fallbackTitle="Integrated Farm Estate"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Right: Livestock Farming Overview */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#24784C]">
              Livestock Farming Division
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#153D2B]"
              style={{ textWrap: 'balance' }}
            >
              Commercial Livestock Farming &amp; Food Supply
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#202820]/78">
              GreatRich Property And Food Ltd operates disciplined livestock farming backed by
              fertile pastureland, hygienic housing, and direct supply chains to food processors
              and commercial buyers.
            </p>

            <ul className="mt-6 space-y-3 border-t border-black/8 pt-6">
              {LIVESTOCK_HIGHLIGHTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#202820]/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#24784C]/12 text-[#24784C]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl('Livestock Farming & Wholesale Supply')}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#153D2B] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153D2B]"
              >
                <span>ENQUIRE ABOUT LIVESTOCK</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
