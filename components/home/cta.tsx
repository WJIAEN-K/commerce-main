"use client";

import { useState } from "react";
import { EnvelopeIcon } from "@heroicons/react/24/outline";

type Props = {
  title: string;
  desc: string;
  buttonText: string;
};

export function HomeCta({ title, desc, buttonText }: Props) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      className="mx-auto max-w-3xl px-4 py-16"
      aria-labelledby="cta-heading"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-800/50 md:p-12">
        <h2
          id="cta-heading"
          className="text-xl font-bold text-slate-900 dark:text-white md:text-2xl"
        >
          {title}
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{desc}</p>
        {!submitted ? (
          <form
            className="mt-6 flex flex-col gap-4 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <label htmlFor="cta-email" className="sr-only">
              Email
            </label>
            <input
              id="cta-email"
              type="email"
              placeholder="your@email.com"
              className="min-h-[44px] flex-1 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              required
            />
            <button
              type="submit"
              className="inline-flex min-h-[44px] min-w-[120px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-sky-500 disabled:opacity-50"
            >
              <EnvelopeIcon className="h-5 w-5" aria-hidden />
              {buttonText}
            </button>
          </form>
        ) : (
          <p className="mt-6 text-sky-600 dark:text-sky-400">
            Thank you. We will contact you within 24 hours.
          </p>
        )}
      </div>
    </section>
  );
}
