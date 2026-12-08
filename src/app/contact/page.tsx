import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import MotionWrapper from "@/components/shared/MotionWrapper";
import Button from "@/components/shared/Button";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Inhabitants of Zion Charitable Foundation. Call, WhatsApp or email us. Located in Ajah, Lagos State, Nigeria.",
};

export default function ContactPage() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.address
  )}`;

  return (
    <>
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 py-16 md:py-20">
        <Container>
          <MotionWrapper>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white text-center">
              Contact Us
            </h1>
            <p className="mt-4 text-purple-100 text-center max-w-2xl mx-auto text-lg">
              We would love to hear from you
            </p>
          </MotionWrapper>
        </Container>
      </section>

      <section className="py-16 md:py-24 bg-cream-100">
        <Container>
          <MotionWrapper>
            <SectionHeading
              title="Reach Out"
              subtitle="All communication is through phone, WhatsApp and email"
            />
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <MotionWrapper delay={0.1}>
              <a
                href={siteConfig.phoneTel}
                className="block bg-white rounded-2xl p-6 border border-purple-50 shadow-sm hover:shadow-md transition-shadow h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
                  <Phone size={24} />
                </div>
                <h3 className="font-playfair text-lg font-bold text-purple-900 mb-1">
                  Phone / Call
                </h3>
                <p className="text-gray-600">{siteConfig.phone}</p>
              </a>
            </MotionWrapper>

            <MotionWrapper delay={0.15}>
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white rounded-2xl p-6 border border-purple-50 shadow-sm hover:shadow-md transition-shadow h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-green-100 text-green-700 flex items-center justify-center mb-4">
                  <MessageCircle size={24} />
                </div>
                <h3 className="font-playfair text-lg font-bold text-purple-900 mb-1">
                  WhatsApp
                </h3>
                <p className="text-gray-600">{siteConfig.whatsapp}</p>
              </a>
            </MotionWrapper>

            <MotionWrapper delay={0.2}>
              <a
                href={`mailto:${siteConfig.email}`}
                className="block bg-white rounded-2xl p-6 border border-purple-50 shadow-sm hover:shadow-md transition-shadow h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                  <Mail size={24} />
                </div>
                <h3 className="font-playfair text-lg font-bold text-purple-900 mb-1">
                  Email
                </h3>
                <p className="text-gray-600 break-all">{siteConfig.email}</p>
              </a>
            </MotionWrapper>

            <MotionWrapper delay={0.25}>
              <div className="bg-white rounded-2xl p-6 border border-purple-50 shadow-sm h-full">
                <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center mb-4">
                  <MapPin size={24} />
                </div>
                <h3 className="font-playfair text-lg font-bold text-purple-900 mb-1">
                  Address
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {siteConfig.address}
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-sm font-medium text-purple-700 hover:text-purple-900"
                >
                  Open in Google Maps →
                </a>
              </div>
            </MotionWrapper>
          </div>

          <MotionWrapper delay={0.3}>
            <div className="mt-14 text-center">
              <Button
                href={siteConfig.whatsappLink}
                variant="whatsapp"
                size="lg"
                external
              >
                <MessageCircle size={20} className="mr-2" />
                Start a WhatsApp Conversation
              </Button>
            </div>
          </MotionWrapper>
        </Container>
      </section>
    </>
  );
}