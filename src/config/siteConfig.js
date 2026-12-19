export const COMPANY_INFO = {
  name: 'GreatRich Property & Food Ltd',
  shortName: 'GREATRICH',
  subName: 'PROPERTY & FOOD LTD',
  rcNumber: '7458299',
  chairman: 'Dr. Santos B. Ajaka',
  chairmanTitle: 'Chairman / Managing Director',
  chairmanPhoto: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_2.48.13_PM_dee86661.jpeg',
  secretary: 'Deborah Agiamah',
  secretaryTitle: 'Company Secretary',
  secretaryPhoto: '/assets/aistudio/Gemini_Generated_Image__1__09ee38ab.jpeg',
  leadership: [
    {
      name: 'Dr. Santos B. Ajaka',
      role: 'Chairman / Managing Director',
      photo: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_2.48.13_PM_dee86661.jpeg',
      frameClass: 'bg-white pt-3 px-2',
      imgClass: 'h-full w-full object-contain object-bottom',
    },
    {
      name: 'Deborah Agiamah',
      role: 'Company Secretary',
      photo: '/assets/aistudio/Gemini_Generated_Image__1__09ee38ab.jpeg',
      frameClass: 'bg-[#F7F8F4]',
      imgClass: 'h-full w-full object-cover object-[50%_18%]',
    },
  ],
  headOfficeAddress:
    'DSC Estate, Port Harcourt Drive, Samaru Junction, Near Shell Qtrs, Orhuworun LGA, Warri, Delta State, Nigeria.',
  headOfficeShortAddress:
    'DSC Estate, Port Harcourt Drive, Samaru Junction, Near Shell Qtrs, Orhuworun LGA, Warri, Delta State.',
  headOfficeMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=DSC+Estate,+Port+Harcourt+Drive,+Samaru+Junction,+Orhuworun,+Warri,+Delta+State,+Nigeria',
  lagosAddress: 'Eleko Junction, Kayetoro, Near Craineburg, Lagos State, Nigeria.',
  lagosShortAddress: 'Eleko Junction, Kayetoro, Near Craineburg, Lagos.',
  lagosMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Eleko+Junction,+Kayetoro,+Near+Craineburg,+Lagos+State,+Nigeria',
  // Backwards-compatible defaults pointing to Head Office
  address:
    'DSC Estate, Port Harcourt Drive, Samaru Junction, Near Shell Qtrs, Orhuworun LGA, Warri, Delta State, Nigeria.',
  shortAddress:
    'DSC Estate, Port Harcourt Drive, Samaru Junction, Near Shell Qtrs, Orhuworun LGA, Warri, Delta State.',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=DSC+Estate,+Port+Harcourt+Drive,+Samaru+Junction,+Orhuworun,+Warri,+Delta+State,+Nigeria',
  email: 'greatrichprofoodltd@gmail.com',
  website: 'www.greatrichpropertyandltd.com',
  websiteUrl: 'https://www.greatrichpropertyandltd.com',
  phones: ['09130482226', '07054550036'],
  whatsappPhone: '09130482226',
  secondaryPhone: '07054550036',
  primaryPhone: '09130482226',
  whatsappNumber: '2349130482226',
  // Optional submission endpoint (e.g. Formspree or custom webhook) via Vite env var.
  // When unconfigured, the enquiry form prepares direct email/WhatsApp dispatch without faking delivery.
  enquiryEndpoint: import.meta.env?.VITE_ENQUIRY_ENDPOINT || '',
  // Configurable social links matching the platforms on the official business card.
  // Left empty until official profile URLs are supplied.
  socialLinks: {
    facebook: import.meta.env?.VITE_SOCIAL_FACEBOOK || '',
    instagram: import.meta.env?.VITE_SOCIAL_INSTAGRAM || '',
    tiktok: import.meta.env?.VITE_SOCIAL_TIKTOK || '',
    youtube: import.meta.env?.VITE_SOCIAL_YOUTUBE || '',
    linkedin: import.meta.env?.VITE_SOCIAL_LINKEDIN || '',
  },
};

export function buildWhatsAppUrl(serviceTopic) {
  const base = `https://wa.me/${COMPANY_INFO.whatsappNumber}`;
  const message = serviceTopic
    ? `Hello GreatRich Property & Food Ltd. I am interested in ${serviceTopic}. Please provide more information.`
    : 'Hello GreatRich Property & Food Ltd. I am interested in your services. Please provide more information.';
  return `${base}?text=${encodeURIComponent(message)}`;
}
