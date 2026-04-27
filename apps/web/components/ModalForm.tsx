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
import { CheckCircle, Loader2 } from "lucide-react";
import { useLang } from "@/app/i18n/LanguageContext";

const SCRIPT_URL = process.env.NEXT_PUBLIC_SHEETS_WEBAPP_URL ?? "";

interface ModalFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  target: string;
}

const ModalForm = ({ open, onOpenChange, target }: ModalFormProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const { t } = useLang();

  const handleSubmit = async () => {
    if (!name || !phone) return;
    setLoading(true);
    try {
      const body = new URLSearchParams({ name, phone, page: target });
      await fetch(SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: body.toString(),
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = (val: boolean) => {
    onOpenChange(val);
    if (!val)
      setTimeout(() => {
        setSubmitted(false);
        setName("");
        setPhone("");
        setCode("");
      }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {submitted ? t("modalAccepted") : t("modalTitle")}
          </DialogTitle>
        </DialogHeader>

        {!submitted ? (
          <div className="space-y-4 pt-2">
            <p className="text-sm text-muted-foreground">{t("modalDesc")}</p>
            <Input
              placeholder={t("modalNamePlaceholder")}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              placeholder={t("modalPhonePlaceholder")}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
            />
            <Input
              placeholder={t("modalCodePlaceholder")}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              inputMode="numeric"
              maxLength={6}
            />
            <Button
              variant="accent"
              className="w-full"
              onClick={handleSubmit}
              disabled={!name || !phone || loading}
            >
              {loading && <Loader2 className="animate-spin" />}
              {t("modalSubmit")}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-4 py-6 text-center">
            <CheckCircle className="h-16 w-16 text-cta" />
            <p className="text-lg font-semibold text-foreground">
              {t("modalThanks")} {name}!
            </p>
            <p className="text-sm text-muted-foreground">{t("modalCallback")}</p>
            <Button variant="outline" onClick={() => handleClose(false)}>
              {t("modalClose")}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ModalForm;
