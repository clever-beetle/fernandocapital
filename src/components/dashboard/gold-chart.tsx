"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  ANTAM_ALL_TIERS,
  ANTAM_SUMMARY_TIERS,
  calculateAntamTierPricing,
  DEFAULT_ANTAM_1G_IDR,
} from "@/lib/gold-pricing";
import {
  formatRibuanInput,
  parseRibuanInput,
} from "@/components/system/system-provider";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight, Coins } from "lucide-react";

interface GoldChartProps {
  data?: {
    time: string;
    price: number;
  }[];
  currentPrice: number;
  isRupiah?: boolean;
}

const GOLD_REF_PRESETS = [
  { label: "Rp 1,60 Jt", value: 1600000 },
  { label: "Rp 2,50 Jt", value: 2500000 },
  { label: "Rp 2,725 Jt", value: 2725000 },
  { label: "Rp 3,00 Jt", value: 3000000 },
];

export function GoldChart({
  data,
  currentPrice,
  isRupiah = true,
}: GoldChartProps) {
  void data;
  void isRupiah;

  const initialPreset =
    Number.isFinite(currentPrice) && currentPrice > 0
      ? Math.round(currentPrice)
      : DEFAULT_ANTAM_1G_IDR;

  const [refInputText, setRefInputText] = useState(() =>
    formatRibuanInput(initialPreset, true)
  );

  const parsedRef1g = parseRibuanInput(refInputText);
  const effectiveRef1g =
    Number.isFinite(parsedRef1g) && parsedRef1g > 0
      ? Math.round(parsedRef1g)
      : DEFAULT_ANTAM_1G_IDR;

  const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);

  const tier10g = calculateAntamTierPricing(effectiveRef1g, 10, 0.9815);

  const curveData = ANTAM_ALL_TIERS.filter((t) => t.weight <= 100).map((t) => {
    const p = calculateAntamTierPricing(effectiveRef1g, t.weight, t.multiplier);
    return {
      tier: t.label,
      perGram: p.effectivePerGram,
    };
  });

  return (
    <Card className="w-full border-2 border-slate-300 dark:border-slate-700 bg-card shadow-sm h-full flex flex-col justify-between overflow-hidden">
      <CardHeader className="pb-4 border-b-2 border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-amber-500 text-slate-950">
                <Coins className="w-4 h-4" />
              </span>
              <CardTitle className="text-lg sm:text-xl font-extrabold text-foreground">
                Simulator Harga Pecahan Emas (0.5g – 100g)
              </CardTitle>
            </div>
            <CardDescription className="text-xs font-medium text-muted-foreground">
              Simulasi &amp; Estimasi Referensi Internal — Bukan Daftar Harga Resmi PT Antam Tbk.
            </CardDescription>
          </div>
          <div className="text-left sm:text-right shrink-0 rounded-xl bg-[#0B1120] text-white px-4 py-2.5 border border-slate-700">
            <span className="text-[11px] font-bold text-amber-400 block">
              Acuan 1 Gram Aktif
            </span>
            <div className="text-xl font-extrabold font-mono text-white">
              {formatRupiah(effectiveRef1g)}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-5 space-y-5 flex-1">
        {/* High-Contrast 1g Input + Preset Buttons */}
        <div className="grid gap-4 sm:grid-cols-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-secondary/50 p-4">
          <div className="space-y-2">
            <Label htmlFor="home-gold-ref-1g" className="text-xs font-extrabold text-foreground">
              Ubah Harga Acuan 1 Gram (Rp)
            </Label>
            <Input
              id="home-gold-ref-1g"
              type="text"
              inputMode="decimal"
              value={refInputText}
              onChange={(e) =>
                setRefInputText(formatRibuanInput(e.target.value, false))
              }
              className="auto-ribuan bg-card border-2 border-slate-300 dark:border-slate-600 h-11 font-mono text-base font-extrabold"
              placeholder="2.725.000"
            />
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {GOLD_REF_PRESETS.map((preset) => {
                const active = effectiveRef1g === preset.value;
                return (
                  <Button
                    key={preset.value}
                    type="button"
                    variant={active ? "default" : "outline"}
                    size="xs"
                    onClick={() =>
                      setRefInputText(formatRibuanInput(preset.value, true))
                    }
                    className={`text-[11px] font-bold ${
                      active
                        ? "bg-[#0B1120] text-white dark:bg-amber-500 dark:text-slate-950"
                        : "border-slate-300 dark:border-slate-600 bg-card"
                    }`}
                  >
                    {preset.label}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-card border-2 border-emerald-600/40 p-3.5 flex flex-col justify-center space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-muted-foreground">
                Pecahan Favorit 10 Gram (+PPh)
              </span>
              <Badge className="bg-emerald-600 text-white text-[10px] font-bold">
                Lebih Hemat/gr
              </Badge>
            </div>
            <div className="text-xl font-extrabold font-mono text-foreground">
              {formatRupiah(tier10g.taxPrice)}
            </div>
            <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">
              Est. Jual Kembali (Buyback): {formatRupiah(tier10g.buybackEstimate)}
            </span>
          </div>
        </div>

        {/* Live Interactive Deterministic Price-per-Gram Curve Chart */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
            <span className="font-extrabold text-foreground">
              Grafik Harga per Gram: Makin Besar Gramasi, Makin Murah per Gramnya
            </span>
          </div>
          <div className="h-[175px] w-full rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-card pt-3 pr-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={curveData}
                margin={{ top: 6, right: 10, left: 4, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="goldCurveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D97706" stopOpacity={0.38} />
                    <stop offset="95%" stopColor="#D97706" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="tier"
                  stroke="var(--foreground)"
                  fontSize={11}
                  fontWeight={700}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={10}
                  fontWeight={600}
                  tickLine={false}
                  axisLine={false}
                  domain={["auto", "auto"]}
                  width={72}
                  tickFormatter={(v: number) =>
                    `${(Number(v) / 1000000).toFixed(2)} Jt`
                  }
                />
                <Tooltip
                  formatter={(val: unknown) => [
                    `${formatRupiah(Number(val))}/gram`,
                    "Harga per Gram (+PPh)",
                  ]}
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    borderColor: "var(--border)",
                    color: "var(--foreground)",
                    borderRadius: "10px",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="perGram"
                  stroke="#D97706"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#goldCurveFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Crisp 6-Tier Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {ANTAM_SUMMARY_TIERS.map((tier) => {
            const pricing = calculateAntamTierPricing(
              effectiveRef1g,
              tier.weight,
              tier.multiplier
            );
            const efficiencyScore = Math.round(
              Math.max(25, Math.min(100, (1.05 - tier.multiplier) * 1250))
            );
            return (
              <div
                key={tier.label}
                className="rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-card hover:border-amber-500 transition-colors p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-foreground">
                    {tier.label}
                  </span>
                  <span className="text-amber-700 dark:text-amber-400 font-mono text-[11px] font-bold">
                    {(tier.multiplier * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="text-sm font-extrabold font-mono text-foreground">
                  {formatRupiah(pricing.effectivePerGram)}
                  <span className="text-[11px] font-medium text-muted-foreground">
                    /g
                  </span>
                </div>
                <Progress
                  value={efficiencyScore}
                  className="h-2"
                  indicatorClassName="bg-amber-500"
                />
                <div className="text-[11px] font-medium text-muted-foreground truncate">
                  Total: {formatRupiah(pricing.taxPrice)}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>

      <CardFooter className="py-3.5 border-t-2 border-slate-200 dark:border-slate-800 bg-secondary/40 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
        <span>Simulasi deterministik internal (+PPh 0.25%)</span>
        <Link
          href="/calculator?tab=gold"
          className="inline-flex items-center gap-1 font-extrabold text-primary hover:underline"
        >
          <span>Lihat Tabel Lengkap 0.5g–1000g</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </CardFooter>
    </Card>
  );
}
