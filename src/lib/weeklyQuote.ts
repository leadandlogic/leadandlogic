interface LeadershipQuote {
  quote: string;
  author: string;
  role: string;
  featuredFrom?: string;
  featuredThrough?: string;
}

export const getWeeklyQuote = (quotes: LeadershipQuote[], now = new Date()) => {
  const day = now.toISOString().slice(0, 10);
  // When dated windows overlap, the most recently starting override wins.
  const override = quotes
    .filter((quote) => quote.featuredFrom && quote.featuredThrough &&
      day >= quote.featuredFrom && day <= quote.featuredThrough)
    .sort((a, b) => (b.featuredFrom! > a.featuredFrom! ? 1 : -1))[0];
  if (override) return override;

  const start = Date.UTC(2026, 0, 1);
  const weeks = Math.floor((now.getTime() - start) / (7 * 24 * 60 * 60 * 1000));
  return quotes[Math.abs(weeks) % quotes.length];
};