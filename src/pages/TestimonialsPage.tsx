import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import TestimonialRatingCards from '@/components/sections/testimonial/TestimonialRatingCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function TestimonialsPage() {
  return (
    <>
  <div id="testimonials-body" data-section="testimonials-body">
    <SectionErrorBoundary name="testimonials-body">
          <TestimonialRatingCards
      tag="Patient Reviews"
      title="Hear from Our Patients"
      description="5.0-star rated clinic providing compassionate dental care in Cape Coral."
      testimonials={[
        {
          name: "Jack Dalbemar",
          role: "Parent",
          quote: "My children have been going to this dentist office since we relocated to Cape Coral and they are amazing! From the reception office to the dentist assistant & dentist; they are simply phenomenal!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/excited-black-manager-showing-thumbs-up-after-successul-negotiation-with-partners-indoor-portrait-asian-employees-with-african-worker-blue-shirt-foreground_197531-25399.jpg",
        },
        {
          name: "Betsy Salvador",
          role: "Parent",
          quote: "Dr Argumosa is by far the best dentist we have ever had. We are so thankful to have found his office! He is kind, explains everything and listens to you as a parent.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-patient-dentist_1303-9361.jpg",
        },
        {
          name: "Diane Rizzitano",
          role: "Parent",
          quote: "Excellent pediatric dental office. I love that they have the kids swish with the 'stain' then brush so they can see where they're missing when they brush.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/real-estate-concept-happy-young-man-searching-home-rent-holding-house-paper-maket-smiling-st_1258-160612.jpg",
        },
        {
          name: "Sarah Miller",
          role: "Patient",
          quote: "Fantastic experience. Dr. Argumosa took the time to explain the procedure and kept me completely comfortable the whole time.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/expressive-senior-man-posing-outdoor_344912-758.jpg",
        },
        {
          name: "Michael Chen",
          role: "Patient",
          quote: "Top-tier pediatric care. My child was scared at first but the staff made them feel right at home instantly.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-young-beautiful-smiling-hipster-woman-trendy-summer-clothes-sexy-carefree-woman-posing-street-background-sunset-positive-model-outdoors-biting-her-lips_158538-20097.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTextSplit
      title="Why Our Patients Trust Us"
      descriptions={[
        "We are deeply grateful for the trust our Cape Coral community places in us. Our commitment to high standards of care, coupled with a gentle approach, has made us a preferred choice for families looking for reliable, long-term dental solutions.",
        "We value honest communication, thorough treatment explanations, and a patient-first philosophy that helps every visitor feel at ease, from the first checkup to the final procedure.",
      ]}
      primaryButton={{
        text: "Book Appointment",
        href: "/contact",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
