"use client";

import { useLang } from "@/app/i18n/LanguageContext";

export default function Footer() {
  const { t, lang } = useLang();
  const city = lang === "ru" ? "г. Алматы, Казахстан" : "Алматы қ., Қазақстан";

  return (
    <footer className="bg-primary">
      <div className="container mx-auto px-4 py-2">
        <div className="grid sm:grid-cols-3 gap-8 text-primary-foreground/70 text-sm">
          <div className="space-y-5">
            <a href="#hero" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center gap-2">
              <div className="px-6 py-4 bg-white/90 rounded-2xl">
                <img
                  src="/icon.png"
                  alt="Mediator248"
                  className="h-16 sm:h-20 md:h-24 w-auto object-contain transition-transform duration-300 hover:scale-110"
                />
              </div>
            </a>
            <p className="text-xs leading-relaxed text-primary-foreground/60">{t("footerDesc")}</p>
            <div className="flex items-center gap-2 pt-1">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs text-primary-foreground/50">{t("footerOnline")}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-primary-foreground text-xs uppercase tracking-wider">{t("footerDocs")}</h4>
            {[
              { href: "/html/offer.html", label: t("footerOffer") },
              { href: "/html/terms.html", label: t("footerTerms") },
              { href: "/html/privacy.html", label: t("footerPrivacy") },
            ].map(({ href, label }) => (
              <a key={href} href={href} className="flex items-center gap-1.5 hover:text-primary-foreground transition-colors group">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                {label}
              </a>
            ))}
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-primary-foreground text-xs uppercase tracking-wider">{t("footerContacts")}</h4>
            <a href="mailto:info@mediator248.kz" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-accent/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
              info@mediator248.kz
            </a>
            <p className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-accent/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
              {city}
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center text-xs text-primary-foreground/40">
          © 2026 Mediator248. {t("footerRights")}
        </div>
      </div>
    </footer>
  );
}
