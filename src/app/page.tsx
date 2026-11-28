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
import {
  ArrowDown,
  ArrowUpRight,
  Calculator,
  BookOpen,
  Scale,
  TrendingUp,
  Coins,
  Layers,
  Globe,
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

export default async function Dashboard() {
  const [latestResearch, marketOverview] = await Promise.all([
    getPublishedArticles(3),
    getDashboardMarketOverview(),
  ]);

  const versionInfo = getVersionInfo(false);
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

  return (
    <div className="space-y-14 pb-12">
      {/* =====================================================================
          HERO COMMAND BLOCK: HIGH-CONTRAST DARK PANEL + 3 CLEAR MENU CARDS
      ===================================================================== */}
      <section className="rounded-3xl bg-[#0B1120] text-white p-6 sm:p-9 border-2 border-slate-800 shadow-xl space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3.5 py-1 text-xs font-bold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Web Platform Active • v{versionInfo.version}</span>
          </div>

          {formattedUsdIdr && (
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-xs font-semibold text-slate-200">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>Kurs Acuan ECB:</span>
              <strong className="font-mono font-extrabold text-white">
                1 USD = {formattedUsdIdr}
              </strong>
            </div>
          )}
        </div>

        <div className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
            Cek Nilai Wajar Saham &amp;{" "}
            <span className="text-amber-400">Hitung Emas Fisik</span> Tanpa Bingung.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Semua alat hitung langsung siap dipakai. Pilih salah satu dari{" "}
            <strong className="text-white">3 menu utama</strong> di bawah ini sesuai yang ingin Anda hitung sekarang:
          </p>
        </div>

        {/* 3 Unmistakable High-Contrast Step Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <a
            href="#equity-research"
            className="group rounded-2xl bg-slate-900 hover:bg-slate-800 border-2 border-blue-500 p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 shadow-md"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-blue-600 text-white px-2.5 py-0.5 text-xs font-extrabold">
                  MENU 01
                </span>
                <Scale className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-lg font-extrabold text-white">
                Cek Valuasi 5 Saham
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Bandingkan harga studi kasus BBCA, ANTM, BMRI, TLKM &amp; ASII dengan estimasi nilai wajarnya.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-400 group-hover:text-blue-300">
              <span>Lihat Bagian 01</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </div>
          </a>

          <a
            href="#emas-dan-kurs"
            className="group rounded-2xl bg-slate-900 hover:bg-slate-800 border-2 border-amber-500 p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 shadow-md"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-amber-500 text-slate-950 px-2.5 py-0.5 text-xs font-extrabold">
                  MENU 02
                </span>
                <Coins className="w-5 h-5 text-amber-400" />
              </div>
              <div className="text-lg font-extrabold text-white">
                Konversi Rupiah &amp; Emas
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Hitung berapa gram emas dari uang Rupiah Anda + lihat tabel harga pecahan 0.5g–100g.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-400 group-hover:text-amber-300">
              <span>Lihat Bagian 02</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </div>
          </a>

          <Link
            href="/calculator"
            className="group rounded-2xl bg-slate-900 hover:bg-slate-800 border-2 border-emerald-500 p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 shadow-md"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-emerald-500 text-slate-950 px-2.5 py-0.5 text-xs font-extrabold">
                  MENU 03
                </span>
                <Calculator className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="text-lg font-extrabold text-white">
                5 Kalkulator Lengkap
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Masukkan angka Anda sendiri untuk menghitung PER/PBV/ROE, Bunga Majemuk, dan Bandingkan 2 Saham.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-400 group-hover:text-emerald-300">
              <span>Buka Halaman Kalkulator</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>
      </section>

      {/* =====================================================================
          BAGIAN 01: CEK NILAI WAJAR 5 SAHAM, DAMPAK EKONOMI & PANDUAN
      ===================================================================== */}
      <CrossPillarExplorer />

      {/* =====================================================================
          BAGIAN 02: KONVERSI EMAS FISIK & KURS USD/IDR
      ===================================================================== */}
      <section id="emas-dan-kurs" className="scroll-mt-24 space-y-6">
        {/* High-Contrast Numbered Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-300 dark:border-slate-800 pb-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2">
              <span className="rounded-md bg-amber-500 text-slate-950 px-2.5 py-1 text-xs font-extrabold tracking-wide uppercase">
                BAGIAN 02
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Simulasi Emas &amp; Nilai Tukar
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Hitung Emas Fisik &amp; Pantau Kurs USD/IDR
            </h2>
            <p className="text-sm font-medium text-muted-foreground">
              Masukkan jumlah dana Rupiah Anda di sebelah kiri atau uji harga pecahan emas di sebelah kanan.
            </p>
          </div>
        </div>

        {/* 2 Crisp Real-Value Reference Cards (Zero Empty/Unpopulated Noise) */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Card
            data-indicator-code="USD_IDR"
            className="border-2 border-emerald-600/60 bg-card shadow-xs"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  Kurs Referensi Harian (ECB / Frankfurter)
                </span>
                <Badge className="bg-emerald-600 text-white text-[11px] font-bold">
                  Data Aktif
                </Badge>
              </div>
              <CardTitle className="text-2xl sm:text-3xl font-extrabold font-mono text-foreground pt-1">
                {formattedUsdIdr
                  ? `1 USD = ${formattedUsdIdr}`
                  : usdIdr.unavailableTitle || "Belum Tersedia"}
              </CardTitle>
              <CardDescription className="text-xs font-medium text-muted-foreground">
                {usdIdr.trimmedDecimalValue !== null
                  ? `Tanggal sumber resmi ECB: ${usdIdr.sourceDate} (${usdIdr.trimmedDecimalValue} IDR per USD)`
                  : usdIdr.unavailableExplanation}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 border-amber-500/70 bg-card shadow-xs">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                  Acuan Awal Simulasi Emas 1 Gram
                </span>
                <Badge className="bg-amber-500 text-slate-950 text-[11px] font-bold">
                  Bisa Diubah Bebas
                </Badge>
              </div>
              <CardTitle className="text-2xl sm:text-3xl font-extrabold font-mono text-foreground pt-1">
                {formatRupiah(currentAntamPrice)}
              </CardTitle>
              <CardDescription className="text-xs font-medium text-muted-foreground">
                Ganti angka ini pada kolom input di bawah sesuai harga toko/butik emas pilihan Anda.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* 2-Column Interactive Gold Workspace */}
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Left 5 Cols: Quick Converter + Clean Striped Antam Table */}
          <div className="lg:col-span-5 space-y-6">
            <div id="converter">
              <QuickConverter currentAntamPrice={currentAntamPrice} />
            </div>

            <div id="pricelist">
              <Card className="border-2 border-slate-300 dark:border-slate-700 bg-card shadow-sm overflow-hidden">
                <CardHeader className="pb-3 border-b-2 border-slate-200 dark:border-slate-800 bg-secondary/40">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base font-extrabold text-foreground">
                      Tabel Ringkas Harga Pecahan
                    </CardTitle>
                    <Badge variant="outline" className="text-[11px] font-bold border-slate-400">
                      +PPh 0.25%
                    </Badge>
                  </div>
                  <CardDescription className="text-xs font-medium">
                    Simulasi &amp; Estimasi Referensi Internal — Bukan Daftar Harga Resmi PT Antam Tbk.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-secondary/60">
                        <TableHead className="text-xs font-extrabold text-foreground pl-4">
                          Berat
                        </TableHead>
                        <TableHead className="text-right text-xs font-extrabold text-foreground">
                          Harga Dasar
                        </TableHead>
                        <TableHead className="text-right text-xs font-extrabold text-foreground pr-4">
                          Total + Pajak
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
                            <TableCell className="font-sans font-extrabold py-2.5 pl-4 text-foreground">
                              {tier.label}
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground py-2.5">
                              {formatRupiah(basePrice).replace("Rp", "").trim()}
                            </TableCell>
                            <TableCell className="text-right font-extrabold py-2.5 pr-4 text-foreground">
                              {formatRupiah(taxPrice).replace("Rp", "").trim()}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right 7 Cols: Gold Simulator with Live Recharts Curve */}
          <div id="tracker" className="lg:col-span-7">
            <GoldChart
              data={chartDataIdr}
              currentPrice={currentAntamPrice}
              isRupiah={true}
            />
          </div>
        </div>

        {/* Quiet Single Collapsible Technical & Governance Drawer (Hides Empty Provider Noise) */}
        <details
          id="market-intelligence"
          className="rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-card px-5 py-4 text-xs text-muted-foreground shadow-2xs"
        >
          <summary className="cursor-pointer font-bold text-sm text-foreground select-none">
            Rincian Teknis Sumber Data, Riwayat Kurs &amp; Status Lisensi Indikator Lainnya
          </summary>
          <div className="pt-4 mt-4 border-t border-border space-y-5">
            <UsdIdrHistoryChart history={marketOverview.usdIdrHistory} />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div
                data-indicator-code="IHSG"
                className="rounded-lg border border-border p-3 space-y-1"
              >
                <span className="font-bold text-foreground block">
                  Indeks IHSG ({ihsg.freshnessLabel})
                </span>
                <span className="block">
                  {ihsg.numericValue !== null
                    ? ihsg.numericValue.toLocaleString("id-ID")
                    : ihsg.unavailableTitle}
                </span>
                <p className="text-[11px]">{ihsg.unavailableExplanation}</p>
              </div>

              <div
                data-indicator-code="BI_RATE_SBN_10Y"
                className="rounded-lg border border-border p-3 space-y-1"
              >
                <span className="font-bold text-foreground block">
                  BI-Rate &amp; SBN 10Y ({biRate.freshnessLabel})
                </span>
                <span className="block">
                  {biRate.trimmedDecimalValue !== null ||
                  sbn10y.trimmedDecimalValue !== null
                    ? `${biRate.trimmedDecimalValue ?? "—"}% / ${
                        sbn10y.trimmedDecimalValue ?? "—"
                      }%`
                    : biRate.unavailableTitle}
                </span>
                <p className="text-[11px]">
                  Dikelola melalui verifikasi editor dari rilis resmi BI &amp; PHEI.
                </p>
              </div>

              <div
                data-indicator-code="XAU_USD"
                className="rounded-lg border border-border p-3 space-y-1"
              >
                <span className="font-bold text-foreground block">
                  Spot Emas XAU/USD ({xauUsd.freshnessLabel})
                </span>
                <span className="block">
                  {xauUsd.numericValue !== null
                    ? `$${xauUsd.numericValue.toLocaleString("en-US")}`
                    : xauUsd.unavailableTitle}
                </span>
                <p className="text-[11px]">{xauUsd.unavailableExplanation}</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3 pt-2 border-t border-border">
              <div data-indicator-code="FED_FUNDS" className="space-y-1">
                <span className="font-bold text-foreground block">
                  {fedFunds.officialSeriesName || fedFunds.name} (FED_FUNDS)
                </span>
                <span className="block">
                  {formattedFedFunds || fedFunds.unavailableTitle}
                </span>
                <span className="text-[11px] block">{fedFunds.attributionText}</span>
              </div>
              <div data-indicator-code="US_10Y" className="space-y-1">
                <span className="font-bold text-foreground block">
                  {us10y.officialSeriesName || us10y.name} (US_10Y)
                </span>
                <span className="block">
                  {formattedUs10y || us10y.unavailableTitle}
                </span>
                <span className="text-[11px] block">{us10y.attributionText}</span>
              </div>
              <div id="fred-legal-attribution" className="space-y-1.5">
                <p className="text-[11px] leading-relaxed">
                  Sesuai FRED® API Terms of Use, penyimpanan database untuk seri FRED dinonaktifkan selama evaluasi sumber primer Federal Reserve H.15.
                </p>
                <div className="flex gap-3 text-[11px] font-semibold">
                  <a
                    href={FRED_TERMS_OF_USE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    FRED® Terms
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
              </div>
            </div>
          </div>
        </details>
      </section>

      {/* =====================================================================
          BAGIAN 03: 5 KALKULATOR LENGKAP & PUBLIKASI RISET EDITORIAL
      ===================================================================== */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-300 dark:border-slate-800 pb-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2">
              <span className="rounded-md bg-emerald-600 text-white px-2.5 py-1 text-xs font-extrabold tracking-wide uppercase">
                BAGIAN 03
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Kalkulator Mandiri &amp; Artikel Riset
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              5 Kalkulator Finansial &amp; Riset Terpublikasi
            </h2>
            <p className="text-sm font-medium text-muted-foreground">
              Pilih kalkulator sesuai rumus yang ingin Anda hitung, atau baca artikel analisis yang telah diverifikasi editor.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
            {[
              {
                num: "01",
                tab: "valuation",
                title: "Valuasi Harga Wajar Saham",
                desc: "Hitung nilai intrinsik & diskon Margin of Safety saham.",
                icon: Scale,
                accent: "border-l-4 border-l-blue-600",
              },
              {
                num: "02",
                tab: "ratios",
                title: "Kalkulator Rasio (PER, PBV, ROE)",
                desc: "Cek mahal/murahnya saham dari laba & modal buku.",
                icon: Calculator,
                accent: "border-l-4 border-l-indigo-600",
              },
              {
                num: "03",
                tab: "compound",
                title: "Simulasi Bunga Majemuk",
                desc: "Proyeksi hasil tabungan & investasi rutin bulanan.",
                icon: TrendingUp,
                accent: "border-l-4 border-l-emerald-600",
              },
              {
                num: "04",
                tab: "gold",
                title: "Tabel Emas 0.5g – 1000g",
                desc: "Daftar lengkap simulasi 12 pecahan emas + buyback.",
                icon: Coins,
                accent: "border-l-4 border-l-amber-500",
              },
              {
                num: "05",
                tab: "comparison",
                title: "Bandingkan 2 Saham Sekaligus",
                desc: "Adu rasio fundamental dua emiten secara berdampingan.",
                icon: Layers,
                accent: "border-l-4 border-l-violet-600 sm:col-span-2",
              },
            ].map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.tab}
                  href={`/calculator?tab=${tool.tab}`}
                  className={`group flex items-start justify-between gap-3 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-card p-4 hover:border-blue-600 hover:-translate-y-0.5 shadow-2xs hover:shadow-md transition-all ${tool.accent}`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-primary">
                        #{tool.num}
                      </span>
                      <span className="text-sm font-extrabold text-foreground group-hover:text-primary transition-colors">
                        {tool.title}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {tool.desc}
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-secondary text-foreground group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>

          <div
            id="published-research"
            className="lg:col-span-5 scroll-mt-24 space-y-3"
          >
            {latestResearch.length === 0 ? (
              <Card className="border-2 border-slate-300 dark:border-slate-700 bg-card shadow-sm">
                <CardHeader className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-[#0B1120] text-white dark:bg-blue-600 font-bold">
                      Direktori Riset
                    </Badge>
                    <BookOpen className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg font-extrabold text-foreground pt-1">
                    Artikel Riset Terverifikasi Editor
                  </CardTitle>
                  <CardDescription className="text-xs text-foreground/80 leading-relaxed">
                    Setiap artikel analisis dipublikasikan hanya setelah melewati peninjauan manusia (30% Human Oversight) di Research Studio.
                  </CardDescription>
                </CardHeader>
                <CardFooter className="pt-2 flex flex-wrap gap-2.5">
                  <Link
                    href="/research"
                    className="inline-flex items-center gap-1.5 rounded-lg border-2 border-slate-300 dark:border-slate-600 bg-background hover:bg-secondary px-4 py-2.5 text-xs font-extrabold text-foreground transition-colors"
                  >
                    <span>Lihat Halaman Riset</span>
                  </Link>
                  <Link
                    href="/studio"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1120] hover:bg-slate-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2.5 text-xs font-extrabold transition-colors"
                  >
                    <span>Editor Studio</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </CardFooter>
              </Card>
            ) : (
              <div className="space-y-3">
                {latestResearch.map((art) => (
                  <Link
                    key={art.id}
                    href={`/research/${art.slug}`}
                    className="block group"
                  >
                    <Card className="border-2 border-slate-300 dark:border-slate-700 bg-card hover:border-blue-600 transition-colors">
                      <CardHeader className="py-4 space-y-1">
                        <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
                          <span className="text-primary">{art.category}</span>
                          <span>
                            {formatWibDateTime(art.publishedAt || art.updatedAt)}
                          </span>
                        </div>
                        <CardTitle className="text-sm font-extrabold group-hover:text-primary">
                          {art.title}
                        </CardTitle>
                      </CardHeader>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
