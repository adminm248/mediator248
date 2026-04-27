"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Search, ArrowRight, CheckCircle } from "lucide-react";
import { useLang } from "@/app/i18n/LanguageContext";
import type { DebtorResult } from "@mediator/shared";

interface CheckDebtorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CheckDebtorModal = ({ open, onOpenChange }: CheckDebtorModalProps) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [iin, setIin] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<DebtorResult[]>([]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [error, setError] = useState("");
  const { t } = useLang();

  const handleCheck = async () => {
    if (iin.length < 12) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/debtor?iin=${iin}`);
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setResults(data.results ?? []);
      setStep(2);
    } catch {
      setError("Не удалось получить данные. Попробуйте позже.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitLead = async () => {
    if (!phone) return;
    setLoading(true);
    const selected = selectedIdx !== null ? results[selectedIdx] : null;
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ iin, fio: selected?.debtor ?? "", phone }),
      });
      if (!res.ok) throw new Error("server error");
      setStep(4);
    } catch {
      setError("Ошибка отправки. Попробуйте позже.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = (val: boolean) => {
    onOpenChange(val);
    if (!val)
      setTimeout(() => {
        setStep(1);
        setIin("");
        setPhone("");
        setConsent(false);
        setResults([]);
        setSelectedIdx(null);
        setError("");
      }, 300);
  };

  const getDocNumber = (result: DebtorResult) =>
    result.details[0]?.[
      "Номер исполнительного производства и дата возбуждения"
    ]?.split(" ")[0] ?? "—";

  const getAmount = (result: DebtorResult) => {
    const raw = result.details[0]?.["Сумма взысканий"];
    if (!raw) return "—";
    const num = parseFloat(raw);
    return isNaN(num)
      ? raw
      : num.toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₸";
  };

  const titleMap = {
    1: t("debtorStep1Title"),
    2: t("debtorStep2Title"),
    3: t("debtorStep3Title"),
    4: t("debtorStep4Title"),
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{titleMap[step]}</DialogTitle>
        </DialogHeader>

        {loading && (
          <div className="flex flex-col items-center justify-center space-y-4 py-10">
            <Loader2 className="h-10 w-10 text-accent animate-spin" />
            <p className="text-sm text-muted-foreground">{t("debtorSearching")}</p>
          </div>
        )}

        {step === 1 && !loading && (
          <div className="space-y-4 pt-2">
            <p className="text-sm text-muted-foreground">{t("debtorIINDesc")}</p>
            <Input
              placeholder={t("debtorIINPlaceholder")}
              value={iin}
              onChange={(e) =>
                setIin(e.target.value.replace(/\D/g, "").slice(0, 12))
              }
              maxLength={12}
              inputMode="numeric"
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button
              variant="accent"
              className="w-full"
              onClick={handleCheck}
              disabled={iin.length < 12}
            >
              <Search className="mr-2 h-4 w-4" />
              {t("debtorCheck")}
            </Button>
          </div>
        )}

        {step === 2 && !loading && (
          <div className="space-y-4 pt-2">
            <p className="text-sm text-muted-foreground">{t("debtorSelectDoc")}</p>

            {results.length === 0 ? (
              <p className="text-sm text-center py-6 text-muted-foreground">
                Исполнительных производств не найдено
              </p>
            ) : (
              <div className="border border-border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-muted/50 border-b border-border">
                        <th className="p-2.5 w-8" />
                        <th className="p-2.5 text-left font-medium text-muted-foreground">
                          {t("debtorDocNumber")}
                        </th>
                        <th className="p-2.5 text-left font-medium text-muted-foreground hidden sm:table-cell">
                          {t("debtorDocOrgan")}
                        </th>
                        <th className="p-2.5 text-right font-medium text-muted-foreground">
                          {t("debtorDocAmount")}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((doc, idx) => (
                        <tr
                          key={idx}
                          className={`border-b border-border/50 last:border-0 cursor-pointer transition-colors ${
                            selectedIdx === idx ? "bg-accent/10" : "hover:bg-muted/30"
                          }`}
                          onClick={() => setSelectedIdx(idx)}
                        >
                          <td className="p-2.5">
                            <Checkbox
                              checked={selectedIdx === idx}
                              onCheckedChange={() => setSelectedIdx(idx)}
                            />
                          </td>
                          <td className="p-2.5 font-medium text-foreground">
                            {getDocNumber(doc)}
                          </td>
                          <td className="p-2.5 text-muted-foreground hidden sm:table-cell">
                            {doc.authority}
                          </td>
                          <td className="p-2.5 text-right font-medium text-foreground whitespace-nowrap">
                            {getAmount(doc)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <Button
              variant="accent"
              className="w-full"
              disabled={selectedIdx === null}
              onClick={() => setStep(3)}
            >
              {t("debtorRemoveArrest")}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        )}

        {step === 3 && !loading && (
          <div className="space-y-4 pt-2">
            <p className="text-sm text-muted-foreground">{t("debtorPhoneDesc")}</p>
            <Input
              placeholder="+7 (___) ___-__-__"
              value={phone}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "");
                const local = digits.startsWith("7") ? digits.slice(1) : digits;
                const d = local.slice(0, 10);
                let formatted = "+7";
                if (d.length > 0) formatted += " (" + d.slice(0, 3);
                if (d.length >= 3) formatted += ") " + d.slice(3, 6);
                if (d.length >= 6) formatted += "-" + d.slice(6, 8);
                if (d.length >= 8) formatted += "-" + d.slice(8, 10);
                setPhone(formatted);
              }}
              type="tel"
              inputMode="numeric"
            />
            <div
              className="flex items-start gap-2 cursor-pointer"
              onClick={() => setConsent((v) => !v)}
            >
              <Checkbox
                id="consent"
                checked={consent}
                onCheckedChange={(v) => setConsent(!!v)}
                className="mt-0.5 shrink-0"
              />
              <label
                htmlFor="consent"
                className="text-xs text-muted-foreground leading-snug cursor-pointer select-none"
              >
                {t("debtorConsent")}
              </label>
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button
              variant="accent"
              className="w-full"
              onClick={handleSubmitLead}
              disabled={phone.replace(/\D/g, "").length < 11 || !consent}
            >
              {t("debtorConfirm")}
            </Button>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col items-center space-y-4 py-6 text-center">
            <CheckCircle className="h-16 w-16 text-cta" />
            <p className="text-lg font-semibold text-foreground">
              {t("debtorAccepted")}
            </p>
            <p className="text-sm text-muted-foreground">{t("debtorSpecialist")}</p>
            <Button variant="outline" onClick={() => handleClose(false)}>
              {t("modalClose")}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CheckDebtorModal;
