import type { Metadata } from "next";

export const metadata: Metadata = { title: "Пользовательское соглашение — Mediator248" };

export default function TermsPage() {
  return (
    <iframe
      src="/html/terms.html"
      className="w-full h-screen border-0"
      title="Пользовательское соглашение"
    />
  );
}
