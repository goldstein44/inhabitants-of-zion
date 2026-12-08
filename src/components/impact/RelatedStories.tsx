import ImpactCard from "./ImpactCard";
import { ImpactStory } from "@/types";

interface RelatedStoriesProps {
  stories: ImpactStory[];
}

export default function RelatedStories({ stories }: RelatedStoriesProps) {
  if (!stories || stories.length === 0) return null;

  return (
    <section className="mt-16 pt-12 border-t border-purple-100">
      <h2 className="font-playfair text-2xl md:text-3xl font-bold text-purple-900 mb-8">
        Related Stories
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stories.map((story) => (
          <ImpactCard key={story.id} story={story} />
        ))}
      </div>
    </section>
  );
}