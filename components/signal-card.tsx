"use client";

import { ArrowUpRight, ArrowDownRight, Minus, Shield, Target } from "lucide-react";
import type { TradingData } from "@/lib/types";

interface SignalCardProps {
  data: TradingData;
}

export function SignalCard({ data }: SignalCardProps) {
  const { signal } = data;
  const isBuy = signal.type === "BUY";
  const isSell = signal.type === "SELL";
  const isNeutral = signal.type === "NEUTRAL";

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-base font-semibold text-foreground">
        Current Signal
      </h3>
      <p className="text-sm text-muted-foreground">EMA Crossover Analysis</p>

      <div className="mt-5 flex flex-col items-center">
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-full ${
            isBuy
              ? "bg-success/20"
              : isSell
              ? "bg-destructive/20"
              : "bg-muted"
          }`}
        >
          {isBuy && <ArrowUpRight className="h-10 w-10 text-success" />}
          {isSell && <ArrowDownRight className="h-10 w-10 text-destructive" />}
          {isNeutral && <Minus className="h-10 w-10 text-muted-foreground" />}
        </div>

        <p
          className={`mt-3 text-2xl font-bold ${
            isBuy
              ? "text-success"
              : isSell
              ? "text-destructive"
              : "text-muted-foreground"
          }`}
        >
          {signal.type}
        </p>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Strength:</span>
          <div className="h-2 w-24 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full transition-all ${
                isBuy
                  ? "bg-success"
                  : isSell
                  ? "bg-destructive"
                  : "bg-muted-foreground"
              }`}
              style={{ width: `${signal.strength}%` }}
            />
          </div>
          <span className="text-sm font-medium text-foreground">
            {signal.strength}%
          </span>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
          <div className="flex items-center gap-2">
            <div className="rounded bg-primary/20 p-1">
              <span className="text-xs font-medium text-primary">EMA 9</span>
            </div>
            <span className="text-sm text-muted-foreground">Fast EMA</span>
          </div>
          <span className="font-mono text-sm text-foreground">
            {signal.emaFast.toFixed(5)}
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
          <div className="flex items-center gap-2">
            <div className="rounded bg-warning/20 p-1">
              <span className="text-xs font-medium text-warning">EMA 21</span>
            </div>
            <span className="text-sm text-muted-foreground">Slow EMA</span>
          </div>
          <span className="font-mono text-sm text-foreground">
            {signal.emaSlow.toFixed(5)}
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
          <div className="flex items-center gap-2">
            <div className="rounded bg-accent/20 p-1">
              <span className="text-xs font-medium text-accent">ATR</span>
            </div>
            <span className="text-sm text-muted-foreground">Volatility</span>
          </div>
          <span className="font-mono text-sm text-foreground">
            {(signal.atr * 10000).toFixed(1)} pips
          </span>
        </div>
      </div>

      {!isNeutral && (
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3">
            <div className="flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-destructive" />
              <span className="text-xs text-destructive">Stop Loss</span>
            </div>
            <p className="mt-1 font-mono text-sm font-medium text-foreground">
              {signal.stopLoss.toFixed(5)}
            </p>
          </div>
          <div className="rounded-lg border border-success/30 bg-success/10 p-3">
            <div className="flex items-center gap-1.5">
              <Target className="h-4 w-4 text-success" />
              <span className="text-xs text-success">Take Profit</span>
            </div>
            <p className="mt-1 font-mono text-sm font-medium text-foreground">
              {signal.takeProfit.toFixed(5)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
