import type { Locale } from "@uztour/config";

export const navLabels: Record<
  Locale,
  {
    tours: string;
    about: string;
    gallery: string;
    contact: string;
    payment: string;
  }
> = {
  ru: {
    tours: "Туры",
    about: "О нас",
    gallery: "Галерея",
    contact: "Контакты",
    payment: "Оплата",
  },
  en: {
    tours: "Tours",
    about: "About",
    gallery: "Gallery",
    contact: "Contact",
    payment: "Payment",
  },
  uz: {
    tours: "Turlar",
    about: "Biz haqimizda",
    gallery: "Galereya",
    contact: "Aloqa",
    payment: "To‘lov",
  },
};

export const footerLabels: Record<Locale, Record<string, string>> = {
  ru: {
    terms: "Условия сервиса",
    privacy: "Политика конфиденциальности",
    refund: "Оплата и возврат",
    compliance: "Платежное соответствие",
    countries: "Страны и ограничения",
    support: "Поддержка",
  },
  en: {
    terms: "Terms of Service",
    privacy: "Privacy Policy",
    refund: "Payment & Refund Policy",
    compliance: "Payment Compliance",
    countries: "Countries & Restrictions",
    support: "Support",
  },
  uz: {
    terms: "Xizmat shartlari",
    privacy: "Maxfiylik siyosati",
    refund: "To‘lov va qaytarish",
    compliance: "To‘lov muvofiqligi",
    countries: "Mamlakatlar va cheklovlar",
    support: "Yordam",
  },
};
