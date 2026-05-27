"use client";

import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Bar,
} from "recharts";
import type { TradingData } from "@/lib/types";
import { format } from "date-fns";

interface PriceChartProps {
  data: TradingData;
}

export function PriceChart({ data }: PriceChartProps) {
  const chartData = data.candles.map((candle) => ({
    time: format(candle.time, "HH:mm"),
    fullTime: candle.time,
    close: candle.close,
    emaFast: candle.emaFast,
    emaSlow: candle.emaSlow,
    high: candle.high,
    low: candle.low,
    open: candle.open,
    volume: Math.abs(candle.close - candle.open) * 100000,
    bullish: candle.close >= candle.open,
  }));

  const minPrice = Math.min(...data.candles.map((c) => c.low)) - 0.0005;
  const maxPrice = Math.max(...data.candles.map((c) => c.high)) + 0.0005;

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            Price Chart
          </h3>
          <p className="text-sm text-muted-foreground">
            EMA 9/21 Crossover Strategy
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-primary" />
            <span className="text-xs text-muted-foreground">EMA 9</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-warning" />
            <span className="text-xs text-muted-foreground">EMA 21</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-muted-foreground" />
            <span className="text-xs text-muted-foreground">Price</span>
          </div>
        </div>
      </div>

      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData}>
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#a1a1aa", fontSize: 11 }}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[minPrice, maxPrice]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#a1a1aa", fontSize: 11 }}
              tickFormatter={(value) => value.toFixed(4)}
              orientation="right"
              width={70}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#141414",
                border: "1px solid #27272a",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              labelStyle={{ color: "#ededed" }}
              formatter={(value: number, name: string) => [
                value.toFixed(5),
                name === "close"
                  ? "Price"
                  : name === "emaFast"
                  ? "EMA 9"
                  : name === "emaSlow"
                  ? "EMA 21"
                  : name,
              ]}
            />
            <ReferenceLine
              y={data.signal.stopLoss}
              stroke="#ef4444"
              strokeDasharray="3 3"
              strokeOpacity={0.5}
            />
            <ReferenceLine
              y={data.signal.takeProfit}
              stroke="#22c55e"
              strokeDasharray="3 3"
              strokeOpacity={0.5}
            />
            <Bar
              dataKey="volume"
              fill="#27272a"
              opacity={0.3}
              yAxisId="volume"
            />
            <Line
              type="monotone"
              dataKey="close"
              stroke="#71717a"
              strokeWidth={1.5}
              dot={false}
              activeDot={{ r: 4, fill: "#ededed" }}
            />
            <Line
              type="monotone"
              dataKey="emaFast"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="emaSlow"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
