"use client";

import { useLang } from "@/app/i18n/LanguageContext";

interface Props {
  onOpenDebtor: () => void;
}

export default function MidCTA({ onOpenDebtor }: Props) {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden rounded-2xl mx-4 md:mx-auto max-w-6xl h-[520px] md:h-[460px]">
      <div
        className="absolute inset-0 bg-cover"
        style={{ backgroundImage: "url(/bg1.png)", backgroundPosition: "20% 50%" }}
      />

      <div className="absolute inset-0">
        <div className="absolute inset-0 md:left-auto md:right-0 md:top-0 md:h-full md:w-[58%] bg-gradient-to-l from-[#063a55]/85 via-[#063a55]/55 to-transparent backdrop-blur-[2px]" />
        <div className="absolute inset-0 md:hidden bg-black/20" />
        <div className="absolute inset-x-0 bottom-0 h-40 md:hidden bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-between md:justify-center md:items-center px-4 md:px-16 py-16 md:py-0">
        <div className="w-full md:w-[45%] flex flex-col items-center text-center text-white gap-6">
          <div className="flex flex-col items-center text-center text-white h-full justify-between md:justify-center">
            <h3 className="text-2xl md:text-3xl font-bold leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)] whitespace-pre-line">
              {t("midCtaTitle")}
            </h3>
          </div>
          <div className="mt-16 md:mt-6 w-full flex justify-center">
            <button
              onClick={onOpenDebtor}
              className="group inline-flex items-center justify-center text-white hover:bg-white/90 hover:text-primary rounded-xl h-12 w-full max-w-[360px] md:max-w-none md:min-w-[320px] shadow-[0_14px_40px_rgba(0,0,0,0.25)] bg-accent font-semibold text-sm transition-all"
            >
              {t("midCtaBtn")}
              <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </button>
          </div>
          <div className="pb-4 md:pb-0">
            <p className="mt-8 md:mt-10 text-sm md:text-base text-white/75">{t("midCtaNote1")}</p>
            <p className="mt-1 text-xs md:text-sm text-white/55">{t("midCtaNote2")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
