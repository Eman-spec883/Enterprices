import type { TradingData, Candle, Trade, Signal } from "./types";

function generateCandles(count: number): Candle[] {
  const candles: Candle[] = [];
  let price = 1.085 + Math.random() * 0.01;
  const now = new Date();

  for (let i = count - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 15 * 60 * 1000);
    const change = (Math.random() - 0.5) * 0.002;
    const open = price;
    const close = price + change;
    const high = Math.max(open, close) + Math.random() * 0.001;
    const low = Math.min(open, close) - Math.random() * 0.001;

    price = close;

    candles.push({
      time,
      open,
      high,
      low,
      close,
      emaFast: 0,
      emaSlow: 0,
      atr: 0,
    });
  }

  // Calculate EMAs
  const emaFastPeriod = 9;
  const emaSlowPeriod = 21;
  const atrPeriod = 14;

  let emaFast = candles[0].close;
  let emaSlow = candles[0].close;
  const kFast = 2 / (emaFastPeriod + 1);
  const kSlow = 2 / (emaSlowPeriod + 1);

  for (let i = 0; i < candles.length; i++) {
    emaFast = candles[i].close * kFast + emaFast * (1 - kFast);
    emaSlow = candles[i].close * kSlow + emaSlow * (1 - kSlow);
    candles[i].emaFast = emaFast;
    candles[i].emaSlow = emaSlow;

    if (i >= atrPeriod) {
      let atrSum = 0;
      for (let j = i - atrPeriod + 1; j <= i; j++) {
        const tr = Math.max(
          candles[j].high - candles[j].low,
          Math.abs(candles[j].high - candles[j - 1].close),
          Math.abs(candles[j].low - candles[j - 1].close)
        );
        atrSum += tr;
      }
      candles[i].atr = atrSum / atrPeriod;
    }
  }

  return candles;
}

function generateTrades(): Trade[] {
  const trades: Trade[] = [];
  const now = new Date();

  for (let i = 0; i < 15; i++) {
    const type = Math.random() > 0.5 ? "BUY" : "SELL";
    const entryPrice = 1.08 + Math.random() * 0.01;
    const isWin = Math.random() > 0.4;
    const pips = (Math.random() * 30 + 10) * (isWin ? 1 : -1);
    const exitPrice =
      type === "BUY" ? entryPrice + pips * 0.0001 : entryPrice - pips * 0.0001;
    const status = i < 2 ? "OPEN" : "CLOSED";

    trades.push({
      id: `TRD-${String(i + 1).padStart(4, "0")}`,
      type,
      entryPrice,
      exitPrice: status === "OPEN" ? null : exitPrice,
      stopLoss:
        type === "BUY" ? entryPrice - 0.002 : entryPrice + 0.002,
      takeProfit:
        type === "BUY" ? entryPrice + 0.004 : entryPrice - 0.004,
      status: status as Trade["status"],
      profit: status === "OPEN" ? null : pips * 10,
      timestamp: new Date(now.getTime() - i * 45 * 60 * 1000),
      lotSize: 0.1,
    });
  }

  return trades;
}

function generateSignal(candles: Candle[]): Signal {
  const lastCandle = candles[candles.length - 1];
  const prevCandle = candles[candles.length - 2];

  let type: Signal["type"] = "NEUTRAL";
  let strength = 0;

  if (
    prevCandle.emaFast <= prevCandle.emaSlow &&
    lastCandle.emaFast > lastCandle.emaSlow
  ) {
    type = "BUY";
    strength = Math.min(
      100,
      ((lastCandle.emaFast - lastCandle.emaSlow) / lastCandle.emaSlow) * 10000
    );
  } else if (
    prevCandle.emaFast >= prevCandle.emaSlow &&
    lastCandle.emaFast < lastCandle.emaSlow
  ) {
    type = "SELL";
    strength = Math.min(
      100,
      ((lastCandle.emaSlow - lastCandle.emaFast) / lastCandle.emaSlow) * 10000
    );
  } else {
    const diff = lastCandle.emaFast - lastCandle.emaSlow;
    type = diff > 0 ? "BUY" : diff < 0 ? "SELL" : "NEUTRAL";
    strength = Math.min(100, Math.abs(diff / lastCandle.emaSlow) * 5000);
  }

  const price = lastCandle.close;
  const atr = lastCandle.atr || 0.001;

  return {
    type,
    strength: Math.round(strength),
    price,
    emaFast: lastCandle.emaFast,
    emaSlow: lastCandle.emaSlow,
    atr,
    stopLoss: type === "BUY" ? price - atr * 1.5 : price + atr * 1.5,
    takeProfit:
      type === "BUY" ? price + atr * 3 : price - atr * 3,
    timestamp: lastCandle.time,
  };
}

export function generateMockData(): TradingData {
  const candles = generateCandles(50);
  const trades = generateTrades();
  const signal = generateSignal(candles);

  const closedTrades = trades.filter((t) => t.status === "CLOSED");
  const wins = closedTrades.filter((t) => (t.profit || 0) > 0);
  const losses = closedTrades.filter((t) => (t.profit || 0) < 0);

  const totalProfit = closedTrades.reduce((sum, t) => sum + (t.profit || 0), 0);
  const avgWin =
    wins.length > 0
      ? wins.reduce((sum, t) => sum + (t.profit || 0), 0) / wins.length
      : 0;
  const avgLoss =
    losses.length > 0
      ? Math.abs(
          losses.reduce((sum, t) => sum + (t.profit || 0), 0) / losses.length
        )
      : 0;

  const lastCandle = candles[candles.length - 1];
  const prevCandle = candles[candles.length - 2];
  const priceChange = lastCandle.close - prevCandle.close;

  return {
    symbol: "EURUSD",
    currentPrice: lastCandle.close,
    priceChange,
    priceChangePercent: (priceChange / prevCandle.close) * 100,
    candles,
    trades,
    signal,
    stats: {
      totalTrades: closedTrades.length,
      winRate: closedTrades.length > 0 ? (wins.length / closedTrades.length) * 100 : 0,
      profitFactor: avgLoss > 0 ? (avgWin * wins.length) / (avgLoss * losses.length) : 0,
      totalProfit,
      avgWin,
      avgLoss,
      maxDrawdown: 2.5 + Math.random() * 2,
      sharpeRatio: 1.2 + Math.random() * 0.8,
    },
    botStatus: "RUNNING",
    lastUpdate: new Date(),
  };
}
