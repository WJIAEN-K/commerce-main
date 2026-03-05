import { cookies } from "next/headers";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  defaultLocale,
  getTranslations,
  type Locale,
} from "lib/i18n";
import {
  getDoorBySlug,
  getDoorImages,
  doorsList,
} from "lib/doors/data";
import Footer from "components/layout/footer";
import { DoorGallery } from "components/doors/door-gallery";
import { DoorInquiry } from "components/doors/door-inquiry";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const door = getDoorBySlug(slug);
  if (!door) return { title: "Product" };
  return {
    title: door.nameEn,
    description: `Door product: ${door.nameEn}. Premium quality, custom options.`,
  };
}

export default async function DoorDetailPage({ params }: Props) {
  const { slug } = await params;
  const door = getDoorBySlug(slug);
  if (!door) notFound();

  const locale: Locale =
    (await cookies()).get("NEXT_LOCALE")?.value === "en" ? "en" : defaultLocale;
  const t = getTranslations(locale);
  const name = locale === "zh" ? door.nameZh : door.nameEn;
  const images = getDoorImages(door);
  const related = doorsList
    .filter((d) => d.slug !== door.slug)
    .slice(0, 4);

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <nav className="mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <li>
              <Link href="/" prefetch={true} className="hover:text-sky-600">
                {t("nav.home")}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/doors" prefetch={true} className="hover:text-sky-600">
                {t("doors.title")}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-slate-900 dark:text-white" aria-current="page">
              {name}
            </li>
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
            <DoorGallery images={images} alt={name} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">
              {name}
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Premium door product. Custom size and finish available.
            </p>
            <div className="mt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t("doors.specs")}
              </h2>
              <ul className="mt-2 space-y-1 text-slate-700 dark:text-slate-300">
                <li>Material: Engineered wood / Solid wood options</li>
                <li>Finish: Custom</li>
                <li>Size: Custom sizes available</li>
                <li>MOQ: Contact for quote</li>
              </ul>
            </div>
            <DoorInquiry
              productName={name}
              buttonText={t("doors.inquiry")}
              className="mt-8"
            />
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-slate-200 pt-12 dark:border-slate-700">
            <h2 className="mb-6 text-xl font-bold text-slate-900 dark:text-white">
              {t("doors.related")}
            </h2>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {related.map((r) => {
                const rName = locale === "zh" ? r.nameZh : r.nameEn;
                return (
                  <li key={r.id}>
                    <Link
                      href={`/doors/${r.slug}`}
                      prefetch={true}
                      className="block overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow dark:border-slate-700 dark:bg-slate-800"
                    >
                      <div className="relative aspect-square">
                        <Image
                          src={r.cover}
                          alt={rName}
                          fill
                          sizes="(max-width: 640px) 50vw, 25vw"
                          className="object-cover"
                        />
                      </div>
                      <p className="p-3 text-sm font-medium text-slate-900 dark:text-white">
                        {rName}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
      <Footer />
    </>
  );
}
