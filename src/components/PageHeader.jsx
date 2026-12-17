import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ eyebrow, title, description, image, imageAlt }) {
  return (
    <section className="relative overflow-hidden bg-[#153D2B] pt-32 pb-16 md:pt-36 md:pb-20 text-white">
      {image && (
        <div className="absolute inset-0 opacity-30" aria-hidden="true">
          <img
            src={image}
            alt={imageAlt || ''}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        </div>
      )}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0d261b]/92 via-[#153D2B]/85 to-[#153D2B]/70"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-[#153D2B]/90"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-white/75">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D8AD55]" aria-hidden="true" />
          <span className="font-medium text-[#D8AD55]">{eyebrow}</span>
        </nav>

        <h1
          className="max-w-3xl font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.14] text-white"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-white/85">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
