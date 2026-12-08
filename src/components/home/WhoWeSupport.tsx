import { Heart, Users, Baby, Home } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import MotionWrapper from "@/components/shared/MotionWrapper";

const groups = [
  {
    icon: <Heart size={28} />,
    title: "Widows",
    description:
      "Women who have lost their spouses and often carry the full weight of providing for their families.",
  },
  {
    icon: <Users size={28} />,
    title: "Disadvantaged Women",
    description:
      "Women facing economic hardship, limited opportunities or social barriers to progress.",
  },
  {
    icon: <Baby size={28} />,
    title: "Children",
    description:
      "Young ones from vulnerable homes who need support to remain in school and grow with hope.",
  },
  {
    icon: <Home size={28} />,
    title: "Vulnerable Families",
    description:
      "Households experiencing significant challenges that threaten their stability and wellbeing.",
  },
];

export default function WhoWeSupport() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="Who We Support"
            subtitle="The people at the heart of everything we do"
          />
        </MotionWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {groups.map((group, index) => (
            <MotionWrapper key={group.title} delay={0.1 * index}>
              <div className="text-center p-6 rounded-2xl bg-cream-100 border border-purple-50 h-full">
                <div className="w-14 h-14 mx-auto rounded-full bg-purple-100 text-purple-700 flex items-center justify-center mb-5">
                  {group.icon}
                </div>
                <h3 className="font-playfair text-xl font-bold text-purple-900 mb-3">
                  {group.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {group.description}
                </p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}