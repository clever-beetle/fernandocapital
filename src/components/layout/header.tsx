import Link from "next/link";
import Image from "next/image";
import {
  Settings,
  Menu,
  ArrowUpRight,
  Calculator,
  Sparkles,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ModeToggle } from "@/components/mode-toggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  formatIdrPerUsdDisplay,
  getDashboardMarketOverview,
} from "@/lib/market-data/read";

const PRIMARY_ROUTES = [
  { label: "Ikhtisar Eksekutif", href: "/" },
  { label: "Kalkulator", href: "/calculator" },
  { label: "Publikasi Riset", href: "/research" },
];

const PILLAR_SUBNAV = [
  { num: "01", label: "Riset Ekuitas", href: "/#equity-research" },
  { num: "02", label: "Pasar & Komoditas", href: "/#market-intelligence" },
  { num: "03", label: "Transmisi Makro", href: "/#economic-insights" },
  { num: "04", label: "Instrumen Kalkulasi", href: "/#financial-tools" },
  { num: "05", label: "Metodologi Finansial", href: "/#knowledge" },
  { num: "CMS", label: "Arsip Riset", href: "/#published-research" },
];

export async function Header({ appVersion = "2.2.0" }: { appVersion?: string }) {
  const overview = await getDashboardMarketOverview();
  const usdIdr = overview.indicators.USD_IDR;
  const formattedUsdIdr = formatIdrPerUsdDisplay(usdIdr.trimmedDecimalValue);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B1120] text-white border-b border-slate-800 shadow-md">
      {/* TIER 1: EXECUTIVE TOP BAR */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        {/* Left: Mobile Drawer Trigger + Institutional Brand Identity */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden shrink-0 h-9 w-9 rounded-lg text-white border border-white/15 bg-white/5 hover:bg-white/15 hover:text-white"
                />
              }
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Buka Navigasi</span>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="data-[side=left]:w-[300px] max-w-[88vw] p-6 flex flex-col justify-between bg-[#0B1120] text-white border-slate-800 overflow-y-auto"
            >
              <div className="space-y-6">
                <Link href="/" className="flex items-center gap-2.5">
                  <div className="px-2.5 py-1.5 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center">
                    <Image
                      src="/logo-gold.png"
                      alt="Fernando Capital Logo"
                      width={110}
                      height={38}
                      priority
                      className="h-4 w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-extrabold tracking-tight text-white">
                      FERNANDO CAPITAL
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                      Financial Intelligence
                    </span>
                  </div>
                </Link>

                <Separator className="bg-slate-800" />

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block px-1">
                    Halaman Utama
                  </span>
                  <nav className="space-y-1.5">
                    {PRIMARY_ROUTES.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-blue-600 hover:border-blue-500 transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-300" />
                      </Link>
                    ))}
                    <Link
                      href="/studio"
                      className="flex items-center justify-between rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs font-bold text-amber-300 hover:bg-amber-500/20 transition-colors"
                    >
                      <span>AI Research Studio (70/30)</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/settings"
                      className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      <span>Pengaturan &amp; Versi Sistem</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  </nav>
                </div>

                <Separator className="bg-slate-800" />

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block px-1">
                    Arsitektur 5 Pilar Riset
                  </span>
                  <nav className="space-y-1">
                    {PILLAR_SUBNAV.map((pillar) => (
                      <Link
                        key={pillar.href}
                        href={pillar.href}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-blue-300">
                          {pillar.num}
                        </span>
                        <span>{pillar.label}</span>
                      </Link>
                    ))}
                  </nav>
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Fernando Capital</span>
                <Link
                  href="/settings?tab=version"
                  className="font-mono font-bold text-white"
                >
                  v{appVersion}
                </Link>
              </div>
            </SheetContent>
          </Sheet>

          <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0">
            <div className="px-2 sm:px-2.5 py-1.5 bg-white/10 border border-white/20 rounded-lg flex items-center justify-center shrink-0 group-hover:border-blue-400 transition-colors">
              <Image
                src="/logo-gold.png"
                alt="Fernando Capital Logo"
                width={120}
                height={42}
                priority
                className="h-4 sm:h-5 w-auto object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[13px] sm:text-base font-extrabold tracking-tight text-white truncate sm:whitespace-nowrap leading-none">
                FERNANDO CAPITAL
              </span>
              <span className="hidden sm:block text-[10px] font-mono uppercase tracking-[0.12em] text-slate-400 mt-1 whitespace-nowrap">
                Financial Intelligence &amp; Research
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Primary Route Links */}
        <nav className="hidden lg:flex items-center gap-1 shrink-0">
          {PRIMARY_ROUTES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-200 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Verified FX Ticker + Studio 70/30 + Calculator + Theme + Settings */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {formattedUsdIdr && (
            <div className="hidden xl:inline-flex items-center gap-2 rounded-lg bg-emerald-500/15 border border-emerald-400/35 px-3 py-1.5 text-xs">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-slate-300 font-mono text-[11px]">USD/IDR</span>
              <strong className="font-mono font-extrabold text-emerald-300">
                {formattedUsdIdr}
              </strong>
            </div>
          )}

          <Link
            href="/studio"
            title="AI Research & Editorial Studio (70/30)"
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 px-3 py-1.5 text-xs font-bold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Studio</span>
            <Badge className="bg-amber-400 text-slate-950 font-mono text-[10px] px-1.5 py-0 h-4 font-extrabold">
              70/30
            </Badge>
          </Link>

          <Link
            href="/calculator"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 text-xs font-bold transition-colors shadow-xs"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Kalkulator</span>
          </Link>

          <div className="[&_button]:border-white/25 [&_button]:bg-white/10 [&_button:hover]:bg-white/20 [&_svg]:text-amber-400">
            <ModeToggle />
          </div>

          <Link href="/settings" title="Pengaturan & Versi Sistem">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-lg h-9 w-9 border border-white/20 bg-white/10 text-white hover:text-white hover:bg-white/20"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* TIER 2: 5-PILLAR ARCHITECTURAL SUB-NAVIGATION RIBBON (DESKTOP) */}
      <div className="hidden lg:block border-t border-slate-800/90 bg-[#0F172A]">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6 lg:px-8 text-xs">
          <div className="flex items-center gap-1 overflow-x-auto">
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mr-2 shrink-0">
              Navigasi Pilar:
            </span>
            {PILLAR_SUBNAV.map((pillar) => (
              <Link
                key={pillar.href}
                href={pillar.href}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <span className="font-mono text-[10px] font-bold text-blue-400">
                  {pillar.num}
                </span>
                <span>{pillar.label}</span>
              </Link>
            ))}
          </div>
          <span className="font-mono text-[10px] text-slate-400 shrink-0 hidden xl:inline">
            70% Otomasi AI • 30% Supervisi Editor Manusia
          </span>
        </div>
      </div>
    </header>
  );
}
