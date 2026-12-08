import type { Metadata } from "next";
import {
  HeartHandshake,
  GraduationCap,
  Wrench,
  Users,
} from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import MotionWrapper from "@/components/shared/MotionWrapper";
import Button from "@/components/shared/Button";
import { programmes } from "@/data/programmes";

export const metadata: Metadata = {
  title: "Our Programmes",
  description:
    "Explore the four focus areas of Inhabitants of Zion Charitable Foundation: Women & Widow Empowerment, Education & Scholarships, Skills Development, and Welfare & Community Support.",
};

const iconMap: Record<string, React.ReactNode> = {
  HeartHandshake: <HeartHandshake size={32} />,
  GraduationCap: <GraduationCap size={32} />,
  Wrench: <Wrench size={32} />,
  Users: <Users size={32} />,
};

export default function ProgrammesPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 py-16 md:py-20">
        <Container>
          <MotionWrapper>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white text-center">
              Our Programmes
            </h1>
            <p className="mt-4 text-purple-100 text-center max-w-2xl mx-auto text-lg">
              Four focused areas through which we serve widows, women and
              children
            </p>
          </MotionWrapper>
        </Container>
      </section>

      <section className="py-16 md:py-24 bg-cream-100">
        <Container>
          <div className="space-y-16 md:space-y-24">
            {programmes.map((programme, index) => (
              <MotionWrapper key={programme.id} delay={0.1}>
                <div
                  className={`flex flex-col ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
                  } gap-8 lg:gap-12 items-center`}
                >
                  <div className="w-full lg:w-1/2">
                    <div
                      className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${programme.color} flex items-center justify-center`}
                    >
                      <div className="text-white/90">
                        {iconMap[programme.icon]}
                      </div>
                    </div>
                  </div>
                  <div className="w-full lg:w-1/2">
                    <div className="w-14 h-14 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-5">
                      {iconMap[programme.icon]}
                    </div>
                    <h2 className="font-playfair text-3xl md:text-4xl font-bold text-purple-900 mb-4">
                      {programme.title}
                    </h2>
                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                      {programme.description}
                    </p>
                    <p className="text-sm text-gray-500 italic">
                      This programme area reflects the Foundation’s intended
                      focus. Specific activities are developed and expanded as
                      capacity and resources grow.
                    </p>
                  </div>
                </div>
              </MotionWrapper>
            ))}
          </div>

          <MotionWrapper delay={0.2}>
            <div className="mt-20 text-center">
              <p className="text-gray-600 mb-6 max-w-xl mx-auto">
                Would you like to support any of these focus areas?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button href="/get-involved" variant="primary">
                  Get Involved
                </Button>
                <Button href="/donate" variant="gold">
                  Donate
                </Button>
              </div>
            </div>
          </MotionWrapper>
        </Container>
      </section>
    </>
  );
}