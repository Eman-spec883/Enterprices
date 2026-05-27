export interface Candle {
  time: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  emaFast: number;
  emaSlow: number;
  atr: number;
}

export interface Trade {
  id: string;
  type: "BUY" | "SELL";
  entryPrice: number;
  exitPrice: number | null;
  stopLoss: number;
  takeProfit: number;
  status: "OPEN" | "CLOSED" | "STOPPED";
  profit: number | null;
  timestamp: Date;
  lotSize: number;
}

export interface Signal {
  type: "BUY" | "SELL" | "NEUTRAL";
  strength: number;
  price: number;
  emaFast: number;
  emaSlow: number;
  atr: number;
  stopLoss: number;
  takeProfit: number;
  timestamp: Date;
}

export interface TradingData {
  symbol: string;
  currentPrice: number;
  priceChange: number;
  priceChangePercent: number;
  candles: Candle[];
  trades: Trade[];
  signal: Signal;
  stats: {
    totalTrades: number;
    winRate: number;
    profitFactor: number;
    totalProfit: number;
    avgWin: number;
    avgLoss: number;
    maxDrawdown: number;
    sharpeRatio: number;
  };
  botStatus: "RUNNING" | "PAUSED" | "STOPPED";
  lastUpdate: Date;
}
