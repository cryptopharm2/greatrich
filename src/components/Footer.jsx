import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../config/siteConfig.js';
import BrandLogo from './BrandLogo.jsx';

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Farmlands', path: '/farmlands' },
  { label: 'Livestock Farming', path: '/livestock' },
  { label: 'Agro-Logistics', path: '/logistics' },
  { label: 'Truck Rentals & Sales', path: '/truck-rentals' },
  { label: 'Contact', path: '/contact' },
];

function SocialIcon({ name }) {
  switch (name) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V22h3.4z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M19.3 6.7a4.6 4.6 0 0 1-3.2-1.3 4.6 4.6 0 0 1-1.3-3h-3.2v12.8a2.7 2.7 0 1 1-1.9-2.6V9.3a5.9 5.9 0 1 0 5.1 5.9V8.7a7.7 7.7 0 0 0 4.5 1.4V6.7z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2c.4-1.8.4-4.8.4-4.8s0-3-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M6.9 8.5H3.6V20h3.3V8.5zM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.4c0-3.3-1.8-4.9-4.1-4.9-1.9 0-2.7 1-3.2 1.8V8.5H9.8c0 1 0 11.5 0 11.5h3.3v-6.4c0-.3 0-.7.1-.9.3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.6V20h3.3l-.1-6.6z" />
        </svg>
      );
    default:
      return <Globe className="h-4 w-4" aria-hidden="true" />;
  }
}

export default function Footer({ onNavigateSection }) {
  const configuredSocials = [
    { key: 'facebook', label: 'Facebook', href: COMPANY_INFO.socialLinks.facebook },
    { key: 'instagram', label: 'Instagram', href: COMPANY_INFO.socialLinks.instagram },
    { key: 'tiktok', label: 'TikTok', href: COMPANY_INFO.socialLinks.tiktok },
    { key: 'youtube', label: 'YouTube', href: COMPANY_INFO.socialLinks.youtube },
    { key: 'linkedin', label: 'LinkedIn', href: COMPANY_INFO.socialLinks.linkedin },
  ];

  return (
    <footer className="bg-[#153D2B] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Company Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo inverted size="lg" />
            </Link>
            <p className="text-xs font-semibold tracking-wider text-[#D8AD55] tabular-nums">
              RC {COMPANY_INFO.rcNumber}
            </p>
            <p className="text-sm leading-relaxed text-white/80 max-w-sm">
              Delivering agro real estate, buying and selling of farmlands, livestock farming,
              and farm-goods haulage solutions across Nigeria.
            </p>
            <p className="text-xs font-medium text-white/75 pt-1">
              {COMPANY_INFO.chairman} — {COMPANY_INFO.chairmanTitle}.
            </p>

            {/* Configurable Social Icons matching business card platforms */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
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
                    <SocialIcon name={item.key} />
                  </a>
                ) : (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onNavigateSection('contact', '/contact')}
                    title={`${item.label} link can be configured in siteConfig. Contact us directly.`}
                    aria-label={`${item.label} — contact corporate desk`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 hover:border-[#D8AD55] hover:text-[#D8AD55] transition-colors cursor-pointer"
                  >
                    <SocialIcon name={item.key} />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold tracking-[0.12em] text-[#E8C472] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="lg:col-span-5">
            <h3 className="font-sans text-xs font-bold tracking-[0.12em] text-[#E8C472] uppercase">
              Contact &amp; Offices
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8AD55]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-white">Head Office:</strong>{' '}
                  {COMPANY_INFO.headOfficeShortAddress}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8AD55]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-white">Lagos Address:</strong>{' '}
                  {COMPANY_INFO.lagosShortAddress}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D8AD55]" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
                  {COMPANY_INFO.phones.map((phone, idx) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="hover:text-white transition-colors"
                    >
                      {phone}
                      {idx === 0 ? ' (WhatsApp)' : ''}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D8AD55]" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white underline decoration-white/25 underline-offset-4 break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#D8AD55]" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline decoration-white/25 underline-offset-4 break-all"
                >
                  {COMPANY_INFO.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/12 pt-7 text-xs text-white/65">
          <p>© 2026 {COMPANY_INFO.name}. All Rights Reserved.</p>
          <p className="tabular-nums">RC {COMPANY_INFO.rcNumber} · Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
