"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import ModalForm from "@/components/ModalForm";
import CheckDebtorModal from "@/components/CheckDebtorModal";
import HeroSection from "@/components/landing/HeroSection";
import PsychBlock from "@/components/landing/PsychBlock";
import AboutPlatform from "@/components/landing/AboutPlatform";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import HowItWorks from "@/components/landing/HowItWorks";
import MidCTA from "@/components/landing/MidCTA";
import Reviews from "@/components/landing/Reviews";
import TariffBlock from "@/components/landing/TariffBlock";
import FAQSection from "@/components/landing/FAQSection";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

export default function MainApp() {
  const [modalOpen, setModalOpen] = useState(false);
  const [checkOpen, setCheckOpen] = useState(false);
  const [modalSource, setModalSource] = useState<string | undefined>(undefined);
  const searchParams = useSearchParams();

  useEffect(() => {
    const action = searchParams.get("action");
    const src = searchParams.get("src") ?? undefined;
    if (action === "debtor") setCheckOpen(true);
    else if (action === "modal" || action === "consult") {
      setModalSource(src);
      setModalOpen(true);
    }
  }, [searchParams]);

  const openModal = (src?: string) => {
    setModalSource(src);
    setModalOpen(true);
  };

  return (
    <>
      <Header onOpenModal={() => setCheckOpen(true)} />
      <main className="min-h-screen">
        <HeroSection onOpenModal={() => setCheckOpen(true)} />
        <PsychBlock />
        <AboutPlatform />
        <WhyChooseUs />
        <HowItWorks />
        <MidCTA onOpenDebtor={() => setCheckOpen(true)} />
        <Reviews />
        <TariffBlock onOpenModal={() => setCheckOpen(true)} />
        <FAQSection />
        <FinalCTA onOpenModal={() => setCheckOpen(true)} />
      </main>
      <Footer />
      <ModalForm open={modalOpen} onOpenChange={setModalOpen} target={modalSource ?? "web"} />
      <CheckDebtorModal open={checkOpen} onOpenChange={setCheckOpen} />
    </>
  );
}
