import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-14",
        centered && "text-center",
        className
      )}
    >
      <h2
        className={cn(
          "font-playfair text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight",
          light ? "text-white" : "text-purple-900"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg max-w-2xl",
            centered && "mx-auto",
            light ? "text-purple-100" : "text-gray-600"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-5 h-1 w-20 rounded-full",
          centered && "mx-auto",
          light ? "bg-gold-400" : "bg-gold-500"
        )}
      />
    </div>
  );
}