import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "./i18n/LanguageContext";

const literal = localFont({
  src: [
    { path: "../public/fonts/Literal-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/Literal-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-literal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mediator248 — Законное снятие ареста со счетов в Казахстане",
  description:
    "Подготовим возражение, направим нотариусу или ЧСИ и дадим пошаговые инструкции — без поездок и бюрократии. 10 000 ₸ фиксированная цена.",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon.png", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    url: "https://mediator248.kz",
    title: "Mediator248 — Законное снятие ареста со счетов в Казахстане",
    description:
      "Подготовим возражение, направим нотариусу или ЧСИ и дадим пошаговые инструкции — без поездок и бюрократии.",
    images: [{ url: "/favicon.png" }],
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mediator248 — Законное снятие ареста со счетов в Казахстане",
    description:
      "Подготовим возражение, направим нотариусу или ЧСИ и дадим пошаговые инструкции — без поездок и бюрократии.",
    images: ["/favicon.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Mediator248",
  description: "Сервис сопровождения снятия ареста и контроля исполнительного производства",
  url: "https://mediator248.kz",
  areaServed: "KZ",
  serviceType: "Снятие ареста со счетов",
  priceRange: "10000 KZT",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Алматы",
    addressCountry: "KZ",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    availableLanguage: ["Russian", "Kazakh"],
    email: "info@mediator248.kz",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={literal.variable}>
      <head>
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://www.google.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={literal.className}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
