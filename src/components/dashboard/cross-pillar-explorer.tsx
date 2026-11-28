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
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  COMPANY_RESEARCH_LIST,
  CONNECTED_MACRO_INSIGHTS,
  KNOWLEDGE_MODULES,
} from "@/lib/intelligence-data";
import {
  ArrowUpRight,
  Building2,
  Calculator,
  CheckCircle2,
  Coins,
  Landmark,
  Layers,
  ShieldCheck,
  TrendingUp,
  BookOpen,
} from "lucide-react";
import { formatRibuanInput } from "@/components/system/system-provider";

export function CrossPillarExplorer() {
  const [equityViewTab, setEquityViewTab] = useState<string>("terminal");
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
  const mosProgress = Math.max(15, Math.min(100, 50 + marginOfSafetyNum * 1.5));
  const roeProgress = Math.max(10, Math.min(100, activeCompany.roe * 3.5));

  const handleSelectRelatedTicker = (ticker: string) => {
    setSelectedTicker(ticker);
    setEquityViewTab("terminal");
    const el = document.getElementById("equity-research");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-16">
      {/* =====================================================================
          PILAR 01: RISET EKUITAS, FUNDAMENTAL & VALUASI EMITEN
      ===================================================================== */}
      <section id="equity-research" className="scroll-mt-28 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-slate-300 dark:border-slate-800 pb-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-[#0B1120] text-white dark:bg-blue-600 font-mono text-xs font-bold px-2.5 py-0.5 rounded-md">
                PILAR 01
              </Badge>
              <Badge variant="outline" className="font-mono text-[11px] border-slate-400">
                Riset Ekuitas &amp; Valuasi Emiten • Metrik Tervalidasi Kode
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Analisis Fundamental, Rasio Keuangan &amp; Valuasi Intrinsik Emiten
            </h2>
          </div>
          <Link
            href="/calculator?tab=comparison"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1120] hover:bg-slate-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2.5 text-xs font-bold self-start md:self-auto shadow-xs transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Komparasi Emiten Mendalam</span>
          </Link>
        </div>

        {/* Institutional Static Case-Study Disclosure */}
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-card px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2 shadow-2xs">
          <span className="text-muted-foreground">
            <strong className="text-foreground">Klasifikasi Data Pilar 01:</strong>{" "}
            Studi Kasus Statis &amp; Preset Simulasi — Bukan Kuotasi Pasar Live BEI.
          </span>
          <span className="font-mono text-[11px] text-primary font-semibold">
            Seluruh parameter EPS, BVPS &amp; tingkat diskonto dapat dimodifikasi pada Pilar 04
          </span>
        </div>

        <Tabs
          value={equityViewTab}
          onValueChange={(val) => setEquityViewTab(String(val))}
          className="w-full space-y-5"
        >
          <TabsList className="w-full sm:w-fit h-auto p-1 bg-card border border-slate-300 dark:border-slate-700 rounded-xl grid grid-cols-2 sm:inline-flex gap-1 shadow-2xs">
            <TabsTrigger
              value="terminal"
              className="px-4 py-2 text-xs font-bold rounded-lg data-active:bg-[#0B1120] data-active:text-white dark:data-active:bg-blue-600 dark:data-active:text-white"
            >
              Profil &amp; Valuasi Emiten
            </TabsTrigger>
            <TabsTrigger
              value="matrix"
              className="px-4 py-2 text-xs font-bold rounded-lg data-active:bg-[#0B1120] data-active:text-white dark:data-active:bg-blue-600 dark:data-active:text-white"
            >
              Matriks Komparatif 5 Emiten
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: MASTER-DETAIL INSTITUTIONAL EQUITY TERMINAL */}
          <TabsContent value="terminal" keepMounted className="space-y-5">
            {/* 5-Issuer Selector Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {COMPANY_RESEARCH_LIST.map((comp) => {
                const active = comp.ticker === activeCompany.ticker;
                return (
                  <button
                    key={comp.ticker}
                    type="button"
                    onClick={() => setSelectedTicker(comp.ticker)}
                    className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? "border-blue-600 bg-[#0B1120] text-white ring-2 ring-blue-500/25 shadow-md"
                        : "border-slate-300 dark:border-slate-700 bg-card hover:border-blue-600 text-foreground shadow-2xs"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Building2
                        className={`w-4 h-4 shrink-0 ${
                          active ? "text-blue-400" : "text-muted-foreground"
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-mono font-extrabold leading-none">
                          {comp.ticker}
                        </div>
                        <div
                          className={`text-[11px] font-mono mt-1 truncate ${
                            active ? "text-slate-300" : "text-muted-foreground"
                          }`}
                        >
                          Rp {formatRibuanInput(comp.price, true)}
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={active ? "secondary" : "outline"}
                      className={`font-mono text-[10px] px-1.5 py-0 h-4 shrink-0 ${
                        active ? "bg-blue-600 text-white border-transparent" : ""
                      }`}
                    >
                      {comp.per}x
                    </Badge>
                  </button>
                );
              })}
            </div>

            {/* Active Issuer Research Card (Full 6 Ratios + Thesis + Earnings + Macro) */}
            <Card className="border border-slate-300 dark:border-slate-700 bg-card shadow-md overflow-hidden">
              <CardHeader className="pb-4 bg-[#0B1120] text-white border-b border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-blue-600 text-white font-mono font-bold">
                        {activeCompany.ticker}.JK
                      </Badge>
                      <span className="text-xs text-slate-300">
                        {activeCompany.sector}
                      </span>
                    </div>
                    <CardTitle className="text-xl sm:text-2xl font-extrabold text-white">
                      {activeCompany.name}
                    </CardTitle>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-3 py-1 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                    {activeCompany.verdict}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="p-6 md:p-7">
                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Left 7 Cols: Thesis, Earnings Quality & Macro Transmission */}
                  <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-secondary/35 p-4 space-y-1.5">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary block">
                          Tesis Investasi &amp; Profil Fundamental
                        </span>
                        <p className="text-sm text-foreground leading-relaxed">
                          {activeCompany.summary}
                        </p>
                      </div>

                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-card p-4 space-y-1.5">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-foreground block">
                            Analisis Kualitas Laba ({activeCompany.earningsGrowthYoY})
                          </span>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {activeCompany.earningsNote}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-card p-4 space-y-1.5">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-foreground block">
                            Sensitivitas Makroekonomi (Pilar 03)
                          </span>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {activeCompany.macroSensitivity}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-muted-foreground">
                      <span>Metodologi: {activeCompany.source}</span>
                      <span>{activeCompany.lastUpdated}</span>
                    </div>
                  </div>

                  {/* Right 5 Cols: Valuation & Complete 6 Financial Ratios */}
                  <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-300 dark:border-slate-700 bg-secondary/45 p-5 space-y-5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                          Ikhtisar Valuasi Intrinsik
                        </span>
                        <Badge className="bg-emerald-600 text-white font-mono text-xs font-bold">
                          MoS +{marginOfSafety}%
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-card p-3.5">
                          <span className="text-[11px] text-muted-foreground block">
                            Harga Acuan Studi Kasus (Ilustrasi Preset)
                          </span>
                          <span className="text-lg font-extrabold font-mono text-foreground mt-1 block">
                            Rp {formatRibuanInput(activeCompany.price, true)}
                          </span>
                        </div>
                        <div className="rounded-xl border border-blue-600/60 bg-blue-600/10 dark:bg-blue-500/15 p-3.5">
                          <span className="text-[11px] font-semibold text-blue-800 dark:text-blue-300 block">
                            Estimasi Nilai Intrinsik
                          </span>
                          <span className="text-lg font-extrabold font-mono text-blue-700 dark:text-blue-300 mt-1 block">
                            Rp {formatRibuanInput(activeCompany.intrinsicValue, true)}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                          <span>Selisih Diskon Valuasi (Margin of Safety)</span>
                          <span className="font-bold text-foreground">+{marginOfSafety}%</span>
                        </div>
                        <Progress
                          value={mosProgress}
                          className="h-2"
                          indicatorClassName="bg-emerald-600 dark:bg-emerald-400"
                        />
                      </div>

                      <Separator />

                      {/* All 6 Key Financial Ratios Restored */}
                      <div className="space-y-2">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground block">
                          Matriks 6 Rasio Fundamental Utama
                        </span>
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-card p-2.5">
                            <span className="text-[10px] font-mono text-muted-foreground uppercase block">
                              P/E (PER)
                            </span>
                            <span className="text-sm font-extrabold font-mono text-foreground">
                              {activeCompany.per}x
                            </span>
                          </div>
                          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-card p-2.5">
                            <span className="text-[10px] font-mono text-muted-foreground uppercase block">
                              P/BV (PBV)
                            </span>
                            <span className="text-sm font-extrabold font-mono text-foreground">
                              {activeCompany.pbv}x
                            </span>
                          </div>
                          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-card p-2.5">
                            <span className="text-[10px] font-mono text-muted-foreground uppercase block">
                              ROE
                            </span>
                            <span className="text-sm font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                              {activeCompany.roe}%
                            </span>
                            <Progress value={roeProgress} className="h-1 mt-1" />
                          </div>
                          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-card p-2.5">
                            <span className="text-[10px] font-mono text-muted-foreground uppercase block">
                              Div. Yield
                            </span>
                            <span className="text-sm font-extrabold font-mono text-foreground">
                              {activeCompany.dividendYield}%
                            </span>
                          </div>
                          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-card p-2.5">
                            <span className="text-[10px] font-mono text-muted-foreground uppercase block">
                              DER
                            </span>
                            <span className="text-sm font-extrabold font-mono text-foreground">
                              {activeCompany.der}x
                            </span>
                          </div>
                          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-card p-2.5">
                            <span className="text-[10px] font-mono text-muted-foreground uppercase block">
                              Laba YoY
                            </span>
                            <span className="text-sm font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                              {activeCompany.earningsGrowthYoY.replace(" YoY", "")}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Link
                      href={`/calculator?tab=valuation&ticker=${activeCompany.ticker}`}
                      className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-blue-700 hover:bg-blue-600 text-white py-3 px-4 text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>Uji Parameter Valuasi {activeCompany.ticker} (Pilar 04)</span>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: FULL 5-ISSUER INSTITUTIONAL COMPARISON MATRIX */}
          <TabsContent value="matrix" keepMounted>
            <Card className="border border-slate-300 dark:border-slate-700 bg-card shadow-sm overflow-hidden">
              <CardHeader className="pb-3 bg-[#0B1120] text-white border-b border-slate-800">
                <CardTitle className="text-base sm:text-lg font-extrabold text-white">
                  Matriks Perbandingan Kuantitatif 5 Emiten Cakupan Riset
                </CardTitle>
                <CardDescription className="text-xs text-slate-300">
                  Studi Kasus Statis &amp; Preset Simulasi — Bukan Kuotasi Pasar Live BEI.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/60">
                      <TableHead className="pl-4 text-xs font-bold">Emiten</TableHead>
                      <TableHead className="text-right text-xs font-bold">Harga Studi Kasus</TableHead>
                      <TableHead className="text-right text-xs font-bold">Nilai Intrinsik</TableHead>
                      <TableHead className="text-right text-xs font-bold">MoS</TableHead>
                      <TableHead className="text-right text-xs font-bold">PER</TableHead>
                      <TableHead className="text-right text-xs font-bold">PBV</TableHead>
                      <TableHead className="text-right text-xs font-bold">ROE</TableHead>
                      <TableHead className="text-right text-xs font-bold">DER</TableHead>
                      <TableHead className="text-right pr-4 text-xs font-bold">Div. Yield</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {COMPANY_RESEARCH_LIST.map((comp) => {
                      const mos = (
                        ((comp.intrinsicValue - comp.price) / comp.intrinsicValue) *
                        100
                      ).toFixed(1);
                      return (
                        <TableRow key={comp.ticker} className="text-xs font-mono">
                          <TableCell className="pl-4 py-3 font-sans">
                            <div className="font-extrabold text-foreground">{comp.ticker}</div>
                            <div className="text-[11px] text-muted-foreground truncate max-w-[180px]">
                              {comp.name}
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-semibold">
                            Rp {formatRibuanInput(comp.price, true)}
                          </TableCell>
                          <TableCell className="text-right font-bold text-primary">
                            Rp {formatRibuanInput(comp.intrinsicValue, true)}
                          </TableCell>
                          <TableCell className="text-right font-bold text-emerald-600 dark:text-emerald-400">
                            +{mos}%
                          </TableCell>
                          <TableCell className="text-right">{comp.per}x</TableCell>
                          <TableCell className="text-right">{comp.pbv}x</TableCell>
                          <TableCell className="text-right font-bold">{comp.roe}%</TableCell>
                          <TableCell className="text-right">{comp.der}x</TableCell>
                          <TableCell className="text-right pr-4">{comp.dividendYield}%</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* =====================================================================
          PILAR 03: ANALISIS MAKROEKONOMI & TRANSMISI LINTAS ASET (RESTORED)
      ===================================================================== */}
      <section id="economic-insights" className="scroll-mt-28 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-slate-300 dark:border-slate-800 pb-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-[#0B1120] text-white dark:bg-blue-600 font-mono text-xs font-bold px-2.5 py-0.5 rounded-md">
                PILAR 03
              </Badge>
              <Badge variant="outline" className="font-mono text-[11px] border-slate-400">
                Analisis Makroekonomi • Matriks Transmisi Lintas Aset
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Pemetaan Katalis Makroekonomi terhadap Ekuitas, Surat Utang &amp; Emas
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
            Pilih skenario kebijakan moneter atau siklus ekonomi di bawah untuk meninjau mekanisme transmisinya ke setiap kelas aset.
          </p>
        </div>

        {/* 3 Scenario Selector Cards */}
        <div className="grid gap-3.5 md:grid-cols-3">
          {CONNECTED_MACRO_INSIGHTS.map((item, idx) => {
            const isSelected = item.id === activeMacro.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedMacroId(item.id)}
                className="text-left group cursor-pointer focus:outline-none"
              >
                <Card
                  className={`h-full transition-all duration-200 ${
                    isSelected
                      ? "border-blue-600 bg-[#0B1120] text-white ring-2 ring-blue-500/25 shadow-md"
                      : "border-slate-300 dark:border-slate-700 bg-card hover:border-blue-600"
                  }`}
                >
                  <CardHeader className="pb-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        className={`font-mono text-[10px] uppercase tracking-wider ${
                          isSelected
                            ? "bg-blue-600 text-white"
                            : "bg-secondary text-foreground"
                        }`}
                      >
                        03.{idx + 1} • {item.tag.split("•")[0].trim()}
                      </Badge>
                    </div>
                    <CardTitle
                      className={`text-sm sm:text-base font-extrabold leading-snug ${
                        isSelected ? "text-white" : "text-foreground"
                      }`}
                    >
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                </Card>
              </button>
            );
          })}
        </div>

        {/* Active Cross-Asset Transmission Matrix */}
        <Card className="border border-slate-300 dark:border-slate-700 bg-card shadow-md overflow-hidden">
          <CardHeader className="pb-4 border-b border-border bg-secondary/35">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    {activeMacro.tag}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-[11px] border-emerald-600/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                    Tinjauan Analitis Terverifikasi
                  </Badge>
                </div>
                <CardTitle className="text-xl font-extrabold text-foreground">
                  {activeMacro.title}
                </CardTitle>
                <CardDescription className="text-sm text-foreground/85 leading-relaxed">
                  {activeMacro.summary}
                </CardDescription>
              </div>

              <div className="shrink-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-card p-3.5 text-xs space-y-1 font-mono">
                <p className="text-muted-foreground uppercase text-[10px]">
                  Klasifikasi Dokumen
                </p>
                <p className="font-semibold text-foreground">{activeMacro.source}</p>
                <p className="text-muted-foreground">{activeMacro.date}</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6 grid gap-4 md:grid-cols-3">
            {/* Asset Class 1: Equities */}
            <Card className="border border-slate-200 dark:border-slate-700 bg-secondary/25 flex flex-col justify-between">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground">
                    <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    Pasar Ekuitas
                  </span>
                  <Badge
                    variant="outline"
                    className="border-emerald-600/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold"
                  >
                    {activeMacro.impacts.equities.direction}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pb-4">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {activeMacro.impacts.equities.detail}
                </p>
              </CardContent>
              <CardFooter className="pt-3 border-t border-border bg-card">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    handleSelectRelatedTicker(
                      activeMacro.impacts.equities.relatedTicker
                    )
                  }
                  className="w-full justify-between text-xs font-bold border-slate-300 dark:border-slate-600"
                >
                  <span>
                    Tinjau Emiten {activeMacro.impacts.equities.relatedTicker} (Pilar 01)
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
                </Button>
              </CardFooter>
            </Card>

            {/* Asset Class 2: Sovereign Bonds */}
            <Card className="border border-slate-200 dark:border-slate-700 bg-secondary/25 flex flex-col justify-between">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground">
                    <Landmark className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    Surat Utang Negara (SBN)
                  </span>
                  <Badge variant="secondary" className="font-semibold">
                    {activeMacro.impacts.bonds.direction}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pb-4">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {activeMacro.impacts.bonds.detail}
                </p>
              </CardContent>
              <CardFooter className="pt-3 border-t border-border bg-card">
                <Link
                  href={`/calculator?tab=${activeMacro.linkedToolTab}`}
                  className="inline-flex items-center justify-between w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-card hover:bg-secondary px-3 py-1.5 text-xs font-bold text-foreground transition-colors"
                >
                  <span>{activeMacro.linkedToolLabel}</span>
                  <Calculator className="w-3.5 h-3.5 text-primary" />
                </Link>
              </CardFooter>
            </Card>

            {/* Asset Class 3: Physical Gold & Spot */}
            <Card className="border border-slate-200 dark:border-slate-700 bg-secondary/25 flex flex-col justify-between">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground">
                    <Coins className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    Logam Mulia &amp; Nilai Tukar
                  </span>
                  <Badge
                    variant="outline"
                    className="border-amber-500/50 bg-amber-500/10 text-amber-800 dark:text-amber-300 font-semibold"
                  >
                    {activeMacro.impacts.gold.direction}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pb-4">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {activeMacro.impacts.gold.detail}
                </p>
              </CardContent>
              <CardFooter className="pt-3 border-t border-border bg-card">
                <a
                  href="#knowledge"
                  className="inline-flex items-center justify-between w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-card hover:bg-secondary px-3 py-1.5 text-xs font-bold text-foreground transition-colors"
                >
                  <span className="truncate">Metodologi Terkait (Pilar 05)</span>
                  <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
                </a>
              </CardFooter>
            </Card>
          </CardContent>
        </Card>
      </section>

      {/* =====================================================================
          PILAR 05: METODOLOGI & LITERATUR FINANSIAL (RESTORED WITH KEY TAKEAWAY)
      ===================================================================== */}
      <section id="knowledge" className="scroll-mt-28 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-slate-300 dark:border-slate-800 pb-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-[#0B1120] text-white dark:bg-blue-600 font-mono text-xs font-bold px-2.5 py-0.5 rounded-md">
                PILAR 05
              </Badge>
              <Badge variant="outline" className="font-mono text-[11px] border-slate-400">
                Metodologi Kuantitatif &amp; Literatur Investasi
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Kerangka Metodologi Valuasi, Akuntansi &amp; Alokasi Modal
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
            Landasan teoretis dan persamaan kuantitatif yang digunakan pada seluruh mesin kalkulasi Fernando Capital.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {KNOWLEDGE_MODULES.map((mod) => (
            <Card
              key={mod.id}
              className="border border-slate-300 dark:border-slate-700 bg-card shadow-sm flex flex-col justify-between overflow-hidden"
            >
              <CardHeader className="pb-3 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    {mod.category}
                  </Badge>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {mod.level} • {mod.readTime}
                  </span>
                </div>
                <CardTitle className="text-lg font-extrabold text-foreground leading-snug">
                  {mod.title}
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {mod.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-[#0B1120] text-slate-100 p-3.5 font-mono text-xs">
                  <span className="text-[10px] uppercase tracking-wider text-amber-400 block mb-1">
                    Persamaan / Prinsip Kuantitatif
                  </span>
                  {mod.formulaOrPrinciple}
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-secondary/45 p-3.5 text-xs space-y-1">
                  <span className="font-bold text-foreground block">
                    Implikasi Analitis Utama:
                  </span>
                  <p className="text-muted-foreground leading-relaxed">
                    {mod.keyTakeaway}
                  </p>
                </div>
              </CardContent>

              <CardFooter className="py-3 border-t border-border bg-secondary/25 flex items-center justify-between text-xs">
                <span className="font-mono text-[11px] text-muted-foreground">
                  Klasifikasi: {mod.level}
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
      </section>
    </div>
  );
}
