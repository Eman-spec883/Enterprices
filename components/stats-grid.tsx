"use client";

import { TrendingUp, TrendingDown, Activity, Target, Percent, DollarSign } from "lucide-react";
import type { TradingData } from "@/lib/types";

interface StatsGridProps {
  data: TradingData;
}

export function StatsGrid({ data }: StatsGridProps) {
  const stats = [
    {
      label: "Total Profit",
      value: `$${data.stats.totalProfit.toFixed(2)}`,
      change: data.stats.totalProfit >= 0 ? "+12.5%" : "-8.3%",
      isPositive: data.stats.totalProfit >= 0,
      icon: DollarSign,
      color: "text-success",
    },
    {
      label: "Win Rate",
      value: `${data.stats.winRate.toFixed(1)}%`,
      change: "+2.3%",
      isPositive: true,
      icon: Percent,
      color: "text-primary",
    },
    {
      label: "Total Trades",
      value: data.stats.totalTrades.toString(),
      change: "+8 this week",
      isPositive: true,
      icon: Activity,
      color: "text-accent",
    },
    {
      label: "Profit Factor",
      value: data.stats.profitFactor.toFixed(2),
      change: data.stats.profitFactor >= 1.5 ? "Good" : "Fair",
      isPositive: data.stats.profitFactor >= 1.5,
      icon: Target,
      color: "text-warning",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-2xl font-semibold text-foreground">
                  {stat.value}
                </p>
              </div>
              <div className={`rounded-lg bg-muted p-2.5 ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              {stat.isPositive ? (
                <TrendingUp className="h-4 w-4 text-success" />
              ) : (
                <TrendingDown className="h-4 w-4 text-destructive" />
              )}
              <span
                className={`text-sm font-medium ${
                  stat.isPositive ? "text-success" : "text-destructive"
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
