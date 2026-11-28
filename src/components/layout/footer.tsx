import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";

export function Footer({ appVersion = "2.2.0" }: { appVersion?: string }) {
  return (
    <footer className="mt-12 border-t-2 border-slate-800 bg-[#0B1120] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand & Institutional Mandate */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="px-2.5 py-1.5 bg-white/10 border border-white/15 rounded-lg flex items-center justify-center">
                <Image
                  src="/logo-gold.png"
                  alt="Fernando Capital Logo"
                  width={110}
                  height={38}
                  className="h-4 w-auto object-contain"
                />
              </div>
              <span className="text-base font-extrabold tracking-tight text-white">
                FERNANDO CAPITAL
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Platform intelijen finansial independen yang mengintegrasikan riset ekuitas, pemantauan indikator makroekonomi, referensi logam mulia fisik, serta pemodelan valuasi kuantitatif deterministik.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-white/5 border border-white/10 px-2.5 py-1 text-[11px] font-mono text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Tata Kelola: 70% Otomasi AI • 30% Supervisi Editor</span>
            </div>
          </div>

          {/* 5 Pillars Links */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Arsitektur 5 Pilar Riset
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <Link href="/#equity-research" className="hover:text-white transition-colors">
                  01 • Riset Ekuitas &amp; Valuasi Emiten
                </Link>
              </li>
              <li>
                <Link href="/#market-intelligence" className="hover:text-white transition-colors">
                  02 • Intelijen Pasar &amp; Logam Mulia
                </Link>
              </li>
              <li>
                <Link href="/#economic-insights" className="hover:text-white transition-colors">
                  03 • Analisis Makro &amp; Transmisi Lintas Aset
                </Link>
              </li>
              <li>
                <Link href="/#financial-tools" className="hover:text-white transition-colors">
                  04 • Instrumen Kalkulasi Kuantitatif
                </Link>
              </li>
              <li>
                <Link href="/#knowledge" className="hover:text-white transition-colors">
                  05 • Metodologi &amp; Literatur Finansial
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Modules */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Modul &amp; Tata Kelola
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <Link href="/calculator" className="hover:text-white transition-colors">
                  Terminal 5 Kalkulator Kuantitatif
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-white transition-colors">
                  Direktori Publikasi Riset
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-white transition-colors">
                  AI Research &amp; Editorial Studio
                </Link>
              </li>
              <li>
                <Link href="/settings" className="hover:text-white transition-colors">
                  Pengaturan &amp; Riwayat Rilis (v{appVersion})
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Institutional Disclaimer */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-slate-400">
          <p className="max-w-4xl leading-relaxed">
            <strong className="text-slate-200">Pernyataan Penyangkalan (Disclaimer):</strong>{" "}
            Seluruh informasi, studi kasus fundamental, simulasi harga emas batangan, serta hasil perhitungan pada Fernando Capital disusun semata-mata untuk tujuan riset dan edukasi analitis, bukan merupakan penawaran, ajakan, atau rekomendasi transaksi efek maupun instrumen keuangan apa pun.
          </p>
          <span className="font-mono text-slate-400 shrink-0">
            © {new Date().getFullYear()} Fernando Capital • v{appVersion}
          </span>
        </div>
      </div>
    </footer>
  );
}
