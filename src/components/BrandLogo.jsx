export default function BrandLogo({ inverted = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
          inverted
            ? 'border-white/25 bg-white/10 text-white'
            : 'border-[#153D2B]/15 bg-[#153D2B] text-white'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Agro land horizon & farmstead barn silhouette */}
          <path
            d="M4.5 23V12.5L11.5 6.5L18.5 12.5V16"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 15.5C9 13.8 10.6 12.5 12.5 12.5C12.5 14.4 10.9 15.5 9 15.5Z"
            fill="#D8AD55"
          />
          {/* Commercial agro-haulage truck */}
          <path
            d="M14.5 23H27V18L23.8 15H14.5V23Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="24.8" r="1.7" fill="#D8AD55" />
          <circle cx="24.2" cy="24.8" r="1.7" fill="#D8AD55" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-bold tracking-[0.06em] whitespace-nowrap ${
            inverted ? 'text-white' : 'text-[#153D2B]'
          }`}
        >
          GREATRICH
        </span>
        {!compact && (
          <span
            className={`mt-0.5 text-[9px] font-medium tracking-[0.14em] whitespace-nowrap ${
              inverted ? 'text-white/80' : 'text-[#24784C]'
            }`}
          >
            PROPERTY AND FOOD LTD.
          </span>
        )}
      </span>
    </span>
  );
}
