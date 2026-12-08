import Container from "@/components/shared/Container";
import MotionWrapper from "@/components/shared/MotionWrapper";
import { siteConfig } from "@/data/site-config";

export default function MissionSection() {
  return (
    <section className="py-16 md:py-24 bg-purple-900 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/30 rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <MotionWrapper>
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wide text-gold-300 bg-white/10 rounded-full border border-gold-400/30">
              Our Mission
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {siteConfig.mission}
            </h2>
          </MotionWrapper>
        </div>
      </Container>
    </section>
  );
}