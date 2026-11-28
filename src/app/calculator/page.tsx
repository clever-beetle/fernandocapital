import type { Metadata } from "next";
import { Suspense } from "react";
import { RatioCalculator } from "@/components/dashboard/ratio-calculator";
import { DEFAULT_ANTAM_1G_IDR } from "@/lib/gold-pricing";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Instrumen Kalkulasi & Valuasi Kuantitatif | Fernando Capital",
  description:
    "Interactive stock valuation calculator, financial ratio analyzer (PER, PBV, ROE), compound interest simulator, Antam physical gold reference, and company comparison tool.",
  alternates: {
    canonical: "https://fernandocapital.web.id/calculator",
  },
  openGraph: {
    title: "Instrumen Kalkulasi & Valuasi Kuantitatif | Fernando Capital",
    description:
      "Deterministic stock valuation, financial ratio, compound interest, and Antam physical gold calculators.",
    url: "https://fernandocapital.web.id/calculator",
    siteName: "Fernando Capital",
    type: "website",
  },
};

export default async function CalculatorPage() {
  const currentAntamPrice = DEFAULT_ANTAM_1G_IDR;

  return (
    <div className="flex flex-col gap-8 w-full pb-12">
      <div className="rounded-2xl bg-[#0B1120] text-white p-6 sm:p-8 border border-slate-800 shadow-lg space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-blue-600 text-white font-mono text-[11px] font-bold">
            PILAR 04 • MESIN KODE DETERMINISTIK
          </Badge>
          <span className="text-xs font-mono text-slate-400">
            Validasi Matematis Real-Time
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          Terminal Kalkulasi Valuasi, Rasio Keuangan &amp; Komoditas
        </h1>
        <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed">
          Evaluasi nilai intrinsik ekuitas, rasio profitabilitas dan solvabilitas korporasi, proyeksi akumulasi modal majemuk, serta jadwal denominasi emas fisik secara presisi.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-10 text-center text-muted-foreground">
            Memuat modul kalkulasi kuantitatif...
          </div>
        }
      >
        <RatioCalculator liveAntamPrice={currentAntamPrice} />
      </Suspense>
    </div>
  );
}
