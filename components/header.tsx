"use client";

import { Bell, RefreshCw } from "lucide-react";
import type { TradingData } from "@/lib/types";
import { format } from "date-fns";

interface HeaderProps {
  data: TradingData;
}

export function Header({ data }: HeaderProps) {
  const isPositive = data.priceChange >= 0;

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
      <div className="flex items-center gap-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-semibold text-foreground">
              {data.symbol}
            </h1>
            <span className="rounded bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              M15
            </span>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-lg font-mono font-medium text-foreground">
              {data.currentPrice.toFixed(5)}
            </span>
            <span
              className={`text-sm font-medium ${
                isPositive ? "text-success" : "text-destructive"
              }`}
            >
              {isPositive ? "+" : ""}
              {data.priceChange.toFixed(5)} ({isPositive ? "+" : ""}
              {data.priceChangePercent.toFixed(2)}%)
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <RefreshCw className="h-4 w-4" />
          <span>Updated {format(data.lastUpdate, "HH:mm:ss")}</span>
        </div>
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Bell className="h-4 w-4" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
            3
          </span>
        </button>
      </div>
    </header>
  );
}
