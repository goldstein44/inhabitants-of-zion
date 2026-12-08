import { MessageCircle } from "lucide-react";
import Container from "@/components/shared/Container";
import Button from "@/components/shared/Button";
import MotionWrapper from "@/components/shared/MotionWrapper";
import { siteConfig } from "@/data/site-config";

export default function WhatsAppCTA() {
  return (
    <section className="py-12 bg-white border-t border-purple-50">
      <Container>
        <MotionWrapper>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-green-50 rounded-2xl p-6 md:p-8 border border-green-100">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                <MessageCircle size={28} />
              </div>
              <div>
                <h3 className="font-playfair text-xl font-bold text-gray-900">
                  Prefer to chat?
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  Reach us directly on WhatsApp for enquiries or support.
                </p>
              </div>
            </div>
            <Button
              href={siteConfig.whatsappLink}
              variant="whatsapp"
              external
              className="shrink-0"
            >
              Message on WhatsApp
            </Button>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}