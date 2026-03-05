"use client";

import { useState } from "react";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

type Props = {
  productName: string;
  buttonText: string;
  className?: string;
};

export function DoorInquiry({ productName, buttonText, className }: Props) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <div className={clsx(className)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-[44px] min-w-[140px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-sky-500"
      >
        <EnvelopeIcon className="h-5 w-5" aria-hidden />
        {buttonText}
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-800">
            <h2 id="inquiry-title" className="text-lg font-bold text-slate-900 dark:text-white">
              Request Quote
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Product: {productName}
            </p>
            {!sent ? (
              <form
                className="mt-4 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div>
                  <label htmlFor="inquiry-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Email
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    className="mt-1 w-full min-h-[44px] rounded-lg border border-slate-300 px-3 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                    defaultValue={`I'm interested in: ${productName}`}
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-lg border border-slate-300 py-2.5 font-medium text-slate-700 dark:border-slate-600 dark:text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-sky-600 py-2.5 font-medium text-white hover:bg-sky-500"
                  >
                    Send
                  </button>
                </div>
              </form>
            ) : (
              <p className="mt-4 text-sky-600 dark:text-sky-400">
                Thank you. We will reply within 24 hours.
              </p>
            )}
            {sent && (
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-4 text-sm text-slate-600 underline dark:text-slate-400"
              >
                Close
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
