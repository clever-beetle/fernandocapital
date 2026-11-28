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
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { GoldChart } from "@/components/dashboard/gold-chart";
import { QuickConverter } from "@/components/dashboard/quick-converter";
import { CrossPillarExplorer } from "@/components/dashboard/cross-pillar-explorer";
import { UsdIdrHistoryChart } from "@/components/dashboard/usd-idr-history-chart";
import { FIVE_AUTOMATED_SYSTEMS, FIVE_PILLARS } from "@/lib/intelligence-data";
import {
  ArrowUpRight,
  Calculator,
  BookOpen,
  Scale,
  TrendingUp,
  Coins,
  Layers,
  Globe,
  ShieldCheck,
  Database,
  Clock,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import { getPublishedArticles } from "@/lib/research-cms";
import {
  ANTAM_SUMMARY_TIERS,
  calculateAntamTierPricing,
  DEFAULT_ANTAM_1G_IDR,
  formatWibDateTime,
} from "@/lib/gold-pricing";
import {
  formatIdrPerUsdDisplay,
  formatPercentIndicatorDisplay,
  FRED_LEGAL_URL,
  FRED_TERMS_OF_USE_URL,
  getDashboardMarketOverview,
  type IndicatorFreshnessStatus,
} from "@/lib/market-data/read";
import { getVersionInfo } from "@/lib/version";

export const dynamic = "force-dynamic";

const formatRupiah = (number: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
};

function getInstitutionalStatusLabel(status: IndicatorFreshnessStatus): {
  label: string;
  classes: string;
} {
  switch (status) {
    case "fresh":
      return {
        label: "Terverifikasi (SLA Aktif)",
        classes:
          "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35",
      };
    case "stale":
      return {
        label: "Observasi Terakhir Dipertahankan",
        classes:
          "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40",
      };
    case "unavailable":
      return {
        label: "Gangguan Koneksi Sumber",
        classes:
          "bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/35",
      };
    case "not_yet_populated":
    default:
      return {
        label: "Menunggu Aktivasi Sumber",
        classes:
          "bg-secondary text-muted-foreground border-slate-300 dark:border-slate-700",
      };
  }
}

const PILLAR_TOP_BORDERS = [
  "border-t-4 border-t-blue-600",
  "border-t-4 border-t-amber-500",
  "border-t-4 border-t-indigo-600",
  "border-t-4 border-t-emerald-600",
  "border-t-4 border-t-slate-700 dark:border-t-slate-400",
];

export default async function Dashboard() {
  const [latestResearch, marketOverview] = await Promise.all([
    getPublishedArticles(3),
    getDashboardMarketOverview(),
  ]);

  const versionInfo = getVersionInfo(false);
  const lastUpdateDate = formatWibDateTime(new Date());
  const currentAntamPrice = DEFAULT_ANTAM_1G_IDR;
  const chartDataIdr: { time: string; price: number }[] = [];

  const usdIdr = marketOverview.indicators.USD_IDR;
  const xauUsd = marketOverview.indicators.XAU_USD;
  const ihsg = marketOverview.indicators.IHSG;
  const biRate = marketOverview.indicators.BI_RATE;
  const sbn10y = marketOverview.indicators.SBN_10Y;
  const fedFunds = marketOverview.indicators.FED_FUNDS;
  const us10y = marketOverview.indicators.US_10Y;

  const formattedUsdIdr = formatIdrPerUsdDisplay(usdIdr.trimmedDecimalValue);
  const formattedFedFunds = formatPercentIndicatorDisplay(
    fedFunds.trimmedDecimalValue
  );
  const formattedUs10y = formatPercentIndicatorDisplay(
    us10y.trimmedDecimalValue
  );
  const usdStatus = getInstitutionalStatusLabel(usdIdr.freshnessStatus);

  return (
    <div className="space-y-16 pb-10">
      {/* =====================================================================
          1. EXECUTIVE COMMAND HERO & 5-PILLAR ARCHITECTURAL MATRIX
      ===================================================================== */}
      <section className="space-y-6">
        <div className="rounded-2xl bg-[#0B1120] text-white p-6 sm:p-9 lg:p-10 border border-slate-800 shadow-xl">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            {/* Left 7 Cols: Institutional Identity & Executive Actions */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-[11px] font-mono font-bold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Web Platform Active • Rilis v{versionInfo.version}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-mono text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>70% Otomasi AI • 30% Supervisi Editor</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.14]">
                Platform Intelijen Finansial, Riset Ekuitas &amp;{" "}
                <span className="text-amber-400">Valuasi Kuantitatif</span> Independen.
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Mengintegrasikan pemantauan kurs referensi bank sentral, analisis fundamental emiten Bursa Efek Indonesia, pemodelan struktur harga logam mulia fisik, serta mesin kalkulasi deterministik berbasis sumber resmi.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/calculator"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 text-xs sm:text-sm font-bold transition-colors shadow-sm"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Terminal 5 Kalkulator Kuantitatif</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/research"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 text-white px-5 py-3 text-xs sm:text-sm font-bold transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-blue-300" />
                  <span>Direktori Publikasi Riset</span>
                </Link>
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 px-4 py-3 text-xs sm:text-sm font-bold transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>AI Research Studio</span>
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Restored Database Telemetry Snapshot */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-slate-900/95 border border-slate-700/90 p-5 space-y-4 shadow-inner">
                <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
                    <Database className="w-3.5 h-3.5 text-amber-400" />
                    Telemetri Sistem • Neon PostgreSQL
                  </span>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 font-mono text-[10px]">
                    Sinkronisasi EOD
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#0B1120] border border-slate-800 p-3.5 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                      Kurs Referensi USD/IDR
                    </span>
                    <span className="text-lg sm:text-xl font-extrabold font-mono text-white block">
                      {formattedUsdIdr || "Belum Tersedia"}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 block">
                      ECB Ref • {usdIdr.sourceDate || "Harian"}
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#0B1120] border border-slate-800 p-3.5 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                      Parameter Emas 1g
                    </span>
                    <span className="text-lg sm:text-xl font-extrabold font-mono text-white block">
                      {formatRupiah(currentAntamPrice)}
                    </span>
                    <span className="text-[10px] font-mono text-amber-400 block">
                      Acuan Internal • +PPh 0,25%
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-[#0B1120] border border-slate-800 px-3.5 py-2.5 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Cakupan Registri Aktif:</span>
                  <span className="font-bold text-slate-100">
                    10 Indikator Makro • 5 Emiten IDX
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Restored 5 Core Pillars Architectural Matrix */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground">
              Arsitektur 5 Pilar Riset &amp; Analisis Terintegrasi
            </span>
            <span className="hidden sm:inline text-xs text-muted-foreground">
              Pilih modul untuk menavigasi langsung ke instrumen terkait
            </span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_PILLARS.map((pillar, idx) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="group block h-full focus:outline-none"
              >
                <Card
                  className={`h-full border border-slate-300 dark:border-slate-700 bg-card hover:border-blue-600 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between ${
                    PILLAR_TOP_BORDERS[idx % PILLAR_TOP_BORDERS.length]
                  }`}
                >
                  <CardHeader className="pb-2 space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge className="bg-[#0B1120] text-white dark:bg-slate-800 font-mono text-[11px] font-bold px-2 py-0.5 rounded">
                        PILAR {pillar.number}
                      </Badge>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <CardTitle className="text-sm sm:text-base font-extrabold text-foreground group-hover:text-primary transition-colors">
                      {pillar.title}
                    </CardTitle>
                    <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                      {pillar.subtitle}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="pt-2">
                    <Separator className="mb-2.5" />
                    <ul className="space-y-1 text-[11px] font-medium text-foreground/85">
                      {pillar.capabilities.map((cap) => (
                        <li key={cap} className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. PILAR 02: INTELIJEN PASAR, VALUTA ASING & INSTRUMEN LOGAM MULIA
      ===================================================================== */}
      <section id="market-intelligence" className="scroll-mt-28 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-slate-300 dark:border-slate-800 pb-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-[#0B1120] text-white dark:bg-blue-600 font-mono text-xs font-bold px-2.5 py-0.5 rounded-md">
                PILAR 02
              </Badge>
              <Badge variant="outline" className="font-mono text-[11px] border-slate-400">
                Intelijen Pasar &amp; Logam Mulia • Subsistem Otomatis 03
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Pemantauan Nilai Tukar, Pemodelan Logam Mulia &amp; Registri Indikator Makro
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground bg-card border border-slate-300 dark:border-slate-700 px-3.5 py-2 rounded-xl self-start md:self-auto">
            <Clock className="w-3.5 h-3.5 text-primary" />
            <span>
              Pembaruan Terakhir:{" "}
              {usdIdr.fetchedAtFormattedWib || `${lastUpdateDate} WIB`}
            </span>
          </div>
        </div>

        {/* ROW 2A: ASYMMETRIC BULLION CURVE TERMINAL (8 COLS) + FX & CONVERTER DESK (4 COLS) */}
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          <div id="tracker" className="lg:col-span-8">
            <GoldChart
              data={chartDataIdr}
              currentPrice={currentAntamPrice}
              isRupiah={true}
            />
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            {/* Verified USD/IDR Primary Indicator Card */}
            <Card
              data-indicator-code="USD_IDR"
              className="border border-slate-300 dark:border-slate-700 border-l-4 border-l-emerald-600 bg-card shadow-sm"
            >
              <CardHeader className="pb-2 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${usdStatus.classes}`}
                  >
                    {usdStatus.label}
                  </span>
                  <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <CardTitle className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  Kurs Referensi USD/IDR (ECB)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {usdIdr.trimmedDecimalValue !== null && formattedUsdIdr ? (
                  <>
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold font-mono text-foreground">
                        {formattedUsdIdr}
                      </div>
                      <p className="text-xs font-mono text-muted-foreground">
                        {usdIdr.trimmedDecimalValue} IDR per 1 USD • Tanggal Observasi{" "}
                        {usdIdr.sourceDate}
                      </p>
                    </div>
                    {usdIdr.isStale && (
                      <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2 text-[11px] text-amber-900 dark:text-amber-300 flex items-start gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          Observasi melewati jendela SLA harian; menampilkan nilai terverifikasi terakhir tanpa angka estimasi sintetis.
                        </span>
                      </div>
                    )}
                    <div className="pt-2 border-t border-border text-[11px] text-muted-foreground space-y-0.5">
                      <p>
                        <strong className="text-foreground">Otoritas:</strong>{" "}
                        {usdIdr.sourceName}
                      </p>
                      <p>{usdIdr.classificationLabel}</p>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    {usdIdr.unavailableExplanation}
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Quick Bullion Allocation Converter */}
            <div id="converter">
              <QuickConverter currentAntamPrice={currentAntamPrice} />
            </div>
          </div>
        </div>

        {/* ROW 2B: DENOMINATION SCHEDULE TABLE (5 COLS) + HISTORICAL FX SERIES (7 COLS) */}
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          <div id="pricelist" className="lg:col-span-5">
            <Card className="h-full border border-slate-300 dark:border-slate-700 bg-card shadow-sm flex flex-col justify-between overflow-hidden">
              <CardHeader className="pb-3 border-b border-slate-200 dark:border-slate-800 bg-secondary/35">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base font-extrabold text-foreground">
                    Jadwal Referensi Denominasi Emas Fisik
                  </CardTitle>
                  <Badge variant="outline" className="font-mono text-[10px] font-bold">
                    +PPh 22 (0,25%)
                  </Badge>
                </div>
                <CardDescription className="text-xs">
                  Simulasi &amp; Estimasi Referensi Internal — Bukan Daftar Harga Resmi PT Antam Tbk.
                </CardDescription>
              </CardHeader>

              <CardContent className="p-0 flex-1">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/60">
                      <TableHead className="pl-4 text-xs font-bold">Denominasi</TableHead>
                      <TableHead className="text-right text-xs font-bold">Harga Dasar</TableHead>
                      <TableHead className="text-right pr-4 text-xs font-bold">
                        Nilai + PPh 22
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ANTAM_SUMMARY_TIERS.map((tier, i) => {
                      const { basePrice, taxPrice } = calculateAntamTierPricing(
                        currentAntamPrice,
                        tier.weight,
                        tier.multiplier
                      );
                      return (
                        <TableRow key={i} className="text-xs font-mono">
                          <TableCell className="pl-4 py-2.5 font-sans font-bold text-foreground">
                            {tier.label}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground py-2.5">
                            {formatRupiah(basePrice).replace("Rp", "").trim()}
                          </TableCell>
                          <TableCell className="text-right pr-4 font-extrabold text-foreground py-2.5">
                            {formatRupiah(taxPrice).replace("Rp", "").trim()}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>

              <CardFooter className="py-3 border-t border-border bg-secondary/25">
                <Link
                  href="/calculator?tab=gold"
                  className="inline-flex items-center justify-between w-full text-xs font-bold text-primary hover:underline"
                >
                  <span>Buka Jadwal Lengkap 12 Denominasi (0,5g – 1000g)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </CardFooter>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <UsdIdrHistoryChart history={marketOverview.usdIdrHistory} />
          </div>
        </div>

        {/* ROW 2C: RESTORED MACROECONOMIC INDICATOR REGISTRY & COMPLIANCE GOVERNANCE MATRIX */}
        <Card className="border border-slate-300 dark:border-slate-700 bg-card shadow-sm overflow-hidden">
          <CardHeader className="pb-3 bg-[#0B1120] text-white border-b border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-0.5">
                <CardTitle className="text-base font-extrabold text-white">
                  Matriks Registri Indikator Makroekonomi &amp; Tata Kelola Lisensi Sumber Data
                </CardTitle>
                <CardDescription className="text-xs text-slate-300">
                  Transparansi status observasi basis data tanpa penggunaan kuotasi tidak berlisensi atau angka sintetis.
                </CardDescription>
              </div>
              <Badge className="bg-white/10 text-slate-200 border border-white/20 font-mono text-[10px] self-start sm:self-auto">
                Kebijakan Zero-Fabrication
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/60">
                  <TableHead className="pl-4 text-xs font-bold">Indikator Acuan</TableHead>
                  <TableHead className="text-xs font-bold">Otoritas / Sumber Resmi</TableHead>
                  <TableHead className="text-xs font-bold">Nilai / Status Basis Data</TableHead>
                  <TableHead className="pr-4 text-xs font-bold">Keterangan Tata Kelola</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="text-xs">
                <TableRow data-indicator-code="IHSG">
                  <TableCell className="pl-4 py-3 font-bold text-foreground">
                    Indeks Harga Saham Gabungan (IHSG)
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {ihsg.sourceName}
                  </TableCell>
                  <TableCell className="font-mono font-semibold text-foreground">
                    {ihsg.numericValue !== null
                      ? ihsg.numericValue.toLocaleString("id-ID", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })
                      : "Menunggu Lisensi Distribusi BEI"}
                  </TableCell>
                  <TableCell className="pr-4 text-muted-foreground max-w-sm whitespace-normal">
                    {ihsg.unavailableExplanation}
                  </TableCell>
                </TableRow>

                <TableRow data-indicator-code="BI_RATE_SBN_10Y">
                  <TableCell className="pl-4 py-3 font-bold text-foreground">
                    BI-Rate &amp; Yield SBN 10 Tahun
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    Bank Indonesia &amp; PHEI / IBPA
                  </TableCell>
                  <TableCell className="font-mono font-semibold text-foreground">
                    {biRate.trimmedDecimalValue !== null ||
                    sbn10y.trimmedDecimalValue !== null
                      ? `${biRate.trimmedDecimalValue ?? "—"}% / ${
                          sbn10y.trimmedDecimalValue ?? "—"
                        }%`
                      : "Verifikasi Editorial (RDG BI)"}
                  </TableCell>
                  <TableCell className="pr-4 text-muted-foreground max-w-sm whitespace-normal">
                    Diperbarui melalui protokol verifikasi editor manusia (30% Human Oversight) mengacu pada rilis resmi RDG BI dan PHEI.
                  </TableCell>
                </TableRow>

                <TableRow data-indicator-code="XAU_USD">
                  <TableCell className="pl-4 py-3 font-bold text-foreground">
                    Spot Emas Internasional (XAU/USD)
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {xauUsd.sourceName}
                  </TableCell>
                  <TableCell className="font-mono font-semibold text-foreground">
                    {xauUsd.numericValue !== null
                      ? `$${xauUsd.numericValue.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}`
                      : "Integrasi Eksternal Dinonaktifkan"}
                  </TableCell>
                  <TableCell className="pr-4 text-muted-foreground max-w-sm whitespace-normal">
                    {xauUsd.unavailableExplanation}
                  </TableCell>
                </TableRow>

                <TableRow data-indicator-code="FED_FUNDS">
                  <TableCell className="pl-4 py-3 font-bold text-foreground">
                    Effective Federal Funds Rate (DFF)
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    Federal Reserve Board (H.15)
                  </TableCell>
                  <TableCell className="font-mono font-semibold text-foreground">
                    {formattedFedFunds || "Tinjauan Kepatuhan Sumber Primer"}
                  </TableCell>
                  <TableCell className="pr-4 text-muted-foreground max-w-sm whitespace-normal">
                    Frekuensi rilis {fedFunds.nativeFrequencyLabel}; mengacu pada evaluasi kebijakan sumber primer Federal Reserve H.15.
                  </TableCell>
                </TableRow>

                <TableRow data-indicator-code="US_10Y">
                  <TableCell className="pl-4 py-3 font-bold text-foreground">
                    10-Year US Treasury Constant Maturity (DGS10)
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    Federal Reserve Board (H.15)
                  </TableCell>
                  <TableCell className="font-mono font-semibold text-foreground">
                    {formattedUs10y || "Tinjauan Kepatuhan Sumber Primer"}
                  </TableCell>
                  <TableCell className="pr-4 text-muted-foreground max-w-sm whitespace-normal">
                    Frekuensi rilis {us10y.nativeFrequencyLabel}; mengacu pada evaluasi kebijakan sumber primer Federal Reserve H.15.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>

          <CardFooter
            id="fred-legal-attribution"
            className="py-3.5 px-4 border-t border-border bg-secondary/35 flex flex-col md:flex-row md:items-center justify-between gap-3 text-[11px] text-muted-foreground"
          >
            <p className="leading-relaxed max-w-4xl">
              <strong className="text-foreground">Pemberitahuan Kepatuhan Sumber Data AS:</strong>{" "}
              Sesuai ketentuan penggunaan <em>FRED® Services &amp; API Terms of Use</em> terkait pembatasan penyimpanan basis data permanen pada sistem terotomasi, pengambilan otomatis seri FRED dinonaktifkan dan tidak disimpan pada basis data selama proses transisi ke publikasi primer Federal Reserve H.15.
            </p>
            <div className="flex items-center gap-3 shrink-0 font-mono font-semibold">
              <a
                href={FRED_TERMS_OF_USE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                FRED® API Terms
              </a>
              <a
                href={FRED_LEGAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                St. Louis Fed Legal
              </a>
            </div>
          </CardFooter>
        </Card>
      </section>

      {/* =====================================================================
          3. PILAR 01 (EKUITAS), PILAR 03 (MAKRO) & PILAR 05 (METODOLOGI)
      ===================================================================== */}
      <CrossPillarExplorer />

      {/* =====================================================================
          4. PILAR 04: INSTRUMEN KALKULASI & PEMODELAN KUANTITATIF
      ===================================================================== */}
      <section id="financial-tools" className="scroll-mt-28 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-slate-300 dark:border-slate-800 pb-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-[#0B1120] text-white dark:bg-blue-600 font-mono text-xs font-bold px-2.5 py-0.5 rounded-md">
                PILAR 04
              </Badge>
              <Badge variant="outline" className="font-mono text-[11px] border-slate-400">
                Instrumen Kalkulasi Kuantitatif • Mesin Kode Deterministik
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              5 Instrumen Pemodelan Valuasi, Rasio Keuangan &amp; Proyeksi Modal
            </h2>
          </div>
          <Link
            href="/calculator"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            <span>Buka Terminal Kalkulator Penuh</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              tab: "valuation",
              title: "Valuasi Nilai Intrinsik",
              desc: "Pemodelan nilai wajar saham berbasis EPS, proyeksi pertumbuhan, imbal hasil SBN 10Y, dan Margin of Safety.",
              icon: Scale,
            },
            {
              tab: "ratios",
              title: "Evaluator Rasio Keuangan",
              desc: "Perhitungan presisi rasio P/E (PER), P/BV (PBV), Return on Equity (ROE), Dividend Yield, dan Earnings Yield.",
              icon: Calculator,
            },
            {
              tab: "compound",
              title: "Proyeksi Bunga Majemuk",
              desc: "Simulasi akumulasi portofolio jangka panjang berdasarkan modal awal, kontribusi berkala, dan tingkat imbal hasil.",
              icon: TrendingUp,
            },
            {
              tab: "gold",
              title: "Matriks Emas 0,5g–1000g",
              desc: "Tabel perhitungan lengkap 12 denominasi emas fisik beserta beban PPh Pasal 22 dan estimasi nilai buyback.",
              icon: Coins,
            },
            {
              tab: "comparison",
              title: "Komparasi Dua Emiten",
              desc: "Evaluasi berdampingan atas metrik valuasi, profitabilitas, struktur utang, dan imbal hasil dividen dua emiten.",
              icon: Layers,
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.tab}
                href={`/calculator?tab=${tool.tab}`}
                className="group block h-full"
              >
                <Card className="h-full border border-slate-300 dark:border-slate-700 bg-card hover:border-blue-600 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
                  <CardHeader className="space-y-2.5 pb-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-xl bg-[#0B1120] text-white dark:bg-blue-600">
                        <Icon className="w-4 h-4" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                    </div>
                    <CardTitle className="text-sm font-extrabold text-foreground group-hover:text-primary transition-colors">
                      {tool.title}
                    </CardTitle>
                    <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                      {tool.desc}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="py-2.5 border-t border-border bg-secondary/25">
                    <span className="text-[11px] font-mono font-bold text-foreground group-hover:text-primary">
                      Buka Instrumen →
                    </span>
                  </CardFooter>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          5. PUBLIKASI RISET EDITORIAL & ARSITEKTUR 5 SUBSISTEM OTOMATIS (70/30)
      ===================================================================== */}
      <section id="published-research" className="scroll-mt-28 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-slate-300 dark:border-slate-800 pb-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-[#0B1120] text-white dark:bg-blue-600 font-mono text-xs font-bold px-2.5 py-0.5 rounded-md">
                PUBLIKASI EDITORIAL
              </Badge>
              <Badge variant="outline" className="font-mono text-[11px] border-slate-400">
                CMS Riset Berbasis Basis Data • Verifikasi Editor 30%
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Laporan Riset &amp; Tinjauan Analitis Terverifikasi
            </h2>
          </div>
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            <span>Lihat Direktori Publikasi Lengkap</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {latestResearch.length === 0 ? (
          <Card className="border border-slate-300 dark:border-slate-700 bg-card shadow-sm">
            <CardContent className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary font-bold">
                  <BookOpen className="w-4 h-4" />
                  <span>Protokol Kendali Mutu Publikasi</span>
                </div>
                <h3 className="text-lg font-extrabold text-foreground">
                  Belum Terdapat Laporan Riset Publik Baru pada Periode Ini
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Sesuai protokol kredibilitas Fernando Capital (30% Supervisi Editor), naskah riset hanya ditayangkan kepada publik setelah seluruh sumber primer, perhitungan rasio, dan kesimpulan analitis disetujui melalui AI Research Studio.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  href="/research"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-background hover:bg-secondary px-4 py-2.5 text-xs font-bold text-foreground transition-colors"
                >
                  <span>Arsip Publikasi</span>
                </Link>
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1120] hover:bg-slate-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2.5 text-xs font-bold transition-colors"
                >
                  <span>Buka Research Studio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {latestResearch.map((art) => (
              <Link
                key={art.id}
                href={`/research/${art.slug}`}
                className="group block h-full"
              >
                <Card className="h-full border border-slate-300 dark:border-slate-700 bg-card hover:border-blue-600 hover:shadow-md transition-all flex flex-col justify-between">
                  <CardHeader className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge className="bg-[#0B1120] text-white dark:bg-blue-600 font-mono text-[11px]">
                        {art.category}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="font-mono text-[10px] border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      >
                        Terverifikasi
                      </Badge>
                    </div>
                    <CardTitle className="text-base sm:text-lg font-extrabold text-foreground group-hover:text-primary transition-colors leading-snug">
                      {art.title}
                    </CardTitle>
                    <CardDescription className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {art.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="py-3 border-t border-border flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <span>{formatWibDateTime(art.publishedAt || art.updatedAt)}</span>
                    <span className="font-bold text-primary">Baca Laporan →</span>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {/* Restored 70/30 Operating Model & 5 Automated Subsystems Matrix */}
        <div className="rounded-2xl bg-[#0B1120] text-white p-6 sm:p-8 border border-slate-800 shadow-lg space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="space-y-1.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Arsitektur Tata Kelola Riset &amp; Otomasi Sistem</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                Model Operasional 70% Otomasi AI • 30% Supervisi Editor Manusia
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Memisahkan pemrosesan data terotomasi dari pengambilan kesimpulan analitis. Seluruh perhitungan finansial dijalankan melalui mesin kode deterministik dan diawasi sebelum publikasi.
              </p>
            </div>
            <Link
              href="/studio"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 text-xs font-bold uppercase tracking-wider shrink-0 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Kelola 5 Sistem di AI Studio</span>
            </Link>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_AUTOMATED_SYSTEMS.map((sys) => (
              <div
                key={sys.id}
                className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[11px] font-bold text-amber-400">
                      SISTEM {sys.id}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                    {sys.name}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-3">
                    {sys.description}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] font-mono text-emerald-400 truncate">
                  {sys.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
