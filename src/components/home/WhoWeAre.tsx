import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import MotionWrapper from "@/components/shared/MotionWrapper";
import { siteConfig } from "@/data/site-config";

export default function WhoWeAre() {
  return (
    <section className="py-16 md:py-24 bg-cream-100">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="Who We Are"
            subtitle="A charitable foundation committed to restoring dignity and creating opportunity"
          />
        </MotionWrapper>

        <MotionWrapper delay={0.15}>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-700 leading-relaxed">
              <strong className="text-purple-800">
                {siteConfig.organisationName}
              </strong>{" "}
              exists to stand with widows, disadvantaged women and children who
              face significant barriers to stability and growth. We believe that
              practical support, delivered with compassion and respect, can open
              doors to a better future.
            </p>
            <p className="mt-5 text-lg text-gray-700 leading-relaxed">
              Based in Ajah, Lagos, we focus on interventions that address both
              immediate needs and longer-term pathways to empowerment through
              education, skills and community support.
            </p>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}