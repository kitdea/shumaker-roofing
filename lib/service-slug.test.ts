import { describe, expect, it } from "vitest";
import { resolveServiceSlug, type ServiceLookupItem } from "@/lib/service-slug";

// Snapshot of the published `services` documents (title / menuTitle / slug).
const services: ServiceLookupItem[] = [
  { title: "Chimney Repair In Frederick, MD", menuTitle: "Chimney Maintenance", slug: { current: "chimney-maintenance" } },
  {
    title: "Commercial Flat & Low Slope Roof Restoration in Frederick, MD",
    menuTitle: "Commercial Roofing",
    slug: { current: "commercial-flat-and-low-slope-roofing-restoration" },
  },
  { title: "Gutter Installation in Frederick, MD", menuTitle: "Gutter Installation", slug: { current: "gutter-installation" } },
  { title: "Metal Roofing Contractor in Frederick, MD", menuTitle: "Metal Roofing", slug: { current: "metal-roofing" } },
  { title: "Residential Roofing in Frederick, MD", menuTitle: "Residential Roofing", slug: { current: "residential-roofing" } },
  { title: "Roof Installation in Frederick, MD", menuTitle: "Roof Installation", slug: { current: "roof-installation" } },
  { title: "Roof Rejuvenation in Frederick, MD", menuTitle: "Roof Rejuvenation", slug: { current: "roof-rejuvenation" } },
  { title: "Roof Repair in Frederick, MD", menuTitle: "Roof Repair", slug: { current: "roof-repair" } },
  { title: "Roof Replacement in Frederick, MD", menuTitle: "Roof Replacement ", slug: { current: "roof-replacement" } },
  { title: "Skylight Installation in Frederick, MD", menuTitle: "Skylight Installation", slug: { current: "skylight-installation" } },
  { title: "Solar Contractor", slug: { current: "solar-contractor" } },
  { title: "Storm Damage Roofing & Restoration in Frederick, MD", menuTitle: "Storm Damage Restoration", slug: { current: "storm-damage-restoration" } },
  { title: "Vinyl Siding Installation and Replacement in Frederick, MD", menuTitle: "Siding Installation", slug: { current: "siding" } },
  { title: "Window Replacement and Installation in Frederick, MD", menuTitle: "Window Replacement", slug: { current: "windows" } },
];

describe("resolveServiceSlug", () => {
  // The labels currently used in the location documents' servicesOffered.
  it.each([
    ["Chimney Maintenance", "chimney-maintenance"],
    ["Gutter Installation", "gutter-installation"],
    ["Metal Roofing", "metal-roofing"],
    ["Residential Roofing", "residential-roofing"],
    ["Roof Installation", "roof-installation"],
    ["Roof Rejuvenation", "roof-rejuvenation"],
    ["Roof Repair", "roof-repair"],
    ["Roof Replacement", "roof-replacement"],
    ["Skylight Installation", "skylight-installation"],
    ["Solar Contractor", "solar-contractor"],
    ["Storm Damage Restoration", "storm-damage-restoration"],
    ["Siding", "siding"],
    ["Siding ", "siding"],
  ])("%j -> %s", (label, slug) => {
    expect(resolveServiceSlug(label, services)).toBe(slug);
  });

  // Regression: slugify() drops the "&", yielding a slug that only works via a 308 redirect.
  it("reads '&' as 'and' so the canonical slug is found", () => {
    expect(resolveServiceSlug("Commercial Flat & Low Slope Roofing Restoration", services)).toBe(
      "commercial-flat-and-low-slope-roofing-restoration"
    );
  });

  it("matches on menuTitle and ignores case and trailing spaces", () => {
    expect(resolveServiceSlug("window replacement", services)).toBe("windows");
    expect(resolveServiceSlug("Roof Replacement ", services)).toBe("roof-replacement");
  });

  it("falls back to slugify for a label with no matching service", () => {
    expect(resolveServiceSlug("Attic Insulation", services)).toBe("attic-insulation");
    expect(resolveServiceSlug("Roof Repair", [])).toBe("roof-repair");
  });
});
