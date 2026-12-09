import { describe, it, expect } from "vitest";
import { getWeeklyQuote } from "@/lib/weeklyQuote";

const regular = { quote: "Regular", author: "Regular author", role: "Advisor" };
const harish = {
  quote: "Agents will not transform your enterprise. Owners will. Give every agent a person who answers for its outcomes, and autonomy becomes an asset instead of a risk.",
  author: "Harish Gupta",
  role: "Trusted Advisor to CxOs on AI and Digital Transformation",
  featuredFrom: "2026-10-11",
  featuredThrough: "2026-10-17",
};

describe("weekly leadership quote", () => {
  it("features Harish throughout 11 to 17 October 2026 inclusive", () => {
    for (let day = 11; day <= 17; day++) {
      for (const time of ["00:00:00.000", "23:59:59.999"]) {
        expect(getWeeklyQuote([regular, harish], new Date(`2026-10-${day}T${time}Z`))).toEqual(harish);
      }
    }
  });

  it("uses the normal weekly rotation outside the dated window", () => {
    const quotes = [regular, harish];
    for (const iso of ["2026-10-10T23:59:59.999Z", "2026-10-18T00:00:00.000Z", "2026-11-01T12:00:00.000Z"]) {
      const now = new Date(iso);
      const weeks = Math.floor((now.getTime() - Date.UTC(2026, 0, 1)) / 604800000);
      expect(getWeeklyQuote(quotes, now)).toEqual(quotes[Math.abs(weeks) % quotes.length]);
    }
  });

  it("features the bake-off quote 16 to 22 October 2026 inclusive, even over the earlier window", () => {
    const bakeoff = { quote: "A frontier bake-off without owners is just a demo.", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-10-16", featuredThrough: "2026-10-22" };
    const quotes = [regular, harish, bakeoff];
    for (let day = 16; day <= 22; day++) {
      expect(getWeeklyQuote(quotes, new Date(`2026-10-${day}T00:00:00.000Z`))).toEqual(bakeoff);
      expect(getWeeklyQuote(quotes, new Date(`2026-10-${day}T23:59:59.999Z`))).toEqual(bakeoff);
    }
    expect(getWeeklyQuote(quotes, new Date("2026-10-15T23:59:59.999Z"))).toEqual(harish);
    expect(getWeeklyQuote(quotes, new Date("2026-10-23T00:00:00.000Z"))).not.toEqual(bakeoff);
  });

  it("features the operating-decision quote 23 to 29 October 2026 inclusive", () => {
    const bakeoff = { quote: "Bake-off", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-10-16", featuredThrough: "2026-10-22" };
    const scaling = { quote: "Scaling", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-10-23", featuredThrough: "2026-10-29" };
    const quotes = [regular, harish, bakeoff, scaling];
    for (let day = 23; day <= 29; day++) {
      expect(getWeeklyQuote(quotes, new Date(`2026-10-${day}T00:00:00.000Z`))).toEqual(scaling);
      expect(getWeeklyQuote(quotes, new Date(`2026-10-${day}T23:59:59.999Z`))).toEqual(scaling);
    }
    expect(getWeeklyQuote(quotes, new Date("2026-10-22T23:59:59.999Z"))).toEqual(bakeoff);
    const after = new Date("2026-10-30T00:00:00.000Z");
    expect(getWeeklyQuote(quotes, after)).toEqual(quotes[Math.floor((after.getTime() - Date.UTC(2026, 0, 1)) / 604800000) % quotes.length]);
  });

  it("features the control-plane quote 30 October to 5 November 2026 inclusive", () => {
    const scaling = { quote: "Scaling", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-10-23", featuredThrough: "2026-10-29" };
    const plane = { quote: "Plane", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-10-30", featuredThrough: "2026-11-05" };
    const quotes = [regular, harish, scaling, plane];
    for (const d of ["2026-10-30", "2026-10-31", "2026-11-01", "2026-11-05"]) {
      expect(getWeeklyQuote(quotes, new Date(`${d}T00:00:00.000Z`))).toEqual(plane);
      expect(getWeeklyQuote(quotes, new Date(`${d}T23:59:59.999Z`))).toEqual(plane);
    }
    expect(getWeeklyQuote(quotes, new Date("2026-10-29T23:59:59.999Z"))).toEqual(scaling);
    const after = new Date("2026-11-06T00:00:00.000Z");
    expect(getWeeklyQuote(quotes, after)).toEqual(quotes[Math.floor((after.getTime() - Date.UTC(2026, 0, 1)) / 604800000) % quotes.length]);
  });

  it("features the fix-pipeline quote 6 to 12 November 2026 inclusive", () => {
    const plane = { quote: "Plane", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-10-30", featuredThrough: "2026-11-05" };
    const fix = { quote: "Fix", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-11-06", featuredThrough: "2026-11-12" };
    const quotes = [regular, harish, plane, fix];
    for (const d of ["2026-11-06", "2026-11-09", "2026-11-12"]) {
      expect(getWeeklyQuote(quotes, new Date(`${d}T00:00:00.000Z`))).toEqual(fix);
      expect(getWeeklyQuote(quotes, new Date(`${d}T23:59:59.999Z`))).toEqual(fix);
    }
    expect(getWeeklyQuote(quotes, new Date("2026-11-05T23:59:59.999Z"))).toEqual(plane);
    const after = new Date("2026-11-13T00:00:00.000Z");
    expect(getWeeklyQuote(quotes, after)).toEqual(quotes[Math.floor((after.getTime() - Date.UTC(2026, 0, 1)) / 604800000) % quotes.length]);
  });

  it("features the cheaper-intelligence quote 13 to 19 November 2026 inclusive", () => {
    const fix = { quote: "Fix", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-11-06", featuredThrough: "2026-11-12" };
    const route = { quote: "Route", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-11-13", featuredThrough: "2026-11-19" };
    const quotes = [regular, harish, fix, route];
    for (const d of ["2026-11-13", "2026-11-16", "2026-11-19"]) {
      expect(getWeeklyQuote(quotes, new Date(`${d}T00:00:00.000Z`))).toEqual(route);
      expect(getWeeklyQuote(quotes, new Date(`${d}T23:59:59.999Z`))).toEqual(route);
    }
    expect(getWeeklyQuote(quotes, new Date("2026-11-12T23:59:59.999Z"))).toEqual(fix);
    const after = new Date("2026-11-20T00:00:00.000Z");
    expect(getWeeklyQuote(quotes, after)).toEqual(quotes[Math.floor((after.getTime() - Date.UTC(2026, 0, 1)) / 604800000) % quotes.length]);
  });

  it("features the management-phase quote 20 to 26 November 2026 inclusive", () => {
    const route = { quote: "Route", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-11-13", featuredThrough: "2026-11-19" };
    const owner = { quote: "Owner", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-11-20", featuredThrough: "2026-11-26" };
    const quotes = [regular, harish, route, owner];
    for (const d of ["2026-11-20", "2026-11-23", "2026-11-26"]) {
      expect(getWeeklyQuote(quotes, new Date(`${d}T00:00:00.000Z`))).toEqual(owner);
      expect(getWeeklyQuote(quotes, new Date(`${d}T23:59:59.999Z`))).toEqual(owner);
    }
    expect(getWeeklyQuote(quotes, new Date("2026-11-19T23:59:59.999Z"))).toEqual(route);
    const after = new Date("2026-11-27T00:00:00.000Z");
    expect(getWeeklyQuote(quotes, after)).toEqual(quotes[Math.floor((after.getTime() - Date.UTC(2026, 0, 1)) / 604800000) % quotes.length]);
  });

  it("features the delegation-rules quote 27 November to 3 December 2026 inclusive", () => {
    const owner = { quote: "Owner", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-11-20", featuredThrough: "2026-11-26" };
    const rules = { quote: "Rules", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-11-27", featuredThrough: "2026-12-03" };
    const quotes = [regular, harish, owner, rules];
    for (const d of ["2026-11-27", "2026-11-30", "2026-12-03"]) {
      expect(getWeeklyQuote(quotes, new Date(`${d}T00:00:00.000Z`))).toEqual(rules);
      expect(getWeeklyQuote(quotes, new Date(`${d}T23:59:59.999Z`))).toEqual(rules);
    }
    expect(getWeeklyQuote(quotes, new Date("2026-11-26T23:59:59.999Z"))).toEqual(owner);
    const after = new Date("2026-12-04T00:00:00.000Z");
    expect(getWeeklyQuote(quotes, after)).toEqual(quotes[Math.floor((after.getTime() - Date.UTC(2026, 0, 1)) / 604800000) % quotes.length]);
  });

  it("features the pre-flight checklist quote 4 to 10 December 2026 inclusive", () => {
    const rules = { quote: "Rules", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-11-27", featuredThrough: "2026-12-03" };
    const check = { quote: "Checklist", author: "Harish Gupta", role: "CXO Advisor", featuredFrom: "2026-12-04", featuredThrough: "2026-12-10" };
    const quotes = [regular, harish, rules, check];
    for (const d of ["2026-12-04", "2026-12-07", "2026-12-10"]) {
      expect(getWeeklyQuote(quotes, new Date(`${d}T00:00:00.000Z`))).toEqual(check);
      expect(getWeeklyQuote(quotes, new Date(`${d}T23:59:59.999Z`))).toEqual(check);
    }
    expect(getWeeklyQuote(quotes, new Date("2026-12-03T23:59:59.999Z"))).toEqual(rules);
    const after = new Date("2026-12-11T00:00:00.000Z");
    expect(getWeeklyQuote(quotes, after)).toEqual(quotes[Math.floor((after.getTime() - Date.UTC(2026, 0, 1)) / 604800000) % quotes.length]);
  });
});
