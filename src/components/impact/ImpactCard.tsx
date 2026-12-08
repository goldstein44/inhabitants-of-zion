import Link from "next/link";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import Card from "@/components/shared/Card";
import { ImpactStory } from "@/types";
import { formatDate } from "@/lib/utils";

interface ImpactCardProps {
  story: ImpactStory;
}

export default function ImpactCard({ story }: ImpactCardProps) {
  return (
    <Card className="h-full flex flex-col overflow-hidden">
      <div className="relative h-52 bg-purple-100">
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
        <span className="absolute top-3 right-3 px-2.5 py-1 text-xs font-medium bg-white/90 text-purple-800 rounded-full">
          {story.category}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {formatDate(story.date)}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={14} />
            {story.location}
          </span>
        </div>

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
  );
}