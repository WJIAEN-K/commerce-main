"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { PlayIcon } from "@heroicons/react/24/solid";

type HeroProps = {
  title: string;
  subtitle: string;
  cta: string;
  watchVideo: string;
  videoSrc: string;
};

export function HomeHero({
  title,
  subtitle,
  cta,
  watchVideo,
  videoSrc,
}: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden bg-slate-900 px-4 py-16 text-white"
      aria-label="Hero"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        className="absolute inset-0 h-full w-full object-cover opacity-50"
        muted
        loop
        playsInline
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        aria-hidden
      />
      <div className="absolute inset-0 bg-slate-900/60" aria-hidden />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mb-8 text-lg text-slate-200 md:text-xl">
          {subtitle}
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/doors"
            prefetch={true}
            className="inline-flex min-h-[44px] min-w-[120px] items-center justify-center rounded-lg bg-sky-600 px-6 py-3 text-base font-medium text-white shadow-lg transition-colors duration-200 hover:bg-sky-500 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            {cta}
          </Link>
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-3 text-base font-medium backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={watchVideo}
          >
            <PlayIcon
              className={`h-5 w-5 ${playing ? "hidden" : ""}`}
              aria-hidden
            />
            <span className="sr-only">
              {playing ? "Pause video" : watchVideo}
            </span>
            {playing ? (
              <span className="text-sm">Playing</span>
            ) : (
              watchVideo
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
