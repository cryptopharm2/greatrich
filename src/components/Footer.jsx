import { Globe, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { COMPANY_INFO } from '../config/siteConfig.js';
import BrandLogo from './BrandLogo.jsx';

const QUICK_LINKS = [
  { label: 'Home', targetId: 'home', path: '/' },
  { label: 'About Us', targetId: 'about', path: '/about' },
  { label: 'Farmlands', targetId: 'farmlands', path: '/farmlands' },
  { label: 'Livestock Farming', targetId: 'livestock', path: '/livestock' },
  { label: 'Agro-Logistics', targetId: 'logistics', path: '/logistics' },
  { label: 'Truck Rentals & Sales', targetId: 'truck-rentals', path: '/truck-rentals' },
  { label: 'Contact', targetId: 'contact', path: '/contact' },
];

export default function Footer({ onNavigateSection }) {
  const configuredSocials = [
    { key: 'linkedin', label: 'LinkedIn', href: COMPANY_INFO.socialLinks.linkedin },
    { key: 'instagram', label: 'Instagram', href: COMPANY_INFO.socialLinks.instagram },
    { key: 'facebook', label: 'Facebook', href: COMPANY_INFO.socialLinks.facebook },
    { key: 'x', label: 'X', href: COMPANY_INFO.socialLinks.x },
  ];

  return (
    <footer className="bg-[#153D2B] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Company Identity */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo inverted />
            <p className="text-xs font-semibold tracking-wider text-[#D8AD55] tabular-nums">
              RC {COMPANY_INFO.rcNumber}
            </p>
            <p className="text-sm leading-relaxed text-white/80 max-w-sm">
              Delivering agro real estate, buying and selling of farmlands, livestock farming,
              and farm-goods haulage solutions across Nigeria.
            </p>
            <p className="text-xs font-medium text-white/75 pt-1">
              {COMPANY_INFO.chairman} — Chairman/CEO.
            </p>

            {/* Configurable Social Icons (no invented handles) */}
            <div className="flex items-center gap-2.5 pt-2">
              {configuredSocials.map((item) =>
                item.href ? (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/85 hover:border-[#D8AD55] hover:text-[#D8AD55] transition-colors"
                  >
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onNavigateSection('contact', '/contact')}
                    title={`${item.label} link can be configured in siteConfig. Contact us directly.`}
                    aria-label={`${item.label} — contact corporate desk`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 hover:border-white/40 hover:text-white transition-colors cursor-pointer"
                  >
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-[#D8AD55] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.targetId}>
                  <a
                    href={`#${link.targetId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.targetId, link.path);
                    }}
                    className="text-white/80 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-[#D8AD55] uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8AD55]" aria-hidden="true" />
                <span>{COMPANY_INFO.shortAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D8AD55]" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white underline decoration-white/25 underline-offset-4"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D8AD55]" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-3 gap-y-1 tabular-nums">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="hover:text-white transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/12 pt-7 text-xs text-white/65">
          <p>© 2026 GreatRich Property And Food Ltd. All Rights Reserved.</p>
          <p className="tabular-nums">RC {COMPANY_INFO.rcNumber} · Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
