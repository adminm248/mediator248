"use client";

import { useLang } from "@/app/i18n/LanguageContext";

export default function PsychBlock() {
  const { t } = useLang();

  const stats = [
    { value: t("psychStat1Value"), label: t("psychStat1Label"), icon: "trending-up" },
    { value: t("psychStat2Value"), label: t("psychStat2Label"), icon: "clock" },
    { value: t("psychStat4Value"), label: t("psychStat4Label"), icon: "wifi" },
  ];

  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 space-y-3">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-6 py-2.5 rounded-full text-base md:text-lg font-medium">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>
              {t("psychBadge")}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t("psychTitle")}</h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-lg mx-auto">{t("psychDesc")}</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.icon} className="bg-primary/5 border border-primary/10 rounded-xl p-5 text-center space-y-2 hover:bg-primary/[0.08] transition-colors">
                {stat.icon === "trending-up" && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>}
                {stat.icon === "clock" && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>}
                {stat.icon === "wifi" && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" /><path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><line x1="12" x2="12.01" y1="20" y2="20" /></svg>}
                <p className="text-xl md:text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
