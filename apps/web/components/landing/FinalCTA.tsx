"use client";

import Image from "next/image";
import { useLang } from "@/app/i18n/LanguageContext";

interface Props {
  onOpenModal: (src?: string) => void;
}

export default function FinalCTA({ onOpenModal }: Props) {
  const { t } = useLang();

  return (
    <section
      className="relative overflow-visible py-16 md:py-20 bg-cover bg-center bg-no-repeat text-primary-foreground"
      style={{ backgroundImage: "url(/footer.png)" }}
    >
      <div className="absolute inset-0 bg-primary/80" />

      <div className="relative z-10 container mx-auto px-4">
        {/* MOBILE */}
        <div className="md:hidden">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 text-left space-y-4">
              <h2 className="text-xl font-bold">{t("finalTitle")}</h2>
              <p className="text-sm text-primary-foreground/80">{t("finalDesc")}</p>
            </div>
            <Image
              src="/card.png"
              alt=""
              width={140}
              height={200}
              className="w-[140px] -rotate-[13.76deg] drop-shadow-xl"
              loading="lazy"
            />
          </div>
          <button
            onClick={() => onOpenModal("final")}
            className="group w-full mt-6 inline-flex items-center justify-center rounded-xl font-semibold px-6 py-3 bg-accent text-white hover:bg-accent/90 transition-all hover:scale-[1.02] shadow-lg"
          >
            {t("finalBtn")}
            <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </button>
        </div>

        {/* DESKTOP */}
        <div className="hidden md:block max-w-xl space-y-6 text-left">
          <h2 className="text-3xl font-bold">{t("finalTitle")}</h2>
          <p className="text-primary-foreground/80">{t("finalDesc")}</p>
          <button
            onClick={() => onOpenModal("final")}
            className="group inline-flex items-center justify-center rounded-xl font-semibold px-6 py-3 bg-accent text-white hover:bg-accent/90 transition-all hover:scale-[1.02] shadow-lg"
          >
            {t("finalBtn")}
            <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      {/* DESKTOP IMAGE */}
      <Image
        src="/card.png"
        alt=""
        width={450}
        height={640}
        className="hidden md:block absolute right-[calc((100vw-1200px)/2)] bottom-[-100px] w-[450px] pointer-events-none -rotate-[13.76deg] drop-shadow-2xl"
        loading="lazy"
      />
    </section>
  );
}
