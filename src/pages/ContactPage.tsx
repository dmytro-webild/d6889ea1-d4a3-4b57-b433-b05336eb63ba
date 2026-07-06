import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function ContactPage() {
  return (
    <>
  <div id="contact-body" data-section="contact-body">
    <SectionErrorBoundary name="contact-body">
          <ContactCta
      tag="Visit Us"
      text="Visit us at 1508 SE 12th Terrace, Cape Coral, FL 33990. Call us now at +1 239-322-5222 to schedule your visit."
      primaryButton={{
        text: "Call Now: +1 239-322-5222",
        href: "tel:+12393225222",
      }}
      secondaryButton={{
        text: "Get Directions",
        href: "https://maps.google.com",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTextSplit
      title="We Are Here For You"
      descriptions={[
        "If you have questions regarding your upcoming treatment, dental insurance coverage, or general inquiries, our friendly front office team is ready to assist you. We are dedicated to ensuring your experience is seamless from booking to post-care.",
        "We understand that visiting the dentist can feel daunting for some patients, which is why we emphasize a calm, supportive environment. Reach out to us today to get the care you and your family deserve.",
      ]}
      primaryButton={{
        text: "Book Now",
        href: "/contact",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
