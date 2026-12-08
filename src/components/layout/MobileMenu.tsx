"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/shared/Button";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
  pathname: string;
}

export default function MobileMenu({
  isOpen,
  onClose,
  links,
  pathname,
}: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white z-50 shadow-2xl lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-purple-100">
              <span className="font-playfair font-bold text-purple-800 text-lg">
                Menu
              </span>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-gray-600 hover:bg-purple-50"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
              {links.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      "block px-6 py-3.5 text-base font-medium border-l-4 transition-colors",
                      pathname === link.href
                        ? "border-purple-700 bg-purple-50 text-purple-800"
                        : "border-transparent text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="p-5 border-t border-purple-100">
              <Button href="/donate" variant="gold" className="w-full" onClick={onClose}>
                Donate Now
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}