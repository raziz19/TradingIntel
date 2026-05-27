export function TradingViewEmbed({ symbol }: { symbol: string }) {
  const src = `https://s.tradingview.com/widgetembed/?symbol=${encodeURIComponent(
    symbol,
  )}&interval=60&theme=dark&style=1&timezone=Etc%2FUTC&withdateranges=1&allow_symbol_change=1`;

  return (
    <div className="tv-wrap">
      <iframe src={src} title="TradingView chart" loading="lazy" />
    </div>
  );
}

