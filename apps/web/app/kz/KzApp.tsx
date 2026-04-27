"use client";

import { useEffect } from "react";
import { useLang } from "@/app/i18n/LanguageContext";
import MainApp from "@/components/MainApp";

export default function KzApp() {
  const { setLang } = useLang();

  useEffect(() => {
    setLang("kz");
  }, [setLang]);

  return <MainApp />;
}
