import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, MapPin, Users, ArrowLeft } from "lucide-react";
import Container from "@/components/shared/Container";
import ImpactGallery from "@/components/impact/ImpactGallery";
import RelatedStories from "@/components/impact/RelatedStories";
import Button from "@/components/shared/Button";
import {
  getImpactStoryBySlug,
  getRelatedStories,
  impactStories,
} from "@/data/impact-stories";
import { formatDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return impactStories.map((story) => ({
    slug: story.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getImpactStoryBySlug(slug);
  if (!story) return { title: "Story Not Found" };

  return {
    title: story.title,
    description: story.shortDescription,
  };
}

export default async function ImpactStoryPage({ params }: PageProps) {
  const { slug } = await params;
  const story = getImpactStoryBySlug(slug);

  if (!story) notFound();

  const related = getRelatedStories(story.slug, story.category, 3);

  return (
    <>
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 py-12 md:py-16">
        <Container>
          <Link
            href="/impact"
            className="inline-flex items-center gap-2 text-purple-200 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Impact Stories
          </Link>
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wide text-gold-300 bg-white/10 rounded-full border border-gold-400/30">
              {story.category}
            </span>
            <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              {story.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-purple-200 text-sm">
              <span className="flex items-center gap-1.5">
                <Calendar size={16} />
                {formatDate(story.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={16} />
                {story.location}
              </span>
              {story.beneficiaries && (
                <span className="flex items-center gap-1.5">
                  <Users size={16} />
                  {story.beneficiaries} beneficiaries
                </span>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16 bg-cream-100">
        <Container size="narrow">
          {story.isSample && (
            <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm">
              This is a sample story for illustration purposes. Real Foundation
              activities will be published here as they are documented.
            </div>
          )}

          {/* Featured image placeholder */}
          <div className="aspect-[16/9] rounded-2xl bg-gradient-to-br from-purple-200 to-purple-300 flex items-center justify-center mb-10">
            <span className="text-purple-700/60 font-medium px-4 text-center">
              {story.imageAlt}
            </span>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700">
            {story.fullStory.split("\n\n").map((paragraph, i) => (
              <p key={i} className="mb-5 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {story.gallery && story.gallery.length > 0 && (
            <div className="mt-12">
              <h2 className="font-playfair text-2xl font-bold text-purple-900 mb-6">
                Photo Gallery
              </h2>
              <ImpactGallery images={story.gallery} alt={story.imageAlt} />
            </div>
          )}

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Button href="/get-involved" variant="primary">
              Support This Work
            </Button>
            <Button href="/impact" variant="secondary">
              View More Stories
            </Button>
          </div>

          <RelatedStories stories={related} />
        </Container>
      </section>
    </>
  );
}