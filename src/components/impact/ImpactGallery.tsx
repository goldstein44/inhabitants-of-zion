"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ImpactGalleryProps {
  images: string[];
  alt: string;
}

export default function ImpactGallery({ images, alt }: ImpactGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!images || images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setSelectedIndex(index)}
            className="relative aspect-[4/3] rounded-xl overflow-hidden bg-purple-100 hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-200 to-purple-300">
              <span className="text-purple-700/50 text-xs px-2 text-center">
                Photo {index + 1}
              </span>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 p-2 text-white hover:text-gold-400 transition-colors"
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <div className="max-w-4xl w-full aspect-video bg-purple-200 rounded-lg flex items-center justify-center">
              <span className="text-purple-800 font-medium">
                {alt} — Photo {selectedIndex + 1}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}