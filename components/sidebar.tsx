"use client";

import {
  LayoutDashboard,
  Settings,
  TrendingUp,
  History,
  Bot,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "strategy", label: "Strategy", icon: Settings },
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`relative flex flex-col border-r border-border bg-card transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      <div className="flex h-16 items-center gap-3 border-b border-border px-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <Bot className="h-5 w-5 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">
              EMA Bot
            </span>
            <span className="text-xs text-muted-foreground">Trading System</span>
          </div>
        )}
      </div>

      <nav className="flex-1 p-3">
        <div className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </div>

        {!collapsed && (
          <div className="mt-6">
            <p className="mb-2 px-3 text-xs font-medium uppercase text-muted-foreground">
              Quick Stats
            </p>
            <div className="flex flex-col gap-2 rounded-lg bg-muted/50 p-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-success" />
                <span className="text-xs text-muted-foreground">Win Rate</span>
                <span className="ml-auto text-xs font-medium text-foreground">
                  62%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Trades</span>
                <span className="ml-auto text-xs font-medium text-foreground">
                  156
                </span>
              </div>
            </div>
          </div>
        )}
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:text-foreground"
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </button>

      <div className="border-t border-border p-3">
        <div
          className={`flex items-center gap-2 rounded-lg bg-success/10 px-3 py-2 ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          {!collapsed && (
            <span className="text-xs font-medium text-success">Bot Running</span>
          )}
        </div>
      </div>
    </aside>
  );
}
