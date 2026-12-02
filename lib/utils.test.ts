import { describe, expect, it } from "vitest";
import {
  isExternalLink,
  slugify,
  stateDisplayName,
  yearsInBusiness,
} from "@/lib/utils";

// Minimal smoke coverage for the no-test-suite audit finding (Critical
// Technical item #4). Deliberately scoped to pure, dependency-free
// helpers from lib/utils.ts rather than attempting to render a Server
// Component page (those require live Sanity data/env vars) — a real
// future test suite should build out fetch mocking separately.

describe("lib/utils smoke tests", () => {
  it("slugify lowercases, strips accents/punctuation, and hyphenates", () => {
    expect(slugify("Roof Rejuvenation vs. Replacement!")).toBe(
      "roof-rejuvenation-vs-replacement"
    );
    expect(slugify("Café Déjà Vu")).toBe("cafe-deja-vu");
  });

  it("isExternalLink only flags http(s) links off the site domain", () => {
    expect(isExternalLink("https://shumakerroofing.com/about")).toBe(false);
    expect(isExternalLink("/about")).toBe(false);
    expect(isExternalLink("https://example.com")).toBe(true);
  });

  it("stateDisplayName maps known abbreviations and passes through unknowns", () => {
    expect(stateDisplayName("MD")).toBe("Maryland");
    expect(stateDisplayName("ZZ")).toBe("ZZ");
  });

  it("yearsInBusiness computes a positive, sane year count from founding", () => {
    const years = yearsInBusiness(new Date("2026-01-01"));
    expect(years).toBeGreaterThan(70);
    expect(years).toBeLessThan(120);
  });
});
