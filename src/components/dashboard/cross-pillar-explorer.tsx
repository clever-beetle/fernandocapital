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
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  COMPANY_RESEARCH_LIST,
  CONNECTED_MACRO_INSIGHTS,
  KNOWLEDGE_MODULES,
} from "@/lib/intelligence-data";
import { ArrowUpRight, Calculator, CheckCircle2 } from "lucide-react";
import { formatRibuanInput } from "@/components/system/system-provider";

export function CrossPillarExplorer() {
  const [activeTab, setActiveTab] = useState<string>("saham");
  const [selectedMacroId, setSelectedMacroId] = useState(
    CONNECTED_MACRO_INSIGHTS[0].id
  );
  const [selectedTicker, setSelectedTicker] = useState(
    COMPANY_RESEARCH_LIST[0].ticker
  );

  const activeMacro =
    CONNECTED_MACRO_INSIGHTS.find((m) => m.id === selectedMacroId) ||
    CONNECTED_MACRO_INSIGHTS[0];
  const activeCompany =
    COMPANY_RESEARCH_LIST.find((c) => c.ticker === selectedTicker) ||
    COMPANY_RESEARCH_LIST[0];

  const marginOfSafetyNum =
    ((activeCompany.intrinsicValue - activeCompany.price) /
      activeCompany.intrinsicValue) *
    100;
  const marginOfSafety = marginOfSafetyNum.toFixed(1);
  const mosProgress = Math.max(18, Math.min(100, 50 + marginOfSafetyNum * 1.6));

  const handleSelectRelatedTicker = (ticker: string) => {
    setSelectedTicker(ticker);
    setActiveTab("saham");
  };

  return (
    <section id="equity-research" className="scroll-mt-24 space-y-5">
      {/* High-Contrast Numbered Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-300 dark:border-slate-800 pb-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2">
            <span className="rounded-md bg-blue-700 text-white px-2.5 py-1 text-xs font-extrabold tracking-wide uppercase">
              BAGIAN 01
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              Valuasi Saham &amp; Edukasi Pasar
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Cek Nilai Wajar 5 Saham Utama Indonesia
          </h2>
          <p className="text-sm font-medium text-muted-foreground">
            Klik kode saham di bawah untuk membandingkan harga acuan studi kasus dengan estimasi nilai wajarnya secara instan.
          </p>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(val) => setActiveTab(String(val))}
        className="w-full space-y-5"
      >
        <TabsList className="w-full sm:w-fit h-auto p-1.5 bg-card border-2 border-slate-300 dark:border-slate-700 rounded-xl grid grid-cols-1 sm:inline-flex gap-1 shadow-xs">
          <TabsTrigger
            value="saham"
            className="px-4 py-2 text-xs sm:text-sm font-bold rounded-lg data-active:bg-[#0B1120] data-active:text-white dark:data-active:bg-blue-600 dark:data-active:text-white"
          >
            1. Cek 5 Saham (BBCA–ASII)
          </TabsTrigger>
          <TabsTrigger
            value="makro"
            className="px-4 py-2 text-xs sm:text-sm font-bold rounded-lg data-active:bg-[#0B1120] data-active:text-white dark:data-active:bg-blue-600 dark:data-active:text-white"
          >
            2. Dampak Ekonomi &amp; Bunga
          </TabsTrigger>
          <TabsTrigger
            value="edukasi"
            className="px-4 py-2 text-xs sm:text-sm font-bold rounded-lg data-active:bg-[#0B1120] data-active:text-white dark:data-active:bg-blue-600 dark:data-active:text-white"
          >
            3. Rumus &amp; Panduan Singkat
          </TabsTrigger>
        </TabsList>

        {/* ===================================================================
            TAB 1: ANALISIS SAHAM (5 EMITEN) — BOLD HIGH-CONTRAST COMPARISON
        =================================================================== */}
        <TabsContent value="saham" keepMounted className="space-y-4">
          {/* 5 Unmistakable High-Contrast Stock Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {COMPANY_RESEARCH_LIST.map((comp) => {
              const active = comp.ticker === activeCompany.ticker;
              return (
                <button
                  key={comp.ticker}
                  type="button"
                  onClick={() => setSelectedTicker(comp.ticker)}
                  className={`text-left rounded-xl p-3 sm:p-3.5 border-2 transition-all cursor-pointer ${
                    active
                      ? "bg-[#0B1120] text-white border-blue-600 ring-2 ring-blue-500/30 shadow-md"
                      : "bg-card text-foreground border-slate-300 dark:border-slate-700 hover:border-blue-600 shadow-2xs"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-sm sm:text-base font-extrabold tracking-tight">
                      {comp.ticker}
                    </span>
                    {active && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                  </div>
                  <div
                    className={`text-xs font-mono font-bold mt-1 ${
                      active ? "text-blue-300" : "text-muted-foreground"
                    }`}
                  >
                    Rp {formatRibuanInput(comp.price, true)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* High-Contrast Master Comparison Card */}
          <Card className="border-2 border-slate-300 dark:border-slate-700 bg-card shadow-md overflow-hidden">
            <CardHeader className="pb-4 bg-slate-900 text-white border-b-2 border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-blue-600 text-white hover:bg-blue-600 font-mono font-bold">
                      {activeCompany.ticker}.JK
                    </Badge>
                    <span className="text-xs font-medium text-slate-300">
                      {activeCompany.sector}
                    </span>
                  </div>
                  <CardTitle className="text-xl sm:text-2xl font-extrabold text-white">
                    {activeCompany.name}
                  </CardTitle>
                </div>
                <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-3 py-1 text-xs font-bold">
                  {activeCompany.verdict}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="pt-6 space-y-6">
              {/* Top Row: Giant Side-by-Side Price vs Fair Value Comparison */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-secondary/50 p-4 space-y-1">
                  <span className="text-xs font-bold text-muted-foreground block">
                    Harga Acuan Studi Kasus (Ilustrasi Preset)
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-foreground block">
                    Rp {formatRibuanInput(activeCompany.price, true)}
                  </span>
                  <span className="text-[11px] text-muted-foreground block">
                    Contoh harga saham untuk simulasi belajar
                  </span>
                </div>

                <div className="rounded-xl border-2 border-blue-600 bg-blue-600/10 dark:bg-blue-500/15 p-4 space-y-1">
                  <span className="text-xs font-bold text-blue-800 dark:text-blue-300 block">
                    Estimasi Nilai Wajar (Intrinsik)
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-blue-700 dark:text-blue-300 block">
                    Rp {formatRibuanInput(activeCompany.intrinsicValue, true)}
                  </span>
                  <span className="text-[11px] font-medium text-blue-800/80 dark:text-blue-200/80 block">
                    Hasil perhitungan valuasi fundamental
                  </span>
                </div>

                <div className="rounded-xl border-2 border-emerald-600/60 bg-emerald-500/10 p-4 flex flex-col justify-between space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
                      Selisih Diskon (Margin of Safety)
                    </span>
                    <span className="text-lg font-extrabold font-mono text-emerald-700 dark:text-emerald-300">
                      +{marginOfSafety}%
                    </span>
                  </div>
                  <Progress
                    value={mosProgress}
                    className="h-2.5"
                    indicatorClassName="bg-emerald-600 dark:bg-emerald-400"
                  />
                  <span className="text-[11px] font-medium text-emerald-900/80 dark:text-emerald-200/80 block">
                    Harga studi kasus lebih rendah {marginOfSafety}% dari nilai wajarnya
                  </span>
                </div>
              </div>

              {/* Middle Row: 3 Plain-Language Financial Ratios */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-card p-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-extrabold text-foreground block">
                      PER (Price to Earnings)
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Harga dibanding laba tahunan
                    </span>
                  </div>
                  <span className="text-xl font-extrabold font-mono text-foreground">
                    {activeCompany.per}x
                  </span>
                </div>

                <div className="rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-card p-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-extrabold text-foreground block">
                      PBV (Price to Book)
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Harga dibanding modal bersih
                    </span>
                  </div>
                  <span className="text-xl font-extrabold font-mono text-foreground">
                    {activeCompany.pbv}x
                  </span>
                </div>

                <div className="rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-card p-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-extrabold text-foreground block">
                      ROE (Return on Equity)
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Tingkat keuntungan perusahaan
                    </span>
                  </div>
                  <span className="text-xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                    {activeCompany.roe}%
                  </span>
                </div>
              </div>

              {/* Bottom Row: Plain Explanation + Big Calculator Action */}
              <div className="grid gap-4 lg:grid-cols-12 items-center rounded-xl bg-secondary/60 border border-slate-300 dark:border-slate-700 p-4 sm:p-5">
                <div className="lg:col-span-8 space-y-2">
                  <div className="text-sm font-bold text-foreground">
                    Ringkasan Fundamental ({activeCompany.earningsGrowthYoY}):
                  </div>
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    {activeCompany.summary}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    <strong>Faktor Ekonomi Utama:</strong> {activeCompany.macroSensitivity}
                  </p>
                </div>
                <div className="lg:col-span-4">
                  <Link
                    href={`/calculator?tab=valuation&ticker=${activeCompany.ticker}`}
                    className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-blue-700 hover:bg-blue-600 text-white py-3.5 px-5 text-sm font-extrabold shadow-sm transition-colors"
                  >
                    <Calculator className="w-4 h-4 shrink-0" />
                    <span>Hitung Sendiri {activeCompany.ticker}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </div>
            </CardContent>

            <CardFooter className="py-3 border-t-2 border-slate-200 dark:border-slate-800 bg-secondary/40 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
              <span>
                Studi Kasus Statis &amp; Preset Simulasi — Bukan Kuotasi Pasar Live BEI.
              </span>
              <span>Sumber: {activeCompany.source}</span>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* ===================================================================
            TAB 2: DAMPAK EKONOMI
        =================================================================== */}
        <TabsContent value="makro" keepMounted className="space-y-4">
          <div id="economic-insights" className="scroll-mt-24 space-y-4">
            <div className="flex flex-wrap gap-2">
              {CONNECTED_MACRO_INSIGHTS.map((item) => {
                const isSelected = item.id === activeMacro.id;
                return (
                  <Button
                    key={item.id}
                    type="button"
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedMacroId(item.id)}
                    className={`rounded-lg font-bold border-2 ${
                      isSelected
                        ? "bg-[#0B1120] text-white border-blue-600"
                        : "border-slate-300 dark:border-slate-700 bg-card"
                    }`}
                  >
                    {item.tag.split("•")[0].trim()}
                  </Button>
                );
              })}
            </div>

            <Card className="border-2 border-slate-300 dark:border-slate-700 bg-card shadow-sm">
              <CardHeader className="pb-3 border-b border-border">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge className="bg-blue-700 text-white font-bold">
                    {activeMacro.tag}
                  </Badge>
                  <span className="text-xs font-medium text-muted-foreground">
                    Klasifikasi: Arsip Studi Kasus Editorial ({activeMacro.date})
                  </span>
                </div>
                <CardTitle className="text-lg sm:text-xl font-extrabold text-foreground pt-1">
                  {activeMacro.title}
                </CardTitle>
                <CardDescription className="text-sm text-foreground/80 leading-relaxed">
                  {activeMacro.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-5 grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-secondary/40 p-4 space-y-2 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-foreground">
                        Dampak ke Saham
                      </span>
                      <Badge variant="outline" className="text-[11px] font-bold">
                        {activeMacro.impacts.equities.direction}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {activeMacro.impacts.equities.detail}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="link"
                    size="xs"
                    onClick={() =>
                      handleSelectRelatedTicker(
                        activeMacro.impacts.equities.relatedTicker
                      )
                    }
                    className="px-0 justify-start font-bold"
                  >
                    Lihat saham {activeMacro.impacts.equities.relatedTicker} →
                  </Button>
                </div>

                <div className="rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-secondary/40 p-4 space-y-2 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-foreground">
                        Dampak ke Obligasi (SBN)
                      </span>
                      <Badge variant="outline" className="text-[11px] font-bold">
                        {activeMacro.impacts.bonds.direction}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {activeMacro.impacts.bonds.detail}
                    </p>
                  </div>
                  <Link
                    href={`/calculator?tab=${activeMacro.linkedToolTab}`}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    {activeMacro.linkedToolLabel} →
                  </Link>
                </div>

                <div className="rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-secondary/40 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-foreground">
                      Dampak ke Emas
                    </span>
                    <Badge variant="outline" className="text-[11px] font-bold">
                      {activeMacro.impacts.gold.direction}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {activeMacro.impacts.gold.detail}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ===================================================================
            TAB 3: PANDUAN EDUKASI
        =================================================================== */}
        <TabsContent value="edukasi" keepMounted className="space-y-4">
          <div id="knowledge" className="scroll-mt-24 grid gap-4 md:grid-cols-2">
            {KNOWLEDGE_MODULES.map((mod) => (
              <Card
                key={mod.id}
                className="border-2 border-slate-300 dark:border-slate-700 bg-card shadow-xs flex flex-col justify-between"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between text-xs font-bold text-primary">
                    <span>{mod.category}</span>
                    <span className="text-muted-foreground">{mod.readTime}</span>
                  </div>
                  <CardTitle className="text-base font-extrabold text-foreground">
                    {mod.title}
                  </CardTitle>
                  <CardDescription className="text-xs text-foreground/80 leading-relaxed">
                    {mod.summary}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="rounded-lg border border-slate-300 dark:border-slate-700 bg-secondary/70 p-3 font-mono text-xs font-bold text-foreground">
                    {mod.formulaOrPrinciple}
                  </div>
                </CardContent>
                <CardFooter className="py-3 border-t border-border bg-secondary/30 flex items-center justify-between text-xs">
                  <span className="font-semibold text-muted-foreground">
                    {mod.level}
                  </span>
                  <Link
                    href={`/calculator?tab=${mod.linkedToolTab}`}
                    className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                  >
                    <span>{mod.linkedToolLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
