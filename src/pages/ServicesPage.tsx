import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function ServicesPage() {
  return (
    <>
  <div id="services-body" data-section="services-body">
    <SectionErrorBoundary name="services-body">
          <AboutTextSplit
      title="Our Clinical Services"
      descriptions={[
        "We provide a comprehensive range of dental solutions including Pediatric Dentistry, Cosmetic Enhancements, Restorative Implants, and Emergency Care. Each treatment is tailored to the unique physiological and emotional needs of our patients.",
      ]}
      primaryButton={{
        text: "Book Appointment",
        href: "/contact",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTextSplit
      title="Our Approach to Excellence"
      descriptions={[
        "At Argumosa Miguel A DDS, we believe that modern dentistry should be a stress-free, restorative experience. We prioritize patient education, preventive care, and advanced dental techniques to ensure long-term oral health.",
        "We continuously invest in state-of-the-art equipment to provide precise diagnostics and comfortable treatments. Our mission is to restore smiles and confidence in a safe, hygienic, and welcoming environment.",
      ]}
      primaryButton={{
        text: "Contact Us",
        href: "/contact",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
