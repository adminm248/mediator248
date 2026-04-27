"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/app/i18n/LanguageContext";
import Image from "next/image";

interface HeaderProps {
  onOpenModal: () => void;
}

const Header = ({ onOpenModal }: HeaderProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  const navItems = [
    { label: t("navArrest"), href: "#hero" },
    { label: t("navProcess"), href: "#process" },
    { label: t("navAbout"), href: "#about" },
    { label: t("tariff"), href: "#tariff" },
    { label: t("navFaq"), href: "#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="relative cursor-pointer"
        >
          <Image
            src="/icon.png"
            alt="Mediator248"
            width={160}
            height={80}
            className="h-20 w-40 object-contain transition-transform duration-300"
          />
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setLang(lang === "ru" ? "kz" : "ru")}
            className="text-xs font-bold border border-border rounded-md px-2 py-1 text-muted-foreground hover:text-foreground hover:border-accent transition-colors"
          >
            {lang === "ru" ? "ҚАЗ" : "РУС"}
          </button>
          <Button
            variant="accent"
            size="sm"
            onClick={onOpenModal}
            className="hover:scale-105 transition-transform duration-300"
            style={{ animation: "cta-glow 3s ease-in-out infinite" }}
          >
            {t("urgentConsultation")}
          </Button>
          <button
            className="lg:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t bg-background px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block text-sm font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button
            variant="accent"
            size="sm"
            className="w-full"
            onClick={() => {
              onOpenModal();
              setMobileOpen(false);
            }}
          >
            {t("urgentConsultation")}
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
