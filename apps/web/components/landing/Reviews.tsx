"use client";

import { useLang } from "@/app/i18n/LanguageContext";

const reviews = [
  { name: "Роза Мурсалимова", city: "Алматы", video: "https://www.youtube.com/embed/NBjUtHsIXhU", titleKey: "reviewCook" as const, year: "48" },
  { name: "Анар Мустафина", city: "Астана", video: "https://www.youtube.com/embed/grugLG45Id4", titleKey: "reviewSalesManager" as const, year: "23" },
  { name: "Ержан Абылкаиров", city: "Шымкент", video: "https://www.youtube.com/embed/swodzB2szxY", titleKey: undefined, year: "62" },
];

export default function Reviews() {
  const { t } = useLang();

  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
          {t("reviewsTitle")}
        </h2>
        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {reviews.map((r) => (
            <div key={r.name} className="bg-card rounded-xl shadow-card border border-border overflow-hidden">
              <div className="aspect-video bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
                <div className="w-[260px] aspect-[9/16] rounded-2xl overflow-hidden">
                  <iframe
                    className="w-full h-full"
                    src={r.video}
                    title="YouTube video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
              <div className="px-4 py-3 space-y-1">
                <p className="font-semibold text-foreground text-sm">{r.name}</p>
                {r.titleKey && <p className="text-foreground text-xs">{t(r.titleKey)}</p>}
                <p className="text-muted-foreground text-xs">{r.year} {t("yearsOld")}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
