"use client";

import Image from "next/image";
import {
  type TouchEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const images = [
  "/images/home/hero-carousel-1.webp",
  "/images/home/hero-carousel-2.webp",
  "/images/home/hero-carousel-3.webp",
  "/images/home/hero-carousel-4.webp",
  "/images/home/hero-carousel-5.webp",
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    (onChange) => {
      const mediaPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );
      mediaPreference.addEventListener("change", onChange);
      return () => mediaPreference.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const shouldRotate = isPlaying && !prefersReducedMotion;

  const showPrevious = () => {
    setCurrent((previous) => (previous - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setCurrent((previous) => (previous + 1) % images.length);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;

    touchStartX.current = null;

    if (startX === null || endX === undefined || Math.abs(startX - endX) < 40) {
      return;
    }

    if (startX > endX) {
      showNext();
      return;
    }

    showPrevious();
  };

  useEffect(() => {
    if (!shouldRotate) {
      return;
    }

    const interval = setInterval(() => {
      setCurrent((previous) => (previous + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [shouldRotate]);

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 touch-pan-y"
        onTouchEnd={handleTouchEnd}
        onTouchStart={handleTouchStart}
        onMouseEnter={() => setIsPlaying(false)}
      >
        {images.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            {index === current ||
            index === (current + 1) % images.length ||
            index === (current - 1 + images.length) % images.length ? (
              <Image
                src={image}
                alt=""
                fill
                preload={index === 0}
                className="object-cover object-center"
                sizes="100vw"
              />
            ) : null}
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 bg-black/60" />
      </div>

      <div className="absolute inset-x-0 bottom-8 z-20 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="flex justify-start gap-3"
          onFocusCapture={() => setIsPlaying(false)}
        >
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Show previous hero image"
            className="inline-flex h-12 w-12 touch-manipulation items-center justify-center rounded-full bg-black/20 text-white shadow-black/20 transition-colors hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m15 18-6-6 6-6"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={showNext}
            aria-label="Show next hero image"
            className="inline-flex h-12 w-12 touch-manipulation items-center justify-center rounded-full bg-black/20 text-white transition-colors hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m9 18 6-6-6-6"
              />
            </svg>
          </button>
          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setIsPlaying((playing) => !playing)}
              aria-label={isPlaying ? "Pause image rotation" : "Start image rotation"}
              className="inline-flex h-12 w-12 touch-manipulation items-center justify-center rounded-full bg-black/20 text-white transition-colors hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            >
              {isPlaying ? (
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 5h4v14H7zM15 5h4v14h-4z" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
