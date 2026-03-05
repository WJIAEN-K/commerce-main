import { cookies } from "next/headers";
import { defaultLocale, getTranslations, type Locale } from "lib/i18n";
import { doorsList, heroVideoSrc } from "lib/doors/data";
import Footer from "components/layout/footer";
import { HomeHero } from "components/home/hero";
import { HomeDoorsGrid } from "components/home/doors-grid";
import { HomeFeatures } from "components/home/features";
import { HomeCta } from "components/home/cta";

export const metadata = {
  description:
    "Premium doors, reliable quality, custom options. 品质门业，匠心之选。",
  openGraph: { type: "website" as const },
};

export default async function HomePage() {
  const locale: Locale =
    (await cookies()).get("NEXT_LOCALE")?.value === "en" ? "en" : defaultLocale;
  const t = getTranslations(locale);

  return (
    <>
      <HomeHero
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        cta={t("hero.cta")}
        watchVideo={t("hero.watchVideo")}
        videoSrc={heroVideoSrc}
      />
      <HomeDoorsGrid
        doors={doorsList}
        locale={locale}
        featuredTitle={t("home.featuredTitle")}
        featuredSubtitle={t("home.featuredSubtitle")}
        viewDetailLabel={t("doors.viewDetail")}
        productsLabel={t("nav.products")}
      />
      <HomeFeatures
        title={t("home.featuresTitle")}
        items={[
          { title: t("home.feature1Title"), desc: t("home.feature1Desc") },
          { title: t("home.feature2Title"), desc: t("home.feature2Desc") },
          { title: t("home.feature3Title"), desc: t("home.feature3Desc") },
        ]}
      />
      <HomeCta
        title={t("home.ctaTitle")}
        desc={t("home.ctaDesc")}
        buttonText={t("home.ctaButton")}
      />
      <Footer />
    </>
  );
}
