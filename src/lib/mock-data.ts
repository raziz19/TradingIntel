import type {
  CalendarEvent,
  EarningsEvent,
  FollowingPost,
  IVRankItem,
  MarketQuote,
  MovementAlert,
  OptionsSnapshotRow,
  RedditItem,
  SRLevels,
  StatementItem,
  StrategySuggestion,
  TrendTags,
  WatchItem,
} from "./types";

export const marketStatus: MarketQuote[] = [
  { symbol: "SPY", price: 531.42, changePct: 0.52 },
  { symbol: "QQQ", price: 468.11, changePct: 0.64 },
  { symbol: "VIX", price: 14.83, changePct: -2.71 },
  { symbol: "DXY", price: 104.04, changePct: 0.12 },
  { symbol: "US10Y", price: 4.29, changePct: 0.07 },
];

export const watchlistSeed: WatchItem[] = [
  { ticker: "NVDA", price: 1047.8, support: 1022, resistance: 1065 },
  { ticker: "AAPL", price: 196.3, support: 193.5, resistance: 198.7 },
  { ticker: "TSLA", price: 176.9, support: 170.2, resistance: 182.4 },
];

export const economicCalendar: CalendarEvent[] = [
  { time: "08:30", event: "Core PCE", impact: "high" },
  { time: "10:00", event: "Consumer Sentiment", impact: "medium" },
  { time: "13:00", event: "Fed Speaker: Waller", impact: "medium" },
];

export const earningsCalendar: EarningsEvent[] = [
  { ticker: "CRM", date: "2026-05-28", epsEstimate: 2.11, timing: "post-market" },
  { ticker: "COST", date: "2026-05-30", epsEstimate: 3.87, timing: "post-market" },
  { ticker: "AVGO", date: "2026-06-01", epsEstimate: 10.32, timing: "post-market" },
];

export const morningBriefing = {
  preMarketSummary:
    "Futures are slightly green while VIX remains contained. Dollar is stable and rates are flat.",
  aiAnalysis:
    "Bias: mildly bullish open with intraday fade risk if QQQ loses first-hour VWAP. Focus on relative strength names.",
};

export const newsFeed = {
  macro: [
    "Treasury auction demand above expectations; yields steady.",
    "ECB officials signal slower pace of cuts into summer.",
  ],
  earnings: [
    "Semiconductor guidance trends continue to surprise to the upside.",
    "Retail margins stabilize as freight costs cool.",
  ],
  sector: ["Energy leads pre-market after crude inventory draw.", "Small-cap biotech outperforms on M&A chatter."],
};

export const redditBuzz: Record<string, RedditItem[]> = {
  wsb: [
    { ticker: "GME", mentions: 412, bullishPct: 61 },
    { ticker: "NVDA", mentions: 288, bullishPct: 74 },
  ],
  options: [
    { ticker: "TSLA", mentions: 191, bullishPct: 48 },
    { ticker: "SPY", mentions: 173, bullishPct: 44 },
  ],
  investing: [
    { ticker: "AAPL", mentions: 115, bullishPct: 58 },
    { ticker: "MSFT", mentions: 102, bullishPct: 63 },
  ],
};

export const trumpStatements: StatementItem[] = [
  { text: "Tariffs to protect U.S. manufacturing momentum.", tags: ["XLI", "CAT", "DE"] },
  { text: "Lower rates would unlock more growth in housing and business.", tags: ["XLF", "IWM", "ITB"] },
];

export const followingFeed: FollowingPost[] = [
  { account: "@KobeissiLetter", text: "Bond market repricing odds for next Fed cut.", tags: ["TLT", "SPY"] },
  { account: "@unusual_whales", text: "Large call sweep spotted in QQQ weekly chain.", tags: ["QQQ"] },
];

export const srLevels: SRLevels = {
  symbol: "SPY",
  currentPrice: 531.42,
  s1: 526.1,
  s2: 521.8,
  r1: 534.6,
  r2: 539.2,
};

export const ivRankList: IVRankItem[] = [
  { ticker: "AAPL", ivRank: 21 },
  { ticker: "TSLA", ivRank: 78 },
  { ticker: "NVDA", ivRank: 64 },
  { ticker: "AMD", ivRank: 33 },
];

export const optionsSnapshot: OptionsSnapshotRow[] = [
  { ticker: "SPY", strike: 530, type: "CALL", iv: 17.2, signal: "fair" },
  { ticker: "SPY", strike: 525, type: "PUT", iv: 19.4, signal: "elevated" },
  { ticker: "TSLA", strike: 180, type: "CALL", iv: 49.1, signal: "expensive" },
  { ticker: "AAPL", strike: 195, type: "PUT", iv: 24.3, signal: "cheap" },
];

export const movementAlertsSeed: MovementAlert[] = [
  { type: "breakout", ticker: "NVDA", detail: "Price reclaimed prior day high on rising volume.", severity: "medium" },
  { type: "failed-retest", ticker: "SPY", detail: "Failed retest of 532 with lower highs on 5m.", severity: "medium" },
  { type: "unusual-flow", ticker: "QQQ", detail: "Large 0DTE put spread opened near noon.", severity: "high" },
  { type: "death-cross", ticker: "IWM", detail: "50MA crossed below 200MA on daily.", severity: "low" },
];

export const trendTags: TrendTags = {
  macro: ["Soft landing narrative", "Rate cut repricing", "Dollar stable"],
  sector: ["Semis leadership", "Energy rebound", "Financials lagging"],
  technical: ["Above 20DMA", "Breadth neutral", "Momentum cooling intraday"],
};

export const strategySuggestions: StrategySuggestion[] = [
  { name: "Bull Call Spread", ticker: "AAPL", maxProfit: 210, maxLoss: 90, breakeven: 197.1, probability: 0.62, ivCondition: "cheap" },
  { name: "Put Credit Spread", ticker: "SPY", maxProfit: 135, maxLoss: 365, breakeven: 524.5, probability: 0.57, ivCondition: "elevated" },
  { name: "Long Straddle", ticker: "TSLA", maxProfit: "unlimited", maxLoss: 820, breakeven: "170 / 188", probability: 0.39, ivCondition: "expensive" },
];
