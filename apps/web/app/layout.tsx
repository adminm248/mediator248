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
  title: "Mediator248 — Снятие арестов",
  description: "Онлайн-медиация для снятия арестов с банковских счетов в Казахстане",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={literal.variable}>
      <body className={literal.className}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
