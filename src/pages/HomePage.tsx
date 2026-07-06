import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesBorderGlow from '@/components/sections/features/FeaturesBorderGlow';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroSplitVerticalMarquee from '@/components/sections/hero/HeroSplitVerticalMarquee';
import { Shield, Sparkles, Star } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplitVerticalMarquee
      tag="Expert Dental Care in Cape Coral"
      title="Your Smile is Our Passion"
      description="Providing high-quality dental care in a warm, friendly, and family-oriented environment. We treat every patient like our own family."
      primaryButton={{
        text: "Book Appointment",
        href: "/contact",
      }}
      secondaryButton={{
        text: "Our Services",
        href: "/services",
      }}
      leftItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-african-american-man-guy-visiting-dentist-s-office-prevention-oral-cavity-man-famale-doctor-while-checkup-teeth_1157-42060.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/patient-red-glasses-sits-chair-dentist-office-while-doctor-whiten-her-teeth_8353-1665.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/rear-view-dentist-standing-front-boy-sitting-dental-chair_23-2147905994.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-dentist-showing-patient-dental-xray-dentistry-concept_169016-67468.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/male-doctor-portrait-with-medical-mask_23-2148947581.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-hispanic-girl-smiling-happy-standing-city_839833-23259.jpg",
        },
      ]}
      rightItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-hospital-reception-diverse-group-people-waiting-doctor-appointment-while-talking-about-medical-problems-professional-nurse-checking-appointment-mother-child_482257-45912.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-showing-dental-jaw-female-patient-clinic_23-2147862036.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/moisturizing-cream-is-essential-our-skin_329181-7842.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-lady-showing-thumbs-up-t-shirt-looking-happ-isolated_176474-81260.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-dentist-wearing-blue-uniform-standing-dentist-clinic_613910-18496.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-performing-teeth-whitening_23-2148396218.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesBorderGlow
      tag="Why Choose Us"
      title="Experience Excellence in Dentistry"
      description="We combine state-of-the-art technology with compassionate care to ensure your visits are comfortable, safe, and effective."
      features={[
        {
          icon: Sparkles,
          title: "Pediatric Specialists",
          description: "Expert pediatric dental care in a welcoming, stress-free environment for kids.",
        },
        {
          icon: Shield,
          title: "Advanced Diagnostics",
          description: "State-of-the-art diagnostic tools for accurate assessment and personalized treatment.",
        },
        {
          icon: Star,
          title: "5-Star Patient Experience",
          description: "Highly rated by families in Cape Coral for our warmth, kindness, and professional service.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services-list" data-section="services-list">
    <SectionErrorBoundary name="services-list">
          <FeaturesRevealCardsBento
      tag="Comprehensive Dental Services"
      title="Comprehensive Care For All Ages"
      description="From pediatric checkups to restorative surgery, we offer a full suite of dental services to keep your family healthy."
      items={[
        {
          title: "Pediatric Dentistry",
          description: "Specialized care for infants, children, and teenagers.",
          href: "/services",
          imageSrc: "http://img.b2bpic.net/free-photo/pediatric-dentist-talking-with-little-girl-dental-office_651396-2539.jpg",
        },
        {
          title: "General Cleaning",
          description: "Thorough professional cleanings and hygiene education.",
          href: "/services",
          imageSrc: "http://img.b2bpic.net/free-photo/filling-lamp-care-medicine-mouth_1303-527.jpg",
        },
        {
          title: "Dental Implants",
          description: "Advanced solutions for missing teeth.",
          href: "/services",
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-process-dental-services-dental-office-dental-treatment_1321-2955.jpg",
        },
        {
          title: "Cosmetic Dentistry",
          description: "Whitening, veneers, and smile makeovers.",
          href: "/services",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-beautiful-spacious-dental-clinic_8353-9586.jpg",
        },
        {
          title: "Emergency Care",
          description: "Prompt attention when you need it most.",
          href: "/services",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-man-white-shirt-blue-gloves-with-blue-mask-blue-space_140725-11157.jpg",
        },
        {
          title: "Preventative Care",
          description: "Sealants, fluoride, and regular exams.",
          href: "/services",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-colleagues-work-break-time_23-2149308456.jpg",
        },
        {
          title: "Oral Surgery",
          description: "Professional surgical procedures in safety.",
          href: "/services",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-father-hugging-his-daughter_1098-3818.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSplitMedia
      tag="Common Questions"
      title="Insurance & Financing"
      description="We are committed to making quality dental care accessible to all families in our community."
      items={[
        {
          question: "What dental insurance do you accept?",
          answer: "We work with a variety of insurance plans. Please contact our front office for specifics.",
        },
        {
          question: "Do you offer pediatric services?",
          answer: "Yes, we are highly experienced in pediatric dentistry and focus on positive patient experiences.",
        },
        {
          question: "How can I schedule an appointment?",
          answer: "You can call us directly at +1 239-322-5222 or book via our contact form.",
        },
        {
          question: "What is the 'stain' test?",
          answer: "We use a disclosing solution to show kids exactly where they need to brush better, turning cleaning into a fun learning moment.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/patient-dentist_624325-1625.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="cta" data-section="cta">
    <SectionErrorBoundary name="cta">
          <ContactCta
      tag="Start Your Smile Journey"
      text="Ready to prioritize your oral health? Join the hundreds of happy patients at Argumosa Miguel A DDS."
      primaryButton={{
        text: "Book Appointment Now",
        href: "/contact",
      }}
      secondaryButton={{
        text: "Learn More",
        href: "/services",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
