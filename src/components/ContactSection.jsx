import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import { COMPANY_INFO, buildWhatsAppUrl } from '../config/siteConfig.js';

const SERVICE_OPTIONS = [
  'Buying Verified Farmland',
  'Selling Farmland Property',
  'Agro Real Estate & Farm Estates',
  'Livestock Farming & Supply',
  'Moving Farm Goods & Agro-Haulage',
  'Truck Rentals & Sales',
  'General Corporate Enquiry',
];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  service: 'Buying Verified Farmland',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'sent' | 'dispatch_ready' | 'error'
  const [errorBanner, setErrorBanner] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || !/^\+?\d{7,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief enquiry message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status !== 'idle') {
      setStatus('idle');
      setErrorBanner('');
    }
  };

  const buildFormattedEnquiryText = () =>
    [
      `Enquiry for ${COMPANY_INFO.name}`,
      `Full Name: ${form.fullName.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Email Address: ${form.email.trim()}`,
      `Service Interested In: ${form.service}`,
      `Message: ${form.message.trim()}`,
    ].join('\n');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setErrorBanner('Please review the highlighted fields before submitting.');
      return;
    }

    setErrors({});
    setErrorBanner('');

    if (COMPANY_INFO.enquiryEndpoint) {
      setStatus('submitting');
      try {
        const response = await fetch(COMPANY_INFO.enquiryEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            fullName: form.fullName.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
            service: form.service,
            message: form.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error(`Submission returned status ${response.status}`);
        }
        setStatus('sent');
        setForm(INITIAL_FORM);
      } catch {
        setStatus('error');
        setErrorBanner(
          'Unable to reach the configured enquiry server. Please dispatch directly via WhatsApp or email below.'
        );
      }
      return;
    }

    // Honest non-fabricated state when no automated server endpoint is configured
    setStatus('dispatch_ready');
  };

  const handleCopyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedEnquiryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Client Enquiry: ${form.service} — ${form.fullName.trim() || 'Website Visitor'}`
  )}&body=${encodeURIComponent(buildFormattedEnquiryText())}`;

  const whatsappHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildFormattedEnquiryText()
  )}`;

  return (
    <section id="contact" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#24784C]">
            Contact &amp; Enquiries
          </p>
          <h2
            className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#153D2B]"
            style={{ textWrap: 'balance' }}
          >
            Connect With {COMPANY_INFO.name}.
          </h2>
          <p className="mt-3 text-base text-[#202820]/78 leading-[1.65]">
            Reach our Head Office in Warri, Delta State or our Lagos office for buying or selling
            farmlands, livestock farming enquiries, farm-goods haulage, and commercial truck
            solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Corporate Contact Details & Address Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-black/8 bg-[#F7F8F4] p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#153D2B]">
                  {COMPANY_INFO.name}
                </h3>
                <div className="mt-1.5 flex items-center gap-2 text-xs font-medium text-[#24784C]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">RC Number: {COMPANY_INFO.rcNumber}</span>
                </div>
              </div>

              <div className="space-y-4 border-t border-black/8 pt-5 text-sm text-[#202820]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#202820]/55">
                      Head Office (Delta State)
                    </p>
                    <p className="mt-0.5 leading-relaxed">{COMPANY_INFO.headOfficeAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8AD55]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#202820]/55">
                      Lagos Address
                    </p>
                    <p className="mt-0.5 leading-relaxed">{COMPANY_INFO.lagosAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#202820]/55">
                      WhatsApp
                    </p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block tabular-nums font-medium text-[#153D2B] underline decoration-[#153D2B]/30 underline-offset-4 hover:text-[#24784C]"
                    >
                      {COMPANY_INFO.whatsappPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#202820]/55">
                      Direct Telephone
                    </p>
                    <div className="mt-1 flex flex-col gap-1 tabular-nums">
                      {COMPANY_INFO.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num}`}
                          className="font-medium text-[#153D2B] hover:text-[#24784C] transition-colors w-fit"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#202820]/55">
                      Corporate Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-0.5 inline-block font-medium text-[#153D2B] underline decoration-[#153D2B]/30 underline-offset-4 hover:text-[#24784C] break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#202820]/55">
                      Website
                    </p>
                    <a
                      href={COMPANY_INFO.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-medium text-[#153D2B] underline decoration-[#153D2B]/30 underline-offset-4 hover:text-[#24784C] break-all"
                    >
                      {COMPANY_INFO.website}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#202820]/55">
                      {COMPANY_INFO.chairmanTitle}
                    </p>
                    <p className="mt-0.5 font-medium text-[#202820]">{COMPANY_INFO.chairman}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Locations Map Card (Search-URL Based — No Invented Coordinates) */}
            <div className="overflow-hidden rounded-2xl border border-black/8 bg-[#153D2B] p-6 text-white space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#D8AD55] uppercase">
                    Office Locations
                  </p>
                  <h4 className="mt-1.5 font-display text-lg font-semibold text-white">
                    Head Office — Warri, Delta State
                  </h4>
                  <p className="mt-1 text-sm text-white/80 leading-relaxed">
                    {COMPANY_INFO.headOfficeShortAddress}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D8AD55]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="border-t border-white/15 pt-4">
                <h4 className="font-display text-base font-semibold text-white">
                  Lagos Office — Eleko Junction
                </h4>
                <p className="mt-1 text-sm text-white/80 leading-relaxed">
                  {COMPANY_INFO.lagosShortAddress}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={COMPANY_INFO.headOfficeMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold tracking-wider text-[#153D2B] uppercase hover:bg-[#F7F8F4] transition-colors"
                >
                  <span>Warri Map</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY_INFO.lagosMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-white/20 transition-colors"
                >
                  <span>Lagos Map</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl('Directions to GreatRich Head Office / Lagos Office')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Client Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-black/8 bg-white p-6 sm:p-8 shadow-sm">
              <h3 className="font-display text-2xl sm:text-[26px] font-semibold tracking-[-0.02em] text-[#153D2B]">
                Send an Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#202820]/70">
                Complete your details below to prepare and submit your corporate service enquiry.
              </p>

              {status === 'error' && errorBanner && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                  <span>{errorBanner}</span>
                </div>
              )}

              {status === 'sent' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Enquiry Submitted</p>
                    <p className="mt-0.5 text-emerald-900/80">
                      Thank you. Your enquiry has been transmitted to our configured corporate
                      endpoint.
                    </p>
                  </div>
                </div>
              )}

              {status === 'dispatch_ready' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#D8AD55]/50 bg-[#F7F8F4] p-5 text-sm text-[#202820]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#24784C]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#153D2B]">
                        Enquiry Validated &amp; Ready to Dispatch
                      </p>
                      <p className="mt-1 text-[#202820]/75 leading-relaxed">
                        Automated email relay is not configured on this static deployment, so your
                        message has not been silently sent yet. Choose a direct channel below to
                        send your validated enquiry immediately:
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#24784C] px-5 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#153D2B] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#153D2B] px-5 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEnquiry}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#202820] hover:bg-black/5 transition-colors cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copied ? 'Copied!' : 'Copy Details'}</span>
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-fullName"
                      className="block text-xs font-semibold tracking-wider text-[#202820]/80 uppercase"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange('fullName')}
                      aria-invalid={Boolean(errors.fullName)}
                      placeholder="e.g. Adebayo Ogunleye"
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#202820] placeholder:text-[#202820]/40 focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-black/15 focus:border-[#24784C] focus:ring-[#24784C]/20'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold tracking-wider text-[#202820]/80 uppercase"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="e.g. 0803 000 0000"
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm tabular-nums text-[#202820] placeholder:text-[#202820]/40 focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-black/15 focus:border-[#24784C] focus:ring-[#24784C]/20'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold tracking-wider text-[#202820]/80 uppercase"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="name@company.com"
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#202820] placeholder:text-[#202820]/40 focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-black/15 focus:border-[#24784C] focus:ring-[#24784C]/20'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-xs font-semibold tracking-wider text-[#202820]/80 uppercase"
                    >
                      Service Interested In
                    </label>
                    <select
                      id="enquiry-service"
                      value={form.service}
                      onChange={handleChange('service')}
                      className="mt-2 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#202820] focus:border-[#24784C] focus:outline-none focus:ring-2 focus:ring-[#24784C]/20"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold tracking-wider text-[#202820]/80 uppercase"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share details about the farmland you wish to buy or sell, livestock requirements, or farm goods haulage route..."
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#202820] placeholder:text-[#202820]/40 focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-black/15 focus:border-[#24784C] focus:ring-[#24784C]/20'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#153D2B] px-7 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#24784C] disabled:opacity-60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153D2B]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{status === 'submitting' ? 'SUBMITTING...' : 'SUBMIT ENQUIRY'}</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(form.service)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#24784C] hover:text-[#153D2B] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Prefer instant WhatsApp chat?</span>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
