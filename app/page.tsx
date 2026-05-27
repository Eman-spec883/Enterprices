"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { PriceChart } from "@/components/price-chart";
import { SignalCard } from "@/components/signal-card";
import { StatsGrid } from "@/components/stats-grid";
import { TradeHistory } from "@/components/trade-history";
import { StrategyConfig } from "@/components/strategy-config";
import { generateMockData } from "@/lib/mock-data";
import type { TradingData } from "@/lib/types";

export default function Dashboard() {
  const [data, setData] = useState<TradingData | null>(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const mockData = generateMockData();
    setData(mockData);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setData(generateMockData());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!data) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-muted-foreground">Loading trading data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header data={data} />
        <main className="flex-1 overflow-auto p-6">
          {activeTab === "overview" && (
            <div className="flex flex-col gap-6">
              <StatsGrid data={data} />
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <PriceChart data={data} />
                </div>
                <div>
                  <SignalCard data={data} />
                </div>
              </div>
              <TradeHistory trades={data.trades} />
            </div>
          )}
          {activeTab === "strategy" && <StrategyConfig />}
        </main>
      </div>
    </div>
  );
}
