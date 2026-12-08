import type { Metadata } from "next";
import { Heart, BookOpen, Users, HandHeart, MessageCircle } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import MotionWrapper from "@/components/shared/MotionWrapper";
import Button from "@/components/shared/Button";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Discover ways to support Inhabitants of Zion Charitable Foundation — through financial contributions, educational support, women empowerment and community welfare.",
};

const ways = [
  {
    icon: <Heart size={28} />,
    title: "Financial Contributions",
    description:
      "Your financial support enables us to provide practical assistance to widows, women and children. Every contribution, regardless of size, strengthens our capacity to respond to need.",
  },
  {
    icon: <BookOpen size={28} />,
    title: "Educational Support",
    description:
      "Help us keep children in school and open learning opportunities for young people from vulnerable homes. Educational encouragement is one of the most lasting gifts we can offer.",
  },
  {
    icon: <Users size={28} />,
    title: "Women Empowerment",
    description:
      "Support programmes that help widows and disadvantaged women move toward greater stability and economic resilience through practical assistance and skills pathways.",
  },
  {
    icon: <HandHeart size={28} />,
    title: "Community Welfare",
    description:
      "Contribute to welfare interventions that meet immediate needs within our communities while affirming the dignity of every person we serve.",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 py-16 md:py-20">
        <Container>
          <MotionWrapper>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white text-center">
              Get Involved
            </h1>
            <p className="mt-4 text-purple-100 text-center max-w-2xl mx-auto text-lg">
              Partner with us in empowering widows, women and children
            </p>
          </MotionWrapper>
        </Container>
      </section>

      <section className="py-16 md:py-24 bg-cream-100">
        <Container>
          <MotionWrapper>
            <SectionHeading
              title="Ways You Can Support"
              subtitle="There are many meaningful ways to stand with us"
            />
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ways.map((way, index) => (
              <MotionWrapper key={way.title} delay={0.1 * index}>
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-purple-50 shadow-sm h-full">
                  <div className="w-14 h-14 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-5">
                    {way.icon}
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-purple-900 mb-3">
                    {way.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {way.description}
                  </p>
                </div>
              </MotionWrapper>
            ))}
          </div>

          <MotionWrapper delay={0.3}>
            <div className="mt-16 bg-purple-900 rounded-2xl p-8 md:p-12 text-center text-white">
              <h2 className="font-playfair text-2xl md:text-3xl font-bold mb-4">
                Ready to make a difference?
              </h2>
              <p className="text-purple-100 max-w-xl mx-auto mb-8">
                Reach out to us directly. We would be glad to share more about
                current needs and how your support can help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button href="/donate" variant="gold" size="lg">
                  Donate
                </Button>
                <Button
                  href={siteConfig.whatsappLink}
                  variant="whatsapp"
                  size="lg"
                  external
                >
                  <MessageCircle size={20} className="mr-2" />
                  Chat on WhatsApp
                </Button>
              </div>
            </div>
          </MotionWrapper>
        </Container>
      </section>
    </>
  );
}