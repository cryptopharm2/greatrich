import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ eyebrow, title, description, image, imageAlt }) {
  return (
    <section className="relative overflow-hidden bg-[#153D2B] pt-32 pb-16 md:pt-36 md:pb-20 text-white">
      {image && (
        <div className="absolute inset-0 opacity-40" aria-hidden="true">
          <img
            src={image}
            alt={imageAlt || ''}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        </div>
      )}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0b2318]/92 via-[#153D2B]/78 to-[#153D2B]/55"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/38 via-transparent to-[#153D2B]/85"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs font-medium text-white/80">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#E8C472]" aria-hidden="true" />
          <span className="font-semibold text-[#E8C472]">{eyebrow}</span>
        </nav>

        <h1
          className="max-w-3xl font-display text-3xl sm:text-4xl lg:text-[54px] font-semibold tracking-[-0.025em] leading-[1.08] text-white"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base sm:text-[18px] leading-[1.65] text-white/88">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
