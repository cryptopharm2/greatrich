import PageHeader from '../components/PageHeader.jsx';
import ContactSection from '../components/ContactSection.jsx';
import { IMAGES } from '../data/servicesData.js';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Speak With GreatRich Property And Food Ltd."
        description="Reach our corporate office in Eleko Junction, Lagos State for farmland buying or selling, livestock farming, farm-goods haulage, and truck enquiries."
        image={IMAGES.heroAgroHaulage}
        imageAlt="GreatRich commercial agro-logistics truck beside farmlands"
      />
      <ContactSection />
    </>
  );
}
