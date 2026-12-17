export const COMPANY_INFO = {
  name: 'GreatRich Property And Food Ltd.',
  shortName: 'GREATRICH',
  subName: 'PROPERTY AND FOOD LTD.',
  rcNumber: '7458299',
  chairman: 'Dr. Santos Ajaka',
  chairmanTitle: 'Chairman / Chief Executive Officer',
  address: 'Eleko Junction, Kayetoro, Near Craineburg, Lagos State, Nigeria.',
  shortAddress: 'Eleko Junction, Kayetoro, Near Craineburg, Lagos.',
  email: 'greatrichprofoodltd@gmail.com',
  phones: ['09130482226', '07054550036', '07036859319'],
  primaryPhone: '09130482226',
  whatsappNumber: '2349130482226',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Eleko+Junction,+Kayetoro,+Near+Craineburg,+Lagos+State,+Nigeria',
  // Optional submission endpoint (e.g. Formspree or custom webhook) via Vite env var.
  // When unconfigured, the enquiry form prepares direct email/WhatsApp dispatch without faking delivery.
  enquiryEndpoint: import.meta.env?.VITE_ENQUIRY_ENDPOINT || '',
  // Configurable social links — left empty until official corporate handles are supplied.
  socialLinks: {
    linkedin: import.meta.env?.VITE_SOCIAL_LINKEDIN || '',
    instagram: import.meta.env?.VITE_SOCIAL_INSTAGRAM || '',
    facebook: import.meta.env?.VITE_SOCIAL_FACEBOOK || '',
    x: import.meta.env?.VITE_SOCIAL_X || '',
  },
};

export function buildWhatsAppUrl(serviceTopic) {
  const base = `https://wa.me/${COMPANY_INFO.whatsappNumber}`;
  const message = serviceTopic
    ? `Hello GreatRich Property And Food Ltd. I am interested in ${serviceTopic}. Please provide more information.`
    : 'Hello GreatRich Property And Food Ltd. I am interested in your services. Please provide more information.';
  return `${base}?text=${encodeURIComponent(message)}`;
}
