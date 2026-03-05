import { CartProvider } from "components/cart/cart-context";
import { Navbar } from "components/layout/navbar";
import { LocaleProvider } from "components/providers/locale-provider";
import { WelcomeToast } from "components/welcome-toast";
import { GeistSans } from "geist/font/sans";
import { Noto_Sans_SC, Noto_Sans_Thai } from "next/font/google";
import { cookies } from "next/headers";
import { getCart } from "lib/shopify";
import { ReactNode } from "react";
import { Toaster } from "sonner";
import "./globals.css";
import { baseUrl } from "lib/utils";
import { defaultLocale, getTranslations, type Locale } from "lib/i18n";

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  variable: "--font-noto-sc",
  display: "swap",
});
const notoSansThai = Noto_Sans_Thai({
  subsets: ["latin", "thai"],
  variable: "--font-noto-thai",
  display: "swap",
});

const SITE_NAME = process.env.SITE_NAME ?? "Solo Door";

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Solo Door | 品质门业 匠心之选",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Premium doors, reliable quality, custom options. Professional door supplier.",
  robots: {
    follow: true,
    index: true,
  },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cookieStore = await cookies();
  const locale: Locale =
    cookieStore.get("NEXT_LOCALE")?.value === "en" ? "en" : defaultLocale;
  const cart = getCart();
  const t = getTranslations(locale);
  const navItems = [
    { href: "/", label: t("nav.home") },
    { href: "/doors", label: t("nav.products") },
  ];

  return (
    <html
        lang={locale === "zh" ? "zh-Hans" : "en"}
        className={`${GeistSans.variable} ${notoSansSC.variable} ${notoSansThai.variable}`}
      >
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] selection:bg-sky-200 dark:bg-slate-900 dark:text-slate-50 dark:selection:bg-sky-600">
        <LocaleProvider initialLocale={locale}>
          <CartProvider cartPromise={cart}>
            <Navbar navItems={navItems} />
            <main className="min-h-screen">
              {children}
              <Toaster closeButton />
              <WelcomeToast />
            </main>
          </CartProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
