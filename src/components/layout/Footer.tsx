import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Logo from "@/components/branding/Logo";
import { siteConfig } from "@/data/site-config";
import Container from "@/components/shared/Container";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/programmes", label: "Our Programmes" },
  { href: "/impact", label: "Our Impact" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact" },
];

const focusAreas = [
  "Women & Widow Empowerment",
  "Education & Scholarships",
  "Skills Development",
  "Welfare & Community Support",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-purple-900 text-white">
      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="footer" />
            <p className="mt-5 text-purple-100 text-sm leading-relaxed max-w-xs">
              Empowering widows, women and children through support, education
              and skills development in Lagos, Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-lg font-semibold text-gold-400 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-purple-100 hover:text-gold-300 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus Areas */}
          <div>
            <h3 className="font-playfair text-lg font-semibold text-gold-400 mb-5">
              Focus Areas
            </h3>
            <ul className="space-y-3">
              {focusAreas.map((area) => (
                <li key={area} className="text-purple-100 text-sm">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-playfair text-lg font-semibold text-gold-400 mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={siteConfig.phoneTel}
                  className="flex items-start gap-3 text-purple-100 hover:text-gold-300 transition-colors text-sm"
                >
                  <Phone size={18} className="mt-0.5 shrink-0" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-purple-100 hover:text-gold-300 transition-colors text-sm"
                >
                  <MessageCircle size={18} className="mt-0.5 shrink-0" />
                  <span>WhatsApp: {siteConfig.whatsapp}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 text-purple-100 hover:text-gold-300 transition-colors text-sm"
                >
                  <Mail size={18} className="mt-0.5 shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-purple-100 text-sm">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span>{siteConfig.addressShort}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-purple-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-purple-200 text-sm text-center sm:text-left">
            © {currentYear} {siteConfig.organisationName}. All rights reserved.
          </p>
          <p className="text-purple-300 text-xs">
            Built with care for the communities we serve.
          </p>
        </div>
      </Container>
    </footer>
  );
}