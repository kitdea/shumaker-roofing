import { describe, expect, it } from "vitest";
import { buildOrganizationNode, buildWebSiteNode, organizationRef, ORGANIZATION_ID } from "@/lib/business";

describe("organizationRef", () => {
  it("is an explicitly typed Organization pointing at the canonical @id", () => {
    expect(organizationRef()).toEqual({
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Shumaker Roofing Company",
      url: "https://shumakerroofing.com",
    });
  });

  // The ref's type must be a supertype of the full node's types, or merging by @id would conflict.
  it("uses the same @id as the full node, whose types include a subtype of Organization", () => {
    const full = buildOrganizationNode();
    expect(full["@id"]).toBe(organizationRef()["@id"]);
    expect(full["@type"]).toContain("LocalBusiness");
  });

  it("is what the WebSite node's publisher points at", () => {
    expect(buildWebSiteNode().publisher).toEqual(organizationRef());
  });
});
