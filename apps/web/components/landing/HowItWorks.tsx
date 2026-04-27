"use client";

import { useLang } from "@/app/i18n/LanguageContext";

export default function HowItWorks() {
  const { t } = useLang();

  const steps = [
    { icon: "clipboard-list", title: t("howStep1Title"), desc: t("howStep1Desc") },
    { icon: "search", title: t("howStep2Title"), desc: t("howStep2Desc") },
    { icon: "file-check", title: t("howStep3Title"), desc: t("howStep3Desc") },
    { icon: "lock-open", title: t("howStep4Title"), desc: t("howStep4Desc") },
  ];

  return (
    <section id="process" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-12 space-y-3">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t("howTitle")}</h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">{t("howSubtitle")}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <div key={step.icon} className="relative bg-secondary rounded-xl p-6 hover:shadow-md transition-shadow group text-center">
              <div className="flex flex-col items-center gap-3">
                <span className="text-2xl md:text-3xl font-bold text-cta">0{i + 1}</span>
                <div className="h-12 w-12 rounded-xl bg-cta/10 flex items-center justify-center group-hover:bg-cta/20 transition-colors">
                  {step.icon === "clipboard-list" && <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cta" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" /></svg>}
                  {step.icon === "search" && <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cta" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>}
                  {step.icon === "file-check" && <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cta" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="m9 15 2 2 4-4" /></svg>}
                  {step.icon === "lock-open" && <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cta" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" /></svg>}
                </div>
                <h3 className="font-semibold text-foreground text-sm">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
