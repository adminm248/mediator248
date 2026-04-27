"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import ModalForm from "@/components/ModalForm";
import CheckDebtorModal from "@/components/CheckDebtorModal";

export default function MainApp() {
  const [modalOpen, setModalOpen] = useState(false);
  const [checkOpen, setCheckOpen] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    const action = searchParams.get("action");
    if (action === "debtor") setCheckOpen(true);
    else if (action === "modal" || action === "consult") setModalOpen(true);
  }, [searchParams]);

  return (
    <>
      <Header onOpenModal={() => setModalOpen(true)} />
      <main className="pt-16 min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-foreground">Mediator248 — Web App</h1>
        <p className="text-muted-foreground text-sm">Интерактивные компоненты</p>
        <div className="flex gap-3">
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-md bg-cta text-cta-foreground text-sm font-semibold hover:bg-cta/90"
          >
            Получить консультацию
          </button>
          <button
            onClick={() => setCheckOpen(true)}
            className="px-4 py-2 rounded-md border border-border text-sm font-medium hover:bg-muted"
          >
            Проверить долги
          </button>
        </div>
      </main>
      <ModalForm open={modalOpen} onOpenChange={setModalOpen} target="web" />
      <CheckDebtorModal open={checkOpen} onOpenChange={setCheckOpen} />
    </>
  );
}
