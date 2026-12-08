import Link from "next/link";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";
import MotionWrapper from "@/components/shared/MotionWrapper";
import { getLatestImpactStories } from "@/data/impact-stories";
import { formatDate } from "@/lib/utils";

export default function RecentImpact() {
  const stories = getLatestImpactStories(3);

  return (
    <section className="py-16 md:py-24 bg-cream-200">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="Recent Impact"
            subtitle="A glimpse into the lives we have been privileged to touch"
          />
        </MotionWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <MotionWrapper key={story.id} delay={0.1 * index}>
              <Card className="h-full flex flex-col overflow-hidden">
                <div className="relative h-52 bg-purple-100">
                  {/* Placeholder for image – replace with real photos later */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-200 to-purple-300">
                    <span className="text-purple-700/60 text-sm font-medium px-4 text-center">
                      {story.imageAlt}
                    </span>
                  </div>
                  {story.isSample && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-medium bg-amber-100 text-amber-800 rounded-full">
                      Sample Story
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {formatDate(story.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {story.location}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-gold-600 uppercase tracking-wide mb-2">
                    {story.category}
                  </span>
                  <h3 className="font-playfair text-xl font-bold text-purple-900 mb-3 line-clamp-2">
                    {story.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-grow line-clamp-3">
                    {story.shortDescription}
                  </p>
                  <Link
                    href={`/impact/${story.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-purple-700 hover:text-purple-900 transition-colors"
                  >
                    Read full story <ArrowRight size={16} />
                  </Link>
                </div>
              </Card>
            </MotionWrapper>
          ))}
        </div>

        <MotionWrapper delay={0.3}>
          <div className="mt-12 text-center">
            <Button href="/impact" variant="primary">
              View All Impact Stories
            </Button>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}