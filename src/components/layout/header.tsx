import Link from "next/link";
import Image from "next/image";
import { Settings, Menu, ArrowUpRight, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ModeToggle } from "@/components/mode-toggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  formatIdrPerUsdDisplay,
  getDashboardMarketOverview,
} from "@/lib/market-data/read";

const MAIN_NAV = [
  { label: "1. Valuasi Saham", href: "/#equity-research" },
  { label: "2. Hitung Emas", href: "/#emas-dan-kurs" },
  { label: "5 Kalkulator", href: "/calculator" },
  { label: "Riset", href: "/research" },
];

export async function Header({ appVersion = "2.1.0" }: { appVersion?: string }) {
  const overview = await getDashboardMarketOverview();
  const usdIdr = overview.indicators.USD_IDR;
  const formattedUsdIdr = formatIdrPerUsdDisplay(usdIdr.trimmedDecimalValue);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B1120] text-white border-b-2 border-slate-800 shadow-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Bold Brand */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden shrink-0 h-9 w-9 rounded-lg text-white border border-white/15 bg-white/5 hover:bg-white/15 hover:text-white"
                />
              }
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="data-[side=left]:w-[280px] max-w-[88vw] p-6 flex flex-col justify-between bg-[#0B1120] text-white border-slate-800"
            >
              <div className="space-y-6">
                <Link href="/" className="flex items-center gap-2.5">
                  <div className="px-2 py-1.5 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center">
                    <Image
                      src="/logo-gold.png"
                      alt="Fernando Capital Logo"
                      width={110}
                      height={38}
                      priority
                      className="h-4 w-auto object-contain"
                    />
                  </div>
                  <span className="text-base font-extrabold tracking-tight text-white">
                    Fernando Capital
                  </span>
                </Link>

                <Separator className="bg-slate-800" />

                <nav className="space-y-2">
                  {MAIN_NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-bold text-white hover:bg-blue-600 hover:border-blue-500 transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-slate-300" />
                    </Link>
                  ))}
                  <Link
                    href="/studio"
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <span>Editor Studio</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400" />
                  </Link>
                  <Link
                    href="/settings"
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <span>Pengaturan</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400" />
                  </Link>
                </nav>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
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

          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group min-w-0">
            <div className="px-2 py-1.5 bg-white/10 border border-white/20 rounded-lg flex items-center justify-center shrink-0 group-hover:border-blue-400 transition-colors">
              <Image
                src="/logo-gold.png"
                alt="Fernando Capital Logo"
                width={120}
                height={42}
                priority
                className="h-4 sm:h-5 w-auto object-contain"
              />
            </div>
            <span className="text-[13px] sm:text-base font-extrabold tracking-tight text-white truncate">
              Fernando Capital
            </span>
          </Link>
        </div>

        {/* Center: Clear High-Contrast Navigation */}
        <nav className="hidden md:flex items-center gap-1.5">
          {MAIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-bold text-slate-200 hover:text-white hover:bg-white/15 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Clear USD/IDR Badge + Quick Calculator CTA + Theme + Settings */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {formattedUsdIdr && (
            <div className="hidden lg:inline-flex items-center gap-2 rounded-lg bg-emerald-500/20 border border-emerald-400/40 px-3 py-1.5 text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-slate-200 font-medium">USD/IDR</span>
              <strong className="font-mono font-extrabold text-emerald-300">
                {formattedUsdIdr}
              </strong>
            </div>
          )}

          <Link
            href="/calculator"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 text-xs font-bold transition-colors shadow-xs"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Buka Kalkulator</span>
          </Link>

          <div className="[&_button]:border-white/25 [&_button]:bg-white/10 [&_button:hover]:bg-white/20 [&_svg]:text-amber-400">
            <ModeToggle />
          </div>

          <Link href="/settings" title="Pengaturan">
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
    </header>
  );
}
