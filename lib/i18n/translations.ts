export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh";

const translations = {
  zh: {
    nav: {
      home: "首页",
      products: "产品中心",
      about: "关于我们",
      contact: "联系我们",
      inquiry: "询盘",
      cart: "购物车",
    },
    hero: {
      title: "品质门业 匠心之选",
      subtitle: "专业门类供应商，品质可靠，支持定制",
      cta: "查看产品",
      watchVideo: "观看视频",
    },
    home: {
      featuredTitle: "精选门型",
      featuredSubtitle: "多系列可选，满足商业与家居需求",
      featuresTitle: "为什么选择我们",
      feature1Title: "品质可靠",
      feature1Desc: "严格选材与工艺，符合出口标准",
      feature2Title: "定制灵活",
      feature2Desc: "尺寸、样式、表面处理可按需定制",
      feature3Title: "高效交付",
      feature3Desc: "物流与清关支持完善，交付及时",
      ctaTitle: "获取报价与样本",
      ctaDesc: "留下需求，我们将在 24 小时内联系您",
      ctaButton: "立即询盘",
    },
    doors: {
      title: "产品中心",
      subtitle: "门型展示",
      viewDetail: "查看详情",
      inquiry: "询盘此款",
      specs: "规格参数",
      related: "相关推荐",
    },
    footer: {
      company: "公司",
      products: "产品",
      contact: "联系",
      rights: "版权所有",
      followUs: "关注我们",
    },
    common: {
      loading: "加载中…",
      back: "返回",
      close: "关闭",
      send: "发送",
    },
  },
  en: {
    nav: {
      home: "Home",
      products: "Products",
      about: "About",
      contact: "Contact",
      inquiry: "Inquiry",
      cart: "Cart",
    },
    hero: {
      title: "Premium Doors, Built to Last",
      subtitle: "Reliable quality, custom options. Professional door supplier.",
      cta: "View Products",
      watchVideo: "Watch Video",
    },
    home: {
      featuredTitle: "Featured Doors",
      featuredSubtitle: "Multiple series for commercial and residential use",
      featuresTitle: "Why Choose Us",
      feature1Title: "Reliable Quality",
      feature1Desc: "Strict materials and craftsmanship, export standards",
      feature2Title: "Flexible Customization",
      feature2Desc: "Size, style, finish to your requirements",
      feature3Title: "Efficient Delivery",
      feature3Desc: "Logistics and customs support, on-time delivery",
      ctaTitle: "Get Quote & Samples",
      ctaDesc: "Submit your needs, we'll respond within 24 hours",
      ctaButton: "Request Quote",
    },
    doors: {
      title: "Products",
      subtitle: "Door catalog",
      viewDetail: "View details",
      inquiry: "Inquire this product",
      specs: "Specifications",
      related: "Related products",
    },
    footer: {
      company: "Company",
      products: "Products",
      contact: "Contact",
      rights: "All rights reserved",
      followUs: "Follow us",
    },
    common: {
      loading: "Loading…",
      back: "Back",
      close: "Close",
      send: "Send",
    },
  },
} as const;

export type TranslationKey = keyof (typeof translations)["zh"];

export function getTranslations(locale: Locale) {
  const t = translations[locale] ?? translations.zh;
  return function tr(key: string): string {
    const parts = key.split(".");
    let cur: unknown = t;
    for (const p of parts) {
      cur = (cur as Record<string, unknown>)?.[p];
    }
    if (typeof cur === "string") return cur;
    const fallback = translations.zh as Record<string, unknown>;
    let fb: unknown = fallback;
    for (const p of parts) {
      fb = (fb as Record<string, unknown>)?.[p];
    }
    return (typeof fb === "string" ? fb : key) ?? key;
  };
}
