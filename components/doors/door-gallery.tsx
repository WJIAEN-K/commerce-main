"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

type Props = { images: string[]; alt: string };

export function DoorGallery({ images, alt }: Props) {
  const [index, setIndex] = useState(0);
  const current = images[index];
  if (!current) return null;

  const goPrev = () =>
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const goNext = () =>
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="relative">
      <div className="relative aspect-[4/3] bg-slate-100 dark:bg-slate-700">
        <Image
          src={current}
          alt={`${alt} - ${index + 1}`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain"
          priority={index === 0}
        />
      </div>
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-2 top-1/2 flex h-11 w-11 min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg transition-colors hover:bg-white dark:bg-slate-800/90 dark:text-white dark:hover:bg-slate-800"
            aria-label="Previous image"
          >
            <ChevronLeftIcon className="h-6 w-6" aria-hidden />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="absolute right-2 top-1/2 flex h-11 w-11 min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg transition-colors hover:bg-white dark:bg-slate-800/90 dark:text-white dark:hover:bg-slate-800"
            aria-label="Next image"
          >
            <ChevronRightIcon className="h-6 w-6" aria-hidden />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/50 px-2 py-1">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2 w-2 rounded-full transition-colors ${
                  i === index ? "bg-white" : "bg-white/50 hover:bg-white/70"
                }`}
                aria-label={`Image ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
