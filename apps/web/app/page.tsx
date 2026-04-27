import type { Metadata } from "next";
import { Suspense } from "react";
import MainApp from "@/components/MainApp";

export const metadata: Metadata = {
  title: "Mediator248 — Законное снятие ареста со счетов в Казахстане",
  description:
    "Подготовим возражение, направим нотариусу или ЧСИ и дадим пошаговые инструкции — без поездок и бюрократии. 10 000 ₸ фиксированная цена.",
  alternates: { canonical: "https://mediator248.kz/" },
};

export default function Home() {
  return (
    <Suspense>
      <MainApp />
    </Suspense>
  );
}
