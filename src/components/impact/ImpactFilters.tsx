"use client";

import { cn } from "@/lib/utils";

interface ImpactFiltersProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function ImpactFilters({
  categories,
  activeCategory,
  onCategoryChange,
}: ImpactFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center mb-10">
      <button
        onClick={() => onCategoryChange("All")}
        className={cn(
          "px-4 py-2 rounded-full text-sm font-medium transition-all",
          activeCategory === "All"
            ? "bg-purple-700 text-white shadow-md"
            : "bg-white text-gray-700 border border-purple-100 hover:border-purple-300 hover:bg-purple-50"
        )}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-all",
            activeCategory === category
              ? "bg-purple-700 text-white shadow-md"
              : "bg-white text-gray-700 border border-purple-100 hover:border-purple-300 hover:bg-purple-50"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}