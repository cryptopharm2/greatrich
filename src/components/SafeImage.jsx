import { useState } from 'react';
import { Building2 } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle = 'GreatRich Corporate Showcase',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#153D2B] via-[#1d543b] to-[#24784C] p-6 text-center text-white ${className}`}
      >
        <Building2 className="mb-2 h-8 w-8 text-[#D8AD55]" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-tight text-white/90">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
