"use client";

import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";

const defaultConfig = {
  symbol: "EURUSD",
  timeframe: "M15",
  lotSize: 0.1,
  emaFast: 9,
  emaSlow: 21,
  atrPeriod: 14,
  atrMultiplier: 1.5,
  riskRewardRatio: 2.0,
  maxOpenTrades: 1,
};

export function StrategyConfig() {
  const [config, setConfig] = useState(defaultConfig);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setConfig(defaultConfig);
  };

  const updateConfig = (key: string, value: string | number) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-5">
          <h3 className="text-lg font-semibold text-foreground">
            Strategy Configuration
          </h3>
          <p className="text-sm text-muted-foreground">
            Customize your EMA Crossover trading parameters
          </p>
        </div>

        <div className="p-5">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Trading Pair */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Trading Symbol
              </label>
              <select
                value={config.symbol}
                onChange={(e) => updateConfig("symbol", e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="EURUSD">EUR/USD</option>
                <option value="GBPUSD">GBP/USD</option>
                <option value="USDJPY">USD/JPY</option>
                <option value="AUDUSD">AUD/USD</option>
              </select>
            </div>

            {/* Timeframe */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Timeframe
              </label>
              <select
                value={config.timeframe}
                onChange={(e) => updateConfig("timeframe", e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="M5">5 Minutes</option>
                <option value="M15">15 Minutes</option>
                <option value="M30">30 Minutes</option>
                <option value="H1">1 Hour</option>
                <option value="H4">4 Hours</option>
              </select>
            </div>

            {/* Lot Size */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Lot Size
              </label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                max="10"
                value={config.lotSize}
                onChange={(e) =>
                  updateConfig("lotSize", parseFloat(e.target.value))
                }
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Standard lot = 1.0, Mini lot = 0.1
              </p>
            </div>

            {/* Max Open Trades */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Max Open Trades
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={config.maxOpenTrades}
                onChange={(e) =>
                  updateConfig("maxOpenTrades", parseInt(e.target.value))
                }
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* EMA Settings */}
          <div className="mt-6">
            <h4 className="mb-4 text-sm font-medium text-foreground">
              EMA Settings
            </h4>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-muted-foreground">
                  Fast EMA Period
                </label>
                <input
                  type="number"
                  min="3"
                  max="50"
                  value={config.emaFast}
                  onChange={(e) =>
                    updateConfig("emaFast", parseInt(e.target.value))
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-muted-foreground">
                  Slow EMA Period
                </label>
                <input
                  type="number"
                  min="10"
                  max="200"
                  value={config.emaSlow}
                  onChange={(e) =>
                    updateConfig("emaSlow", parseInt(e.target.value))
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Risk Management */}
          <div className="mt-6">
            <h4 className="mb-4 text-sm font-medium text-foreground">
              Risk Management
            </h4>
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-sm text-muted-foreground">
                  ATR Period
                </label>
                <input
                  type="number"
                  min="5"
                  max="50"
                  value={config.atrPeriod}
                  onChange={(e) =>
                    updateConfig("atrPeriod", parseInt(e.target.value))
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-muted-foreground">
                  ATR Multiplier (SL)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.5"
                  max="5"
                  value={config.atrMultiplier}
                  onChange={(e) =>
                    updateConfig("atrMultiplier", parseFloat(e.target.value))
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-muted-foreground">
                  Risk:Reward Ratio
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  value={config.riskRewardRatio}
                  onChange={(e) =>
                    updateConfig("riskRewardRatio", parseFloat(e.target.value))
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-6 rounded-lg bg-muted/50 p-4">
            <h4 className="mb-2 text-sm font-medium text-foreground">
              Strategy Summary
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground">
              This configuration will monitor{" "}
              <span className="font-medium text-foreground">
                {config.symbol}
              </span>{" "}
              on{" "}
              <span className="font-medium text-foreground">
                {config.timeframe}
              </span>{" "}
              timeframe. Buy signals trigger when EMA{" "}
              <span className="font-medium text-foreground">
                {config.emaFast}
              </span>{" "}
              crosses above EMA{" "}
              <span className="font-medium text-foreground">
                {config.emaSlow}
              </span>
              . Stop loss is set at{" "}
              <span className="font-medium text-foreground">
                {config.atrMultiplier}x ATR
              </span>
              , with take profit at{" "}
              <span className="font-medium text-foreground">
                {config.riskRewardRatio}x
              </span>{" "}
              the risk distance.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border p-5">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Reset to Default
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Save className="h-4 w-4" />
            {saved ? "Saved!" : "Save Configuration"}
          </button>
        </div>
      </div>
    </div>
  );
}
