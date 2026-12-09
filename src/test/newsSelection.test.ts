import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/BlogHeader", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));
vi.mock("@/components/WeeklyBriefing", () => ({ default: () => null }));

import { archivedNewsArticles, indianITArticles, newsArticles, regionalArticles } from "@/pages/NewsAndViews";

describe("editorial news selection", () => {
  it("keeps five lead stories and only twelve existing articles active", () => {
    expect(newsArticles).toHaveLength(17);
    expect(newsArticles.slice(5)).toHaveLength(12);
  });

  it("orders the twelve existing articles newest first", () => {
    const dates = newsArticles.slice(5).map((article) => Date.parse(article.date));
    expect(dates).toEqual([...dates].sort((a, b) => b - a));
  });

  it("excludes duplicate stories from the active selection", () => {
    expect(new Set(newsArticles.map((article) => article.sourceUrl)).size).toBe(17);
  });

  it("preserves every displaced article and all fifteen former consulting articles", () => {
    expect(archivedNewsArticles).toHaveLength(246);
    expect(archivedNewsArticles.slice(-15)).toHaveLength(15);
    expect(newsArticles.slice(5).length + archivedNewsArticles.length).toBe(258);
  });

  it("keeps seven Indian IT stories", () => {
    expect(indianITArticles).toHaveLength(7);
  });

  it("keeps four regional stories", () => {
    expect(regionalArticles).toHaveLength(4);
  });
});