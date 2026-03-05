import { cookies } from "next/headers";
import Link from "next/link";
import Image from "next/image";
import { defaultLocale, getTranslations, type Locale } from "lib/i18n";
import { doorsList } from "lib/doors/data";
import Footer from "components/layout/footer";

export const metadata = {
  title: "Products",
  description: "Door catalog. Premium quality, custom options.",
};

export default async function DoorsPage() {
  const locale: Locale =
    (await cookies()).get("NEXT_LOCALE")?.value === "en" ? "en" : defaultLocale;
  const t = getTranslations(locale);
  const nameKey = locale === "zh" ? "nameZh" : "nameEn";

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {t("doors.title")}
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            {t("doors.subtitle")}
          </p>
        </header>
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {doorsList.map((door) => (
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
                  <h2 className="font-semibold text-slate-900 dark:text-white">
                    {door[nameKey]}
                  </h2>
                  <span className="mt-1 inline-block text-sm text-sky-600 dark:text-sky-400">
                    {t("doors.viewDetail")} →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Footer />
    </>
  );
}
