# TradingIntel (Next.js + TypeScript)

TradingIntel is now converted to a Next.js App Router project with TypeScript. It includes a color-coded market dashboard foundation for stock and options workflow prototyping.

## What is built

- Top market status bar (`SPY`, `QQQ`, `VIX`, `DXY`, `US10Y`) and next-event countdown
- Morning briefing with pre-market AI summary placeholder
- Watchlist with support/resistance proximity status
- Economic and earnings calendars with impact/timing
- TradingView embedded chart panel
- Support/resistance visualizer with price position indicator
- IV rank monitor with best-buys callout logic
- Movement alerts panel (breakouts, failed retests, unusual flow, death cross)
- Options snapshot table with IV signal tags
- Trend tags (macro + sector + technical)
- Strategy suggestions with max P/L, breakeven, and probability
- Trump statement feed with ticker tags and an `Open Twitter` button
- Social following feed mock + Reddit buzz tabs with sentiment bars
- Last-updated timestamp and global not-financial-advice badge

## Project structure

- `src/app/layout.tsx` - root layout
- `src/app/page.tsx` - dashboard page
- `src/app/globals.css` - global styles and color system
- `src/lib/mock-data.ts` - replaceable mock provider data
- `src/lib/types.ts` - typed data contracts
- `src/lib/utils.ts` - color/proximity helpers

## Run locally

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Provider integration plan

The current app uses mock adapters in `src/lib/mock-data.ts`. Migrate to real APIs by adding provider modules and swapping imports in `src/app/page.tsx` or server-side route handlers.

Recommended provider targets:

- Quotes: Polygon, Alpaca
- Options chain + IV: Tradier, Polygon
- News: NewsAPI, Benzinga, Financial Modeling Prep
- Reddit sentiment: Reddit API + ingest pipeline
- Social/Twitter: X API (or manual button fallback if restricted)
- Economic calendar: Financial Modeling Prep / TradingEconomics
- Earnings calendar: Polygon / FMP / Nasdaq feeds

## Next integrations

1. Create `providers/` modules (`quotes`, `news`, `economics`, `earnings`, `options`, `social`).
2. Add `fetch` wrappers with retries, timeout, and stale-state UI.
3. Persist watchlist/alerts/journal to SQLite (or Supabase/Postgres).
4. Add authentication and user profiles.
5. Add trade journal with setup tagging and performance analytics.

## Compliance note

This application is for educational and decision-support use only. It does not provide investment advice.
