import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticles } from "@/lib/research-cms";
import { formatWibDateTime } from "@/lib/gold-pricing";
import { Badge } from "@/components/ui/badge";
import {
  ArrowUpRight,
  BookOpen,
  ShieldCheck,
  Clock,
  User,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Direktori Publikasi & Riset Finansial | Fernando Capital",
  description:
    "Kumpulan analisis perusahaan, riset makroekonomi, intelijen pasar, dan edukasi finansial yang telah diverifikasi oleh Editor Fernando Capital.",
  alternates: {
    canonical: "https://fernandocapital.web.id/research",
  },
  openGraph: {
    title: "Direktori Publikasi & Riset Finansial | Fernando Capital",
    description:
      "Analisis fundamental saham, makroekonomi, dan komoditas emas dengan standar Human-Supervised Financial Intelligence.",
    url: "https://fernandocapital.web.id/research",
    siteName: "Fernando Capital",
    type: "website",
  },
};

export default async function ResearchDirectoryPage() {
  const articles = await getPublishedArticles(50);

  return (
    <div className="w-full pb-12 space-y-8">
      <div className="rounded-2xl bg-[#0B1120] text-white p-6 sm:p-8 border border-slate-800 shadow-lg flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-blue-600 text-white font-mono text-[11px] font-bold">
              ARSIP PUBLIKASI RISET
            </Badge>
            <span className="text-xs font-mono text-slate-400">
              70% Otomasi AI • 30% Supervisi Editor
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Direktori Riset &amp; Publikasi Analitis Fernando Capital
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed">
            Seluruh laporan riset pada direktori ini telah melewati proses verifikasi sumber primer, audit perhitungan kuantitatif, serta persetujuan akhir dewan editor sebelum diterbitkan.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-mono px-3.5 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 self-start md:self-auto shrink-0">
          <ShieldCheck className="w-4 h-4" />
          <span>{articles.length} Laporan Terverifikasi</span>
        </div>
      </div>

      {articles.length === 0 ? (
        <div className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-card p-8 md:p-12 text-center max-w-2xl mx-auto space-y-4 shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1120] text-amber-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-extrabold text-foreground">
            Belum Terdapat Laporan Riset Publik yang Diterbitkan
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Sesuai standar tata kelola editorial Fernando Capital (30% Supervisi Editor), naskah analisis hanya ditayangkan pada direktori publik setelah memperoleh otorisasi penerbitan di{" "}
            <strong className="text-foreground">AI Research &amp; Editorial Studio</strong>.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1120] hover:bg-slate-800 text-white dark:bg-blue-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Tinjau 5 Pilar Riset di Beranda</span>
            </Link>
            <Link
              href="/calculator"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-background hover:bg-secondary px-4 py-2.5 text-xs font-bold text-foreground transition-colors"
            >
              <span>Terminal Kalkulator Kuantitatif</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((art) => (
            <Link
              key={art.id}
              href={`/research/${art.slug}`}
              className="group rounded-2xl border border-slate-300 dark:border-slate-700 bg-card p-6 flex flex-col justify-between space-y-5 hover:border-blue-600 hover:shadow-md transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge className="bg-[#0B1120] text-white dark:bg-blue-600 font-mono text-[11px] truncate">
                    {art.category}
                  </Badge>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
                </div>

                <h2 className="text-lg font-extrabold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {art.title}
                </h2>

                <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span className="inline-flex items-center gap-1 truncate">
                  <User className="w-3 h-3 text-primary" />
                  {art.author}
                </span>
                <span className="inline-flex items-center gap-1 shrink-0">
                  <Clock className="w-3 h-3 text-primary" />
                  {formatWibDateTime(art.publishedAt || art.createdAt)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
