"use client";

import { useMemo, useState } from "react";
import {
  economicCalendar,
  earningsCalendar,
  followingFeed,
  ivRankList,
  marketStatus,
  morningBriefing,
  movementAlertsSeed,
  newsFeed,
  optionsSnapshot,
  redditBuzz,
  srLevels,
  strategySuggestions,
  trendTags,
  trumpStatements,
  watchlistSeed,
} from "@/lib/mock-data";
import { changeClass, fmtPct, mockChangePctForTicker, proximityClass, proximityLabel, rowHeatClass, sentimentClass } from "@/lib/utils";
import type { WatchItem } from "@/lib/types";
import { TradingViewEmbed } from "@/components/TradingViewEmbed";
import { SRVisualizer } from "@/components/SRVisualizer";
import { IVRankPanel } from "@/components/IVRankPanel";
import { MovementAlertsPanel } from "@/components/MovementAlertsPanel";
import { OptionsSnapshotTable } from "@/components/OptionsSnapshotTable";
import { TrendTagsPanel } from "@/components/TrendTagsPanel";
import { StrategySuggestionsPanel } from "@/components/StrategySuggestionsPanel";

export default function HomePage() {
  const [watchlist, setWatchlist] = useState<WatchItem[]>(watchlistSeed);
  const [newTicker, setNewTicker] = useState("");
  const [newsTab, setNewsTab] = useState<keyof typeof newsFeed>("macro");
  const [redditTab, setRedditTab] = useState<keyof typeof redditBuzz>("wsb");

  const marketChips = useMemo(
    () =>
      marketStatus.map((item) => (
        <span key={item.symbol} className="chip">
          <strong>{item.symbol}</strong> {item.price}
          <span className={changeClass(item.changePct)}>{fmtPct(item.changePct)}</span>
        </span>
      )),
    [],
  );

  function addTicker() {
    const ticker = newTicker.trim().toUpperCase();
    if (!ticker) return;
    setWatchlist((prev) => [{ ticker, price: 100 + Math.random() * 200, support: 95, resistance: 115 }, ...prev]);
    setNewTicker("");
  }

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand">
          <h1>TradingIntel</h1>
          <span className="badge">Not financial advice</span>
        </div>
        <div className="chip-row">{marketChips}</div>
      </header>

      <section className="grid">
        <aside className="panel stack">
          <h2>Watchlist</h2>
          <div className="watch-add">
            <input value={newTicker} onChange={(e) => setNewTicker(e.target.value)} placeholder="Add ticker" />
            <button onClick={addTicker}>Add</button>
          </div>
          {watchlist.map((item) => {
            const zone = proximityLabel(item.price, item.support, item.resistance);
            const change = mockChangePctForTicker(item.ticker);
            return (
              <div key={item.ticker} className={`row ${rowHeatClass(change)}`}>
                <div className="row-main">
                  <strong>{item.ticker}</strong>
                  <span className={changeClass(change)}>{fmtPct(change)}</span>
                </div>
                <div className="muted">
                  S: {item.support} / R: {item.resistance}
                </div>
                <span className={`tag ${proximityClass(zone)}`}>{zone}</span>
              </div>
            );
          })}
        </aside>

        <section className="panel stack">
          <h2>Morning Briefing</h2>
          <div className="row">{morningBriefing.preMarketSummary}</div>
          <div className="row">{morningBriefing.aiAnalysis}</div>

          <div className="panel-split">
            <div className="panel-sub">
              <h2>Live Chart</h2>
              <TradingViewEmbed symbol="NASDAQ:AAPL" />
            </div>
            <div className="panel-sub">
              <h2>Support / Resistance</h2>
              <SRVisualizer levels={srLevels} />
              <h2 className="mt">IV Rank Monitor</h2>
              <IVRankPanel items={ivRankList} />
            </div>
          </div>

          <h2 className="mt">Movement Alerts</h2>
          <MovementAlertsPanel alerts={movementAlertsSeed} />

          <h2 className="mt">Strategy Suggestions</h2>
          <StrategySuggestionsPanel items={strategySuggestions} />

          <h2 className="mt">News</h2>
          <div className="tabs">
            {(["macro", "earnings", "sector"] as const).map((tab) => (
              <button key={tab} className={newsTab === tab ? "active" : ""} onClick={() => setNewsTab(tab)}>
                {tab}
              </button>
            ))}
          </div>
          {newsFeed[newsTab].map((n) => (
            <div key={n} className="row">
              {n}
            </div>
          ))}
        </section>

        <aside className="panel stack">
          <h2>Economic Calendar</h2>
          {economicCalendar.map((event) => (
            <div className="row" key={`${event.time}-${event.event}`}>
              <strong>{event.time}</strong> {event.event}
              <span className={`tag impact-${event.impact}`}>{event.impact}</span>
            </div>
          ))}
          <h2 className="mt">Earnings</h2>
          {earningsCalendar.map((event) => (
            <div className="row" key={`${event.ticker}-${event.date}`}>
              <strong>{event.ticker}</strong> {event.date} ({event.timing})
            </div>
          ))}
          <h2 className="mt">Reddit Buzz</h2>
          <div className="tabs">
            {(["wsb", "options", "investing"] as const).map((tab) => (
              <button key={tab} className={redditTab === tab ? "active" : ""} onClick={() => setRedditTab(tab)}>
                {tab}
              </button>
            ))}
          </div>
          {redditBuzz[redditTab].map((item) => (
            <div className="row" key={`${redditTab}-${item.ticker}`}>
              <strong>{item.ticker}</strong> mentions: {item.mentions}
              <span className={sentimentClass(item.bullishPct)}>
                bullish {item.bullishPct}%
              </span>
            </div>
          ))}

          <h2 className="mt">Trump Statements</h2>
          {trumpStatements.map((s, idx) => (
            <div className="row" key={`${idx}-${s.text}`}>
              <div>{s.text}</div>
              <div className="tag-cloud">
                {s.tags.map((t) => (
                  <span key={t} className="tag tag-soft">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <a className="link-btn" href="https://x.com/realdonaldtrump" target="_blank" rel="noreferrer">
            Open Twitter
          </a>

          <h2 className="mt">Following Feed (Mock)</h2>
          {followingFeed.map((p, idx) => (
            <div className="row" key={`${idx}-${p.account}`}>
              <strong>{p.account}</strong>
              <div className="muted">{p.text}</div>
              <div className="tag-cloud">
                {p.tags.map((t) => (
                  <span key={t} className="tag tag-soft">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <h2 className="mt">Options Snapshot</h2>
          <OptionsSnapshotTable rows={optionsSnapshot} />

          <h2 className="mt">Trend Tags</h2>
          <TrendTagsPanel tags={trendTags} />
        </aside>
      </section>
    </main>
  );
}

