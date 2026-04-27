import type { Metadata } from "next";

export const metadata: Metadata = { title: "Публичная оферта — Mediator248" };

export default function OfferPage() {
  return (
    <iframe
      src="/html/offer.html"
      className="w-full h-screen border-0"
      title="Публичная оферта"
    />
  );
}
