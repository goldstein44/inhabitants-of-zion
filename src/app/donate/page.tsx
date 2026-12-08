import type { Metadata } from "next";
import { Copy, MessageCircle, Phone } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import MotionWrapper from "@/components/shared/MotionWrapper";
import Button from "@/components/shared/Button";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Inhabitants of Zion Charitable Foundation. Your donations help empower widows, women and children in Lagos, Nigeria.",
};

export default function DonatePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 py-16 md:py-20">
        <Container>
          <MotionWrapper>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white text-center">
              Donate
            </h1>
            <p className="mt-4 text-purple-100 text-center max-w-2xl mx-auto text-lg">
              Your generosity helps us restore hope and open doors to a better
              future
            </p>
          </MotionWrapper>
        </Container>
      </section>

      <section className="py-16 md:py-24 bg-cream-100">
        <Container size="narrow">
          <MotionWrapper>
            <SectionHeading
              title="How Your Donation Helps"
              subtitle="Every contribution is directed toward practical support"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {[
                "Relief and welfare support for widows and vulnerable families",
                "Educational assistance for children from disadvantaged homes",
                "Skills development pathways for women",
                "Community outreach and encouragement visits",
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-4 border border-purple-50 text-gray-700 text-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          </MotionWrapper>

          <MotionWrapper delay={0.15}>
            <div className="bg-white rounded-2xl border border-purple-100 shadow-md overflow-hidden">
              <div className="bg-purple-900 px-6 py-4">
                <h2 className="font-playfair text-xl font-bold text-white">
                  Bank Transfer Details
                </h2>
              </div>
              <div className="p-6 md:p-8">
                {siteConfig.bankDetails ? (
                  <div className="space-y-5">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Bank Name</p>
                      <p className="text-lg font-medium text-gray-900">
                        {siteConfig.bankDetails.bankName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Account Name</p>
                      <p className="text-lg font-medium text-gray-900">
                        {siteConfig.bankDetails.accountName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">
                        Account Number
                      </p>
                      <div className="flex items-center gap-3">
                        <p className="text-2xl font-bold text-purple-900 tracking-wider">
                          {siteConfig.bankDetails.accountNumber}
                        </p>
                        {/* Copy button can be enhanced with client-side JS later */}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                      <span className="text-2xl">⏳</span>
                    </div>
                    <h3 className="font-playfair text-xl font-bold text-purple-900 mb-3">
                      Banking Details Coming Soon
                    </h3>
                    <p className="text-gray-600 leading-relaxed max-w-md mx-auto">
                      {siteConfig.donationNotice}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </MotionWrapper>

          <MotionWrapper delay={0.25}>
            <div className="mt-12 text-center">
              <p className="text-gray-600 mb-6">
                Prefer to speak with us about your donation?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  href={siteConfig.whatsappLink}
                  variant="whatsapp"
                  external
                >
                  <MessageCircle size={18} className="mr-2" />
                  WhatsApp Us
                </Button>
                <Button href={siteConfig.phoneTel} variant="secondary" external>
                  <Phone size={18} className="mr-2" />
                  Call {siteConfig.phone}
                </Button>
              </div>
            </div>
          </MotionWrapper>
        </Container>
      </section>
    </>
  );
}