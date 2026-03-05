import Link from "next/link";
import Image from "next/image";
import type { DoorItem } from "lib/doors/data";
import type { Locale } from "lib/i18n";

type Props = {
  doors: DoorItem[];
  locale: Locale;
  featuredTitle: string;
  featuredSubtitle: string;
  viewDetailLabel: string;
  productsLabel: string;
};

export function HomeDoorsGrid({
  doors,
  locale,
  featuredTitle,
  featuredSubtitle,
  viewDetailLabel,
  productsLabel,
}: Props) {
  const nameKey = locale === "zh" ? "nameZh" : "nameEn";

  return (
    <section
      className="mx-auto max-w-6xl px-4 py-16"
      aria-labelledby="featured-heading"
    >
      <header className="mb-10 text-center">
        <h2
          id="featured-heading"
          className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl"
        >
          {featuredTitle}
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {featuredSubtitle}
        </p>
      </header>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {doors.slice(0, 8).map((door) => (
          <li key={door.id}>
            <Link
              href={`/doors/${door.slug}`}
              prefetch={true}
              className="group relative block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-700">
                <Image
                  src={door.cover}
                  alt={door[nameKey]}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {door[nameKey]}
                </h3>
                <span className="mt-1 inline-block text-sm text-sky-600 dark:text-sky-400">
                  {viewDetailLabel} →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Link
          href="/doors"
          prefetch={true}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
        >
          {productsLabel}
        </Link>
      </div>
    </section>
  );
}
