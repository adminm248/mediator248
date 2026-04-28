"use client";

import Image from "next/image";
import { useLang } from "@/app/i18n/LanguageContext";

export default function AboutPlatform() {
  const { t } = useLang();

  const highlights = [
    { text: t("aboutH1"), icon: "shield" },
    { text: t("aboutH2"), icon: "scale" },
    { text: t("aboutH3"), icon: "file-search" },
    { text: t("aboutH4"), icon: "clipboard" },
  ];

  return (
    <section id="about" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="relative flex flex-col items-center justify-center rounded-2xl py-8">
            <div className="w-[300px] aspect-[9/16] rounded-2xl overflow-hidden">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/a0T9tpHy4UI"
                title="YouTube video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <span className="mt-3 text-sm text-muted-foreground font-medium">{t("aboutVideoLabel")}</span>
          </div>

          <div className="space-y-5">
            <span className="inline-block bg-accent/10 text-accent text-base md:text-lg font-medium px-6 py-2.5 rounded-full">
              {t("aboutBadge")}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
              {t("aboutTitle1")}{" "}
              <span className="text-accent">{t("aboutTitleAccent")}</span>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">{t("aboutDesc")}</p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {highlights.map((h) => (
                <div key={h.icon} className="flex items-start gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    {h.icon === "shield" && <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>}
                    {h.icon === "scale" && <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="M7 21h10" /><path d="M12 3v18" /><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" /></svg>}
                    {h.icon === "file-search" && <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><circle cx="5" cy="17" r="3" /><path d="m9 18-1.5-1.5" /></svg>}
                    {h.icon === "clipboard" && <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="m9 14 2 2 4-4" /></svg>}
                  </div>
                  <span className="text-xs text-foreground font-medium leading-snug self-center">{h.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-2 space-y-2">
              <Image src="/logo2.svg" alt="Ассоциация медиаторов РК" width={600} height={120} className="w-full h-16 object-contain object-left" />
              <a
                href="https://mediator.kz/reestr/professionalnye-mediatory"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-3 hover:bg-accent/5 hover:border-accent/50 transition-colors group"
              >
                <span className="text-xs text-muted-foreground leading-snug group-hover:text-foreground transition-colors">
                  Проверить в реестре ассоциации медиаторов Республики Казахстан
                </span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-muted-foreground shrink-0 group-hover:text-accent transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
