import { buildWhatsAppUrl } from '../config/siteConfig.js';

export default function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GreatRich Property And Food Ltd. on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#24784C] px-4 text-xs font-semibold tracking-wide text-white shadow-lg ring-1 ring-white/20 hover:bg-[#153D2B] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8AD55]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
