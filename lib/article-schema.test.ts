import { describe, expect, it } from "vitest";
import { resolveArticleDates, sanityImageDimensions, toIsoDate } from "@/lib/article-schema";

describe("sanityImageDimensions", () => {
  it("reads the size from a Sanity asset URL", () => {
    expect(
      sanityImageDimensions(
        "https://cdn.sanity.io/images/rg9pahe7/production/6f190d658c389af55504e6ff5498d4f83bb923d4-2052x1540.jpg"
      )
    ).toEqual({ width: 2052, height: 1540 });
  });

  it("ignores a query string (urlFor adds ?fit=max&auto=format)", () => {
    expect(
      sanityImageDimensions("https://cdn.sanity.io/images/p/production/abc123-1600x900.webp?fit=max&auto=format")
    ).toEqual({ width: 1600, height: 900 });
  });

  // Regression: every article used to declare 1200x630 regardless of the real image.
  it("returns null instead of guessing for non-Sanity or unsized URLs", () => {
    expect(sanityImageDimensions("https://images.unsplash.com/photo-123?w=800")).toBeNull();
    expect(sanityImageDimensions("https://example.com/hero.jpg")).toBeNull();
    expect(sanityImageDimensions(undefined)).toBeNull();
  });
});

describe("toIsoDate", () => {
  it("normalises valid dates and rejects invalid ones", () => {
    expect(toIsoDate("2026-08-26")).toBe("2026-08-26T00:00:00.000Z");
    expect(toIsoDate(new Date("2026-08-26T11:08:00Z"))).toBe("2026-08-26T11:08:00.000Z");
    expect(toIsoDate("not a date")).toBeUndefined();
    expect(toIsoDate("")).toBeUndefined();
    expect(toIsoDate(undefined)).toBeUndefined();
  });
});

describe("resolveArticleDates", () => {
  it("keeps a later modified date", () => {
    expect(resolveArticleDates("2026-08-19T10:00:00Z", "2026-09-10T09:00:00Z")).toEqual({
      datePublished: "2026-08-19T10:00:00.000Z",
      dateModified: "2026-09-10T09:00:00.000Z",
    });
  });

  // Regression: replacing-gutters-with-new-roof-frederick-md was published 11:08 but last edited 11:00:49.
  it("never lets dateModified precede datePublished", () => {
    expect(resolveArticleDates("2026-08-26T11:08:00.000Z", "2026-08-26T11:00:49.000Z")).toEqual({
      datePublished: "2026-08-26T11:08:00.000Z",
      dateModified: "2026-08-26T11:08:00.000Z",
    });
  });

  it("falls back to the publish date when there is no usable modified date", () => {
    expect(resolveArticleDates("2026-08-26T11:08:00Z", undefined)?.dateModified).toBe("2026-08-26T11:08:00.000Z");
    expect(resolveArticleDates("2026-08-26T11:08:00Z", "garbage")?.dateModified).toBe("2026-08-26T11:08:00.000Z");
  });

  it("returns undefined rather than inventing a publish date", () => {
    expect(resolveArticleDates(undefined, "2026-09-10")).toBeUndefined();
    expect(resolveArticleDates("nope", "2026-09-10")).toBeUndefined();
  });
});
