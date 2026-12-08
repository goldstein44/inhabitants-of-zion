import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Button from "@/components/shared/Button";
import MotionWrapper from "@/components/shared/MotionWrapper";

export default function GetInvolvedTeaser() {
  return (
    <section className="py-16 md:py-24 bg-cream-100">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="Get Involved"
            subtitle="Your support helps us reach more widows, women and children"
          />
        </MotionWrapper>

        <MotionWrapper delay={0.15}>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Whether through financial contributions, encouragement or simply
              sharing our work, every act of support strengthens our capacity to
              serve. We welcome individuals and organisations who share our
              commitment to compassionate action.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/get-involved" variant="primary" size="lg">
                Ways to Support
              </Button>
              <Button href="/donate" variant="gold" size="lg">
                Make a Donation
              </Button>
            </div>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}