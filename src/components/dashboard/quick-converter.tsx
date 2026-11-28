"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowDownUp, Calculator } from "lucide-react";
import {
  formatRibuanInput,
  parseRibuanInput,
} from "@/components/system/system-provider";
import { DEFAULT_ANTAM_1G_IDR } from "@/lib/gold-pricing";
import { toast } from "sonner";

export function QuickConverter({
  currentAntamPrice,
}: {
  currentAntamPrice: number;
}) {
  const initialRef =
    currentAntamPrice > 0 ? Math.round(currentAntamPrice) : DEFAULT_ANTAM_1G_IDR;
  const [refPriceText, setRefPriceText] = useState(() =>
    formatRibuanInput(initialRef, true)
  );
  const parsedRef = parseRibuanInput(refPriceText);
  const effectivePrice =
    Number.isFinite(parsedRef) && parsedRef > 0
      ? Math.round(parsedRef)
      : DEFAULT_ANTAM_1G_IDR;

  const [idrText, setIdrText] = useState("10.000.000");
  const [gramText, setGramText] = useState(() => {
    const gr = 10000000 / initialRef;
    return gr.toFixed(2).replace(".", ",");
  });

  const handleRefPriceChange = (val: string) => {
    const formatted = formatRibuanInput(val, false);
    setRefPriceText(formatted);
    const nextRef = parseRibuanInput(formatted);
    const activeRef =
      Number.isFinite(nextRef) && nextRef > 0
        ? Math.round(nextRef)
        : DEFAULT_ANTAM_1G_IDR;
    const idrVal = parseRibuanInput(idrText);
    const gr = idrVal > 0 ? idrVal / activeRef : 0;
    setGramText(gr > 0 ? gr.toFixed(2).replace(".", ",") : "0");
  };

  const handleIdrChange = (val: string) => {
    const formatted = formatRibuanInput(val, false);
    setIdrText(formatted);
    const idrVal = parseRibuanInput(formatted);
    const gr = idrVal > 0 ? idrVal / effectivePrice : 0;
    setGramText(gr > 0 ? gr.toFixed(2).replace(".", ",") : "0");
  };

  const handleGramChange = (val: string) => {
    const formatted = formatRibuanInput(val, false);
    setGramText(formatted);
    const grVal = parseRibuanInput(formatted);
    const idr = grVal > 0 ? Math.round(grVal * effectivePrice) : 0;
    setIdrText(idr > 0 ? formatRibuanInput(idr, true) : "0");
  };

  const handleSwapDirection = () => {
    const idrVal = parseRibuanInput(idrText);
    const gr = idrVal > 0 ? idrVal / effectivePrice : 0;
    setGramText(gr > 0 ? gr.toFixed(2).replace(".", ",") : "0");
  };

  const handleCalculateSummary = () => {
    const idrVal = parseRibuanInput(idrText);
    const grVal = idrVal / effectivePrice;
    const withTax = idrVal * 1.0025;
    toast.success(
      `Estimasi Kuantitas Emas Fisik: ${grVal.toFixed(3).replace(".", ",")} gram`,
      {
        description: `Nilai transaksi termasuk PPh Pasal 22 (0,25%): Rp ${formatRibuanInput(
          Math.round(withTax),
          true
        )}`,
      }
    );
  };

  return (
    <Card className="border border-slate-300 dark:border-slate-700 bg-card shadow-sm overflow-hidden">
      <CardHeader className="pb-3 bg-[#0B1120] text-white border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-blue-600 text-white">
            <Calculator className="w-3.5 h-3.5" />
          </span>
          <CardTitle className="text-sm sm:text-base font-extrabold text-white">
            Kalkulator Alokasi &amp; Konversi Emas
          </CardTitle>
        </div>
        <CardDescription className="text-[11px] text-slate-300">
          Simulasi &amp; Estimasi Referensi Internal — Bukan Daftar Harga Resmi PT Antam Tbk.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-4 space-y-3.5">
        <div className="space-y-1.5">
          <Label htmlFor="quick-conv-ref-1g" className="text-xs font-semibold text-foreground">
            Harga Referensi Dasar 1 Gram (IDR)
          </Label>
          <Input
            id="quick-conv-ref-1g"
            type="text"
            inputMode="decimal"
            value={refPriceText}
            onChange={(e) => handleRefPriceChange(e.target.value)}
            className="auto-ribuan h-10 border border-slate-300 dark:border-slate-600 bg-background font-mono text-sm font-bold"
            placeholder="2.725.000"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-foreground">
            Nilai Alokasi Modal (IDR)
          </Label>
          <Input
            type="text"
            inputMode="decimal"
            value={idrText}
            onChange={(e) => handleIdrChange(e.target.value)}
            className="auto-ribuan h-10 border border-slate-300 dark:border-slate-600 bg-background font-mono text-sm font-bold"
            placeholder="10.000.000"
          />
        </div>

        <div className="flex justify-center -my-1">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={handleSwapDirection}
            title="Sinkronkan ulang konversi"
            className="rounded-full border border-slate-300 dark:border-slate-600"
          >
            <ArrowDownUp className="h-3.5 w-3.5 text-foreground" />
          </Button>
        </div>

        <div className="rounded-xl border border-amber-500/70 bg-amber-500/10 p-3 space-y-1">
          <Label className="text-xs font-bold text-amber-900 dark:text-amber-300">
            Estimasi Kuantitas Emas Fisik (Gram)
          </Label>
          <div className="relative">
            <Input
              type="text"
              inputMode="decimal"
              value={gramText}
              onChange={(e) => handleGramChange(e.target.value)}
              className="auto-ribuan h-10 pr-14 border border-amber-500/60 bg-card font-mono text-base font-extrabold text-foreground"
              placeholder="3,67"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono font-bold text-muted-foreground text-xs">
              gram
            </span>
          </div>
        </div>

        <Button
          type="button"
          onClick={handleCalculateSummary}
          className="w-full h-10 text-xs font-bold uppercase tracking-wider bg-[#0B1120] hover:bg-slate-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          Hitung Nilai Termasuk PPh 22 (0,25%)
        </Button>
      </CardContent>
    </Card>
  );
}
