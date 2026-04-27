import type { Metadata } from "next";
import { Suspense } from "react";
import KzApp from "./KzApp";

export const metadata: Metadata = {
  title: "Mediator248 — Қазақстанда шоттардан тыйым салуды заңды түрде алу",
  description:
    "Қарсылық дайындаймыз, нотариусқа немесе ЖСА-ға жібереміз және қадамдық нұсқаулық береміз — жол жүрмей, бюрократиясыз. 10 000 ₸ бекітілген баға.",
  alternates: { canonical: "https://mediator248.kz/kz" },
};

export default function KzPage() {
  return (
    <Suspense>
      <KzApp />
    </Suspense>
  );
}
