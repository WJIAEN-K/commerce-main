"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "lib/i18n";

const COOKIE_NAME = "NEXT_LOCALE";

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (key: string) => string;
} | null>(null);

const translations: Record<Locale, Record<string, string>> = {
  zh: {
    "nav.home": "首页",
    "nav.products": "产品中心",
    "nav.about": "关于我们",
    "nav.contact": "联系我们",
    "nav.inquiry": "询盘",
    "nav.cart": "购物车",
  },
  en: {
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.inquiry": "Inquiry",
    "nav.cart": "Cart",
  },
};

function getT(locale: Locale) {
  const dict = translations[locale] ?? translations.zh;
  return (key: string) => dict[key] ?? key;
}

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const router = useRouter();

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      document.cookie = `${COOKIE_NAME}=${next};path=/;max-age=31536000`;
      router.refresh();
    },
    [router]
  );

  const value = useMemo(
    () => ({ locale, setLocale, t: getT(locale) }),
    [locale, setLocale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
