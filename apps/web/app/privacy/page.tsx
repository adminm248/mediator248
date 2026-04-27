import type { Metadata } from "next";

export const metadata: Metadata = { title: "Политика конфиденциальности — Mediator248" };

export default function PrivacyPage() {
  return (
    <iframe
      src="/html/privacy.html"
      className="w-full h-screen border-0"
      title="Политика конфиденциальности"
    />
  );
}
