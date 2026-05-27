"use client";

import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { Trade } from "@/lib/types";
import { format } from "date-fns";

interface TradeHistoryProps {
  trades: Trade[];
}

export function TradeHistory({ trades }: TradeHistoryProps) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border p-5">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            Trade History
          </h3>
          <p className="text-sm text-muted-foreground">
            Recent trading activity
          </p>
        </div>
        <div className="flex gap-2">
          <span className="rounded-full bg-success/20 px-2.5 py-1 text-xs font-medium text-success">
            {trades.filter((t) => (t.profit || 0) > 0 && t.status === "CLOSED").length} Wins
          </span>
          <span className="rounded-full bg-destructive/20 px-2.5 py-1 text-xs font-medium text-destructive">
            {trades.filter((t) => (t.profit || 0) < 0 && t.status === "CLOSED").length} Losses
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="px-5 py-3 text-xs font-medium uppercase text-muted-foreground">
                Trade ID
              </th>
              <th className="px-5 py-3 text-xs font-medium uppercase text-muted-foreground">
                Type
              </th>
              <th className="px-5 py-3 text-xs font-medium uppercase text-muted-foreground">
                Entry
              </th>
              <th className="px-5 py-3 text-xs font-medium uppercase text-muted-foreground">
                Exit
              </th>
              <th className="px-5 py-3 text-xs font-medium uppercase text-muted-foreground">
                Lot Size
              </th>
              <th className="px-5 py-3 text-xs font-medium uppercase text-muted-foreground">
                Status
              </th>
              <th className="px-5 py-3 text-xs font-medium uppercase text-muted-foreground">
                P/L
              </th>
              <th className="px-5 py-3 text-xs font-medium uppercase text-muted-foreground">
                Time
              </th>
            </tr>
          </thead>
          <tbody>
            {trades.slice(0, 10).map((trade) => (
              <tr
                key={trade.id}
                className="border-b border-border last:border-0 hover:bg-muted/30"
              >
                <td className="px-5 py-3">
                  <span className="font-mono text-sm text-foreground">
                    {trade.id}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      trade.type === "BUY"
                        ? "bg-success/20 text-success"
                        : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {trade.type === "BUY" ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {trade.type}
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className="font-mono text-sm text-foreground">
                    {trade.entryPrice.toFixed(5)}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className="font-mono text-sm text-foreground">
                    {trade.exitPrice ? trade.exitPrice.toFixed(5) : "-"}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className="text-sm text-foreground">
                    {trade.lotSize.toFixed(2)}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      trade.status === "OPEN"
                        ? "bg-primary/20 text-primary"
                        : trade.status === "CLOSED"
                        ? "bg-muted text-muted-foreground"
                        : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {trade.status}
                  </span>
                </td>
                <td className="px-5 py-3">
                  {trade.profit !== null ? (
                    <span
                      className={`font-mono text-sm font-medium ${
                        trade.profit >= 0 ? "text-success" : "text-destructive"
                      }`}
                    >
                      {trade.profit >= 0 ? "+" : ""}${trade.profit.toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-sm text-muted-foreground">-</span>
                  )}
                </td>
                <td className="px-5 py-3">
                  <span className="text-sm text-muted-foreground">
                    {format(trade.timestamp, "MMM d, HH:mm")}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
