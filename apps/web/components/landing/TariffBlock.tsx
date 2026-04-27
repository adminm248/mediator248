"use client";

import { useLang } from "@/app/i18n/LanguageContext";

interface Props {
  onOpenModal: (src?: string) => void;
}

export default function TariffBlock({ onOpenModal }: Props) {
  const { t } = useLang();

  const features = [
    t("tariffFeature1"),
    t("tariffFeature2"),
    t("tariffFeature3"),
    t("tariffFeature4"),
    t("tariffFeature5"),
  ];

  return (
    <section className="py-16 md:py-24 bg-secondary/30" id="tariff">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 bg-accent/10 text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>
            {t("tariffBadge")}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t("tariffTitle")}</h2>
          <p className="text-muted-foreground mt-2 max-w-lg mx-auto text-sm md:text-base">{t("tariffSubtitle")}</p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="relative rounded-2xl border-2 border-accent/40 bg-card shadow-lg overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-accent to-cta" />
            <div className="p-6 md:p-8 flex flex-col items-center">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl md:text-5xl font-extrabold text-foreground">10 000 ₸</span>
              </div>
              <p className="text-muted-foreground text-sm mb-6">{t("tariffPriceNote")}</p>

              <div className="border-t border-border mb-6 w-full" />

              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">{t("tariffIncluded")}</p>
              <ul className="space-y-3 mb-8 w-full">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-accent/15 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                    </span>
                    <span className="text-sm text-foreground leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onOpenModal("tariff")}
                className="w-full h-12 text-base inline-flex items-center justify-center rounded-xl font-semibold bg-accent text-white hover:bg-accent/90 transition-all hover:scale-[1.02] shadow-lg"
              >
                {t("tariffBtn")}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </button>

              <p className="text-center text-accent text-xs mt-4">{t("tariffGuarantee")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
