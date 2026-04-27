"use client";

import Image from "next/image";
import { useLang } from "@/app/i18n/LanguageContext";

const banks = [
  { name: "Halyk Bank", favicon: "https://www.google.com/s2/favicons?domain=halykbank.kz&sz=64" },
  { name: "Kaspi Bank", favicon: "https://www.google.com/s2/favicons?domain=kaspi.kz&sz=64" },
  { name: "Forte Bank", favicon: "https://www.google.com/s2/favicons?domain=forte.kz&sz=64" },
  { name: "Jusan Bank", favicon: "https://www.google.com/s2/favicons?domain=jusan.kz&sz=64" },
  { name: "Bereke Bank", favicon: "https://www.google.com/s2/favicons?domain=berekebank.kz&sz=64" },
  { name: "Freedom Bank", favicon: "/freedom.png" },
  { name: "Евразийский", favicon: "https://www.google.com/s2/favicons?domain=eubank.kz&sz=64" },
  { name: "Bank RBK", favicon: "https://www.google.com/s2/favicons?domain=bankrbk.kz&sz=64" },
  { name: "Altyn Bank", favicon: "https://www.google.com/s2/favicons?domain=altynbank.kz&sz=64" },
  { name: "Home Credit", favicon: "https://www.google.com/s2/favicons?domain=homecredit.kz&sz=64" },
  { name: "ЦентрКредит", favicon: "https://www.google.com/s2/favicons?domain=bcc.kz&sz=64" },
  { name: "МФО / МКО", favicon: "/tenge.png" },
];

interface Props {
  onOpenModal: () => void;
}

export default function HeroSection({ onOpenModal }: Props) {
  const { t, lang } = useLang();

  const stats = [
    { value: t("statArrestsValue"), label: t("statArrestsLabel"), icon: "shield" },
    { value: t("statDaysValue"), label: t("statDaysLabel"), icon: "clock" },
    { value: t("statSuccessValue"), label: t("statSuccessLabel"), icon: "users" },
  ];

  return (
    <section id="hero" className="relative pt-16 overflow-hidden">
      <div className="bg-gradient-to-b from-accent/5 via-accent/[0.02] to-background">
        <div className="container mx-auto px-4 pt-16 pb-10 md:pt-24 md:pb-14">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <span className="inline-flex items-center gap-2 bg-accent/10 text-accent px-6 py-2.5 rounded-full text-base md:text-lg font-medium animate-fade-in">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>
              {t("heroBadge")}
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight animate-fade-up" style={{ animationDelay: "0.1s" }}>
              {t("heroTitle1")}{" "}
              <span className="text-accent">{t("heroTitleAccent")}</span>
              <br className="hidden sm:block" /> {t("heroTitle2")}
            </h1>

            <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
              {t("heroDesc")}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <button
                onClick={onOpenModal}
                className="group inline-flex items-center justify-center rounded-xl text-sm font-semibold px-6 py-3 bg-accent text-white hover:bg-accent/90 transition-all hover:scale-105 shadow-lg"
              >
                {t("heroBtn")}
                <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </button>
              <a
                href="#process"
                className="inline-flex items-center justify-center rounded-xl text-sm font-semibold px-6 py-3 border border-border bg-background text-foreground hover:scale-105 transition-transform duration-200"
              >
                {t("heroBtnHow")}
              </a>
            </div>
          </div>

          <div className="phone-wrap relative max-w-md mx-auto mt-10">
            <Image
              src="/phone.png"
              alt="iPhone"
              width={400}
              height={800}
              className="w-full rounded-2xl shadow-2xl shadow-accent/10 border border-border/30 relative z-10"
              priority
            />
            <div className="phone-screen">
              <Image
                src={lang === "kz" ? "/notiKaz.png" : "/noti.png"}
                alt={t("heroImgAlt")}
                width={260}
                height={100}
                className="hero-notif"
                priority
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mt-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            {stats.map((s, i) => (
              <div key={s.icon} className="text-center animate-float" style={{ animationDelay: `${i * 0.3}s` }}>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10 text-accent mb-2">
                  {s.icon === "shield" && <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>}
                  {s.icon === "clock" && <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>}
                  {s.icon === "users" && <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>}
                </div>
                <p className="text-xl md:text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border/50 bg-background/60 backdrop-blur-sm overflow-hidden">
          <div className="py-5">
            <p className="text-xs text-muted-foreground text-center mb-4 uppercase tracking-wider">
              {t("banksBanner")}
            </p>
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
              <div className="flex animate-marquee w-max">
                {[...banks, ...banks].map((bank, i) => (
                  <div key={i} className="flex items-center gap-2.5 px-5 shrink-0">
                    <img
                      src={bank.favicon}
                      alt={bank.name}
                      className="w-8 h-8 rounded-lg object-contain bg-card shadow-sm border border-border/50 p-0.5"
                      loading="lazy"
                    />
                    <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">{bank.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
