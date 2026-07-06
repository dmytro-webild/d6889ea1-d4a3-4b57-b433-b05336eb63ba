import FooterMinimal from '@/components/sections/footer/FooterMinimal';
import NavbarFullscreenStatic from '@/components/ui/NavbarFullscreenStatic';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Facebook, Instagram, MapPin } from "lucide-react";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Home",
    "href": "/"
  },
  {
    "name": "Services",
    "href": "/services"
  },
  {
    "name": "Testimonials",
    "href": "/testimonials"
  },
  {
    "name": "Contact",
    "href": "/contact"
  },
  {
    "name": "Hero",
    "href": "#hero"
  },
  {
    "name": "Features",
    "href": "#features"
  },
  {
    "name": "Services List",
    "href": "#services-list"
  }
];

  return (
    <StyleProvider buttonVariant="expand" siteBackground="gridDots" heroBackground="cornerGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFullscreenStatic
      logo="Argumosa Miguel A DDS"
      ctaButton={{
        text: "Book Appointment",
        href: "/contact",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterMinimal
      brand="Argumosa Miguel A DDS | 1508 SE 12th Terrace, Cape Coral, FL 33990 | +1 239-322-5222"
      copyright="© 2024 Argumosa Miguel A DDS. All rights reserved."
      socialLinks={[
        {
          icon: Facebook,
          href: "#",
        },
        {
          icon: Instagram,
          href: "#",
        },
        {
          icon: MapPin,
          href: "https://maps.google.com",
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
