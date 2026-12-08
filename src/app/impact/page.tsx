"use client";

import { useState, useMemo } from "react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import MotionWrapper from "@/components/shared/MotionWrapper";
import ImpactCard from "@/components/impact/ImpactCard";
import ImpactFilters from "@/components/impact/ImpactFilters";
import {
  impactStories,
  getAllCategories,
} from "@/data/impact-stories";

export default function ImpactPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = getAllCategories();

  const filteredStories = useMemo(() => {
    const sorted = [...impactStories].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    if (activeCategory === "All") return sorted;
    return sorted.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 py-16 md:py-20">
        <Container>
          <MotionWrapper>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white text-center">
              Our Impact
            </h1>
            <p className="mt-4 text-purple-100 text-center max-w-2xl mx-auto text-lg">
              Stories of support, encouragement and practical care in the lives
              of widows, women and children
            </p>
          </MotionWrapper>
        </Container>
      </section>

      <section className="py-16 md:py-24 bg-cream-100">
        <Container>
          <MotionWrapper>
            <ImpactFilters
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </MotionWrapper>

          {filteredStories.length === 0 ? (
            <p className="text-center text-gray-500 py-12">
              No stories found in this category yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredStories.map((story, index) => (
                <MotionWrapper key={story.id} delay={0.05 * index}>
                  <ImpactCard story={story} />
                </MotionWrapper>
              ))}
            </div>
          )}

          <p className="mt-12 text-center text-sm text-gray-500 max-w-xl mx-auto">
            Some stories shown are illustrative samples. Real activity reports
            will replace them as the Foundation documents its work.
          </p>
        </Container>
      </section>
    </>
  );
}