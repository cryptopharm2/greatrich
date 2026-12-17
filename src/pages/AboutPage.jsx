import PageHeader from '../components/PageHeader.jsx';
import AboutSection from '../components/AboutSection.jsx';
import WhyChooseAndCta from '../components/WhyChooseAndCta.jsx';
import { IMAGES } from '../data/servicesData.js';

export default function AboutPage({ onNavigatePage }) {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Connecting Land, Livestock, and Agricultural Supply Chains"
        description="Learn about GreatRich Property And Food Ltd., our registered corporate mandate, and executive leadership."
        image={IMAGES.farmlandEstate}
        imageAlt="GreatRich farmland estate landscape"
      />
      <AboutSection onNavigateSection={onNavigatePage} defaultExpanded />
      <WhyChooseAndCta onNavigateSection={onNavigatePage} />
    </>
  );
}
