"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ManualCarouselProps {
  children: ReactNode;
  label: string;
  className?: string;
}

export default function ManualCarousel({
  children,
  label,
  className = "",
}: ManualCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const maxScrollLeft = viewport.scrollWidth - viewport.clientWidth;
    setCanScrollLeft(viewport.scrollLeft > 1);
    setCanScrollRight(maxScrollLeft - viewport.scrollLeft > 1);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    updateScrollButtons();
    viewport.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      viewport.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [updateScrollButtons]);

  const scroll = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    viewport.scrollBy({
      left: direction * viewport.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className={className}>
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scroll(-1)}
          disabled={!canScrollLeft}
          aria-label={`Scroll ${label} left`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0066FF]/40 text-[#0066FF] transition-colors hover:bg-[#0066FF]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#00D4FF]/40 dark:text-[#00D4FF] dark:hover:bg-[#00D4FF]/10 dark:focus-visible:ring-[#00D4FF]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          disabled={!canScrollRight}
          aria-label={`Scroll ${label} right`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0066FF]/40 text-[#0066FF] transition-colors hover:bg-[#0066FF]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#00D4FF]/40 dark:text-[#00D4FF] dark:hover:bg-[#00D4FF]/10 dark:focus-visible:ring-[#00D4FF]"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={viewportRef}
        role="region"
        aria-label={`${label} carousel`}
        aria-roledescription="carousel"
        className="home-carousel-viewport snap-x snap-mandatory overflow-x-auto scroll-smooth"
      >
        <div className="flex items-stretch gap-7">{children}</div>
      </div>
    </div>
  );
}
