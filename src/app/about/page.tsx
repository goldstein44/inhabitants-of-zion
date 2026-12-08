import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import MotionWrapper from "@/components/shared/MotionWrapper";
import { siteConfig } from "@/data/site-config";
import { programmes } from "@/data/programmes";
import {
  HeartHandshake,
  GraduationCap,
  Wrench,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Inhabitants of Zion Charitable Foundation — our mission, purpose and commitment to empowering widows, women and children in Lagos, Nigeria.",
};

const iconMap: Record<string, React.ReactNode> = {
  HeartHandshake: <HeartHandshake size={24} />,
  GraduationCap: <GraduationCap size={24} />,
  Wrench: <Wrench size={24} />,
  Users: <Users size={24} />,
};

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 py-16 md:py-20">
        <Container>
          <MotionWrapper>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white text-center">
              About Us
            </h1>
            <p className="mt-4 text-purple-100 text-center max-w-2xl mx-auto text-lg">
              Committed to restoring dignity and creating opportunity
            </p>
          </MotionWrapper>
        </Container>
      </section>

      <section className="py-16 md:py-24 bg-cream-100">
        <Container size="narrow">
          <MotionWrapper>
            <SectionHeading title="Who We Are" centered={false} />
            <div className="prose prose-lg max-w-none text-gray-700 space-y-5">
              <p>
                <strong className="text-purple-800">
                  {siteConfig.organisationName}
                </strong>{" "}
                is a charitable organisation based in Ajah, Lagos State,
                Nigeria. We exist to stand with widows, disadvantaged women and
                children who face significant barriers to stability, education
                and economic progress.
              </p>
              <p>
                Our work is rooted in the conviction that practical support,
                delivered with dignity and compassion, can open pathways to a
                better future. We focus on interventions that address both
                immediate welfare needs and longer-term empowerment through
                education and skills development.
              </p>
            </div>
          </MotionWrapper>
        </Container>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <Container size="narrow">
          <MotionWrapper>
            <SectionHeading title="Our Mission" centered={false} />
            <blockquote className="border-l-4 border-gold-500 pl-6 py-2">
              <p className="text-xl md:text-2xl font-playfair text-purple-900 leading-relaxed">
                {siteConfig.mission}
              </p>
            </blockquote>
          </MotionWrapper>
        </Container>
      </section>

      <section className="py-16 md:py-20 bg-cream-100">
        <Container size="narrow">
          <MotionWrapper>
            <SectionHeading title="Our Purpose" centered={false} />
            <div className="space-y-5 text-gray-700 text-lg leading-relaxed">
              <p>
                We exist to provide meaningful support to individuals and
                families who might otherwise be overlooked. Our purpose is
                expressed through practical action — relief when needed,
                educational encouragement, skills pathways and community
                presence.
              </p>
              <p>
                We are intentional about treating every person we serve with
                respect. Support is never merely transactional; it is offered in
                recognition of shared humanity and the potential that exists in
                every life.
              </p>
            </div>
          </MotionWrapper>
        </Container>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <Container size="narrow">
          <MotionWrapper>
            <SectionHeading title="Our Values & Commitment" centered={false} />
            <ul className="space-y-4 text-gray-700 text-lg">
              <li className="flex gap-3">
                <span className="text-gold-500 font-bold">•</span>
                <span>
                  <strong className="text-purple-800">Compassion</strong> —
                  responding to need with genuine care and empathy.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold-500 font-bold">•</span>
                <span>
                  <strong className="text-purple-800">Dignity</strong> —
                  ensuring every interaction affirms the worth of the person we
                  serve.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold-500 font-bold">•</span>
                <span>
                  <strong className="text-purple-800">Integrity</strong> —
                  handling resources and relationships with honesty and
                  accountability.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold-500 font-bold">•</span>
                <span>
                  <strong className="text-purple-800">Hope</strong> — believing
                  that practical support can open new possibilities for the
                  future.
                </span>
              </li>
            </ul>
          </MotionWrapper>
        </Container>
      </section>

      <section className="py-16 md:py-20 bg-cream-100">
        <Container>
          <MotionWrapper>
            <SectionHeading
              title="Who We Support"
              subtitle="The people at the centre of our work"
            />
          </MotionWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              "Widows carrying the responsibility of providing for their families",
              "Disadvantaged women seeking pathways to stability and growth",
              "Children from vulnerable homes who need educational support",
              "Families facing significant hardship within our communities",
            ].map((item, i) => (
              <MotionWrapper key={i} delay={0.1 * i}>
                <div className="bg-white rounded-xl p-5 border border-purple-50 shadow-sm">
                  <p className="text-gray-700">{item}</p>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <Container>
          <MotionWrapper>
            <SectionHeading
              title="Our Focus Areas"
              subtitle="The pillars that guide our interventions"
            />
          </MotionWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {programmes.map((p, i) => (
              <MotionWrapper key={p.id} delay={0.1 * i}>
                <div className="flex gap-4 p-5 rounded-xl bg-cream-100 border border-purple-50">
                  <div className="w-12 h-12 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                    {iconMap[p.icon]}
                  </div>
                  <div>
                    <h3 className="font-playfair font-bold text-purple-900">
                      {p.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {p.shortDescription}
                    </p>
                  </div>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}