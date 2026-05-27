export type MarketQuote = {
  symbol: string;
  price: number;
  changePct: number;
};

export type WatchItem = {
  ticker: string;
  price: number;
  support: number;
  resistance: number;
};

export type CalendarImpact = "high" | "medium" | "low";

export type CalendarEvent = {
  time: string;
  event: string;
  impact: CalendarImpact;
};

export type EarningsEvent = {
  ticker: string;
  date: string;
  epsEstimate: number;
  timing: "pre-market" | "post-market";
};

export type RedditItem = {
  ticker: string;
  mentions: number;
  bullishPct: number;
};

export type StatementItem = {
  text: string;
  tags: string[];
};

export type FollowingPost = {
  account: string;
  text: string;
  tags: string[];
};

export type SRLevels = {
  symbol: string;
  currentPrice: number;
  s1: number;
  s2: number;
  r1: number;
  r2: number;
};

export type IVRankItem = {
  ticker: string;
  ivRank: number;
};

export type OptionsSnapshotRow = {
  ticker: string;
  strike: number;
  type: "CALL" | "PUT";
  iv: number;
  signal: "cheap" | "fair" | "elevated" | "expensive";
};

export type MovementAlert = {
  type: "breakout" | "failed-retest" | "unusual-flow" | "death-cross";
  ticker: string;
  detail: string;
  severity: "low" | "medium" | "high";
};

export type TrendTags = {
  macro: string[];
  sector: string[];
  technical: string[];
};

export type StrategySuggestion = {
  name: string;
  ticker: string;
  maxProfit: number | "unlimited";
  maxLoss: number;
  breakeven: number | string;
  probability: number;
  ivCondition: "cheap" | "fair" | "elevated" | "expensive";
};
