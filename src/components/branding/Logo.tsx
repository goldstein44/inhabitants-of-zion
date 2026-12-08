import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "header" | "footer";
}

export default function Logo({ className, variant = "header" }: LogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link href="/" className={cn("block group", className)}>
      <div className="flex flex-col">
        <span
          className={cn(
            "font-playfair font-bold tracking-tight leading-none transition-colors",
            isFooter
              ? "text-2xl md:text-3xl text-white group-hover:text-gold-400"
              : "text-xl sm:text-2xl md:text-3xl text-purple-800 group-hover:text-purple-600"
          )}
        >
          INHABITANTS OF ZION
        </span>
        <span
          className={cn(
            "font-inter font-medium tracking-widest uppercase mt-0.5",
            isFooter
              ? "text-[10px] sm:text-xs text-gold-300"
              : "text-[10px] sm:text-xs text-gold-600"
          )}
        >
          Charitable Foundation
        </span>
      </div>
    </Link>
  );
}