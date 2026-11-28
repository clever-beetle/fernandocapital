"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { UsdIdrHistoryChartState } from "@/lib/market-data/read";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Globe } from "lucide-react";

interface UsdIdrHistoryChartProps {
  history: UsdIdrHistoryChartState;
}

function formatIdrNumber(num: number, rawTrimmed?: string): string {
  const hasFraction = rawTrimmed ? rawTrimmed.includes(".") : !Number.isInteger(num);
  const fractionDigits = hasFraction
    ? Math.min(4, Math.max(2, ((rawTrimmed || String(num)).split(".")[1] || "").length))
    : 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(num);
}

export function UsdIdrHistoryChart({ history }: UsdIdrHistoryChartProps) {
  const canRenderTrend =
    history.canRenderChart &&
    history.status === "ready" &&
    history.points.length >= 2;

  const latest = history.latestPoint;

  return (
    <Card
      id="usd-idr-history"
      className="w-full h-full border border-slate-300 dark:border-slate-700 bg-card shadow-sm flex flex-col justify-between"
    >
      <CardHeader className="pb-3 border-b border-slate-200 dark:border-slate-800 bg-secondary/35">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <CardTitle className="text-base font-extrabold text-foreground">
                Rekam Jejak Historis Kurs Referensi Harian USD/IDR
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-muted-foreground">
              Otoritas Sumber: {history.sourceAttribution} • {history.classificationNote}
            </CardDescription>
          </div>

          {latest && (
            <div className="text-left sm:text-right shrink-0">
              <div className="text-base font-extrabold font-mono text-foreground">
                {formatIdrNumber(latest.numericValue, latest.trimmedDecimalValue)}
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                Observasi: {latest.sourceDate}
              </span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-5 flex-1 flex flex-col justify-center">
        {canRenderTrend ? (
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={history.points}
                margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorUsdIdr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1D4ED8" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#1D4ED8" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="sourceDate"
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={["auto", "auto"]}
                  tickFormatter={(val: number) =>
                    `Rp${Number(val).toLocaleString("id-ID")}`
                  }
                />
                <Tooltip
                  formatter={(value: unknown) => [
                    `${formatIdrNumber(Number(value))} (${history.unitLabel})`,
                    "Kurs Referensi ECB",
                  ]}
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    borderColor: "var(--border)",
                    color: "var(--foreground)",
                    borderRadius: "10px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="numericValue"
                  stroke="#1D4ED8"
                  fillOpacity={1}
                  fill="url(#colorUsdIdr)"
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-secondary/45 p-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-foreground">
                {history.status === "insufficient_history"
                  ? "Akumulasi Seri Historis Harian Sedang Berjalan"
                  : "Registri Seri Historis Belum Memiliki Observasi"}
              </span>
              <Badge variant="outline" className="font-mono text-[10px]">
                {history.pointCount} Titik Observasi Terverifikasi
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {history.message}
            </p>
            {latest && (
              <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-foreground">
                <span>Observasi Terakhir ({latest.sourceDate}):</span>
                <strong>
                  1 USD = {formatIdrNumber(latest.numericValue, latest.trimmedDecimalValue)}
                </strong>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
