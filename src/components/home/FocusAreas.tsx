import Link from "next/link";
import {
  HeartHandshake,
  GraduationCap,
  Wrench,
  Users,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Card from "@/components/shared/Card";
import MotionWrapper from "@/components/shared/MotionWrapper";
import { programmes } from "@/data/programmes";

const iconMap: Record<string, React.ReactNode> = {
  HeartHandshake: <HeartHandshake size={28} />,
  GraduationCap: <GraduationCap size={28} />,
  Wrench: <Wrench size={28} />,
  Users: <Users size={28} />,
};

export default function FocusAreas() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="Our Focus Areas"
            subtitle="Four pillars that guide our charitable work"
          />
        </MotionWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {programmes.map((programme, index) => (
            <MotionWrapper key={programme.id} delay={0.1 * index}>
              <Card className="h-full flex flex-col">
                <div
                  className={`h-2 bg-gradient-to-r ${programme.color}`}
                />
                <div className="p-6 flex flex-col flex-grow">
                  <div className="w-14 h-14 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center mb-5">
                    {iconMap[programme.icon]}
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-purple-900 mb-3">
                    {programme.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                    {programme.shortDescription}
                  </p>
                  <Link
                    href="/programmes"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-purple-700 hover:text-purple-900 transition-colors"
                  >
                    Learn more <ArrowRight size={16} />
                  </Link>
                </div>
              </Card>
            </MotionWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}