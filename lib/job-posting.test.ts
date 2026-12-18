import { describe, expect, it } from "vitest";
import {
  buildJobDescriptionHtml,
  buildJobPostingNode,
  missingJobFields,
  normalizeEmploymentType,
  parseJobLocations,
  type JobInput,
} from "@/lib/job-posting";

const job: JobInput = {
  id: "job-1",
  title: "Roof Installer",
  type: "Full-Time",
  location: "Frederick, MD",
  description: "Install roofs.\n\nWork on a crew.",
  requirements: ["2+ years experience", "Valid driver's license"],
  datePosted: "2026-12-01",
};

describe("normalizeEmploymentType", () => {
  it.each([
    ["Full-Time", "FULL_TIME"],
    ["full time", "FULL_TIME"],
    ["Part-Time", "PART_TIME"],
    ["Contract", "CONTRACTOR"],
    ["Seasonal", "TEMPORARY"],
    ["Internship", "INTERN"],
  ])("%s -> %s", (input, expected) => {
    expect(normalizeEmploymentType(input)).toBe(expected);
  });

  // Regression: anything that wasn't exactly "Full-Time" used to become PART_TIME.
  it("returns undefined for unrecognised or blank values instead of defaulting to part-time", () => {
    expect(normalizeEmploymentType("Gig")).toBeUndefined();
    expect(normalizeEmploymentType("")).toBeUndefined();
    expect(normalizeEmploymentType(undefined)).toBeUndefined();
  });
});

describe("parseJobLocations", () => {
  it("parses a single City, ST", () => {
    expect(parseJobLocations("Frederick, MD")).toEqual([{ addressLocality: "Frederick", addressRegion: "MD" }]);
  });

  // Regression: "Reston, VA / Frederick, MD" used to yield locality Reston + region MD.
  it("keeps each city paired with its own state", () => {
    expect(parseJobLocations("Reston, VA / Frederick, MD")).toEqual([
      { addressLocality: "Reston", addressRegion: "VA" },
      { addressLocality: "Frederick", addressRegion: "MD" },
    ]);
  });

  // Regression: any location without "MD" used to be labelled VA.
  it("does not relabel Pennsylvania as Virginia", () => {
    expect(parseJobLocations("Chambersburg, PA")[0].addressRegion).toBe("PA");
  });

  it("reads an optional ZIP and normalises state case", () => {
    expect(parseJobLocations("Reston, va 20191")).toEqual([
      { addressLocality: "Reston", addressRegion: "VA", postalCode: "20191" },
    ]);
  });

  it("drops segments it cannot parse instead of guessing", () => {
    expect(parseJobLocations("Remote")).toEqual([]);
    expect(parseJobLocations("Maryland")).toEqual([]);
    expect(parseJobLocations("")).toEqual([]);
    expect(parseJobLocations("Remote / Frederick, MD")).toHaveLength(1);
  });
});

describe("buildJobDescriptionHtml", () => {
  it("builds paragraphs and folds in the requirements list", () => {
    expect(buildJobDescriptionHtml(job.description, job.requirements)).toBe(
      "<p>Install roofs.</p><p>Work on a crew.</p>" +
        "<p><strong>Requirements:</strong></p><ul><li>2+ years experience</li><li>Valid driver's license</li></ul>"
    );
  });

  it("escapes HTML in CMS text and omits the list when there are no requirements", () => {
    expect(buildJobDescriptionHtml("Use <b>tools</b> & ladders")).toBe("<p>Use &lt;b&gt;tools&lt;/b&gt; &amp; ladders</p>");
  });
});

describe("missingJobFields", () => {
  it("is empty for a complete job", () => {
    expect(missingJobFields(job)).toEqual([]);
  });

  // Regression: lib/sanity used to substitute today's date, so the posting looked new on every revalidate.
  it("flags a missing or malformed datePosted", () => {
    expect(missingJobFields({ ...job, datePosted: undefined })).toEqual(["datePosted"]);
    expect(missingJobFields({ ...job, datePosted: "yesterday" })).toEqual(["datePosted"]);
  });

  it("reports every missing required field", () => {
    expect(missingJobFields({ ...job, title: " ", description: "", location: "Remote" })).toEqual([
      "title",
      "description",
      'location (expected "City, ST")',
    ]);
  });
});

describe("buildJobPostingNode", () => {
  it("builds a complete JobPosting", () => {
    expect(buildJobPostingNode(job)).toMatchObject({
      "@type": "JobPosting",
      "@id": "https://shumakerroofing.com/careers#job-job-1",
      title: "Roof Installer",
      datePosted: "2026-12-01",
      employmentType: "FULL_TIME",
      directApply: false,
      hiringOrganization: {
        "@type": "Organization",
        "@id": "https://shumakerroofing.com/#organization",
        name: "Shumaker Roofing Company",
      },
      jobLocation: {
        "@type": "Place",
        address: { "@type": "PostalAddress", addressLocality: "Frederick", addressRegion: "MD", addressCountry: "US" },
      },
    });
  });

  it("emits an array of places for multi-location jobs", () => {
    const node = buildJobPostingNode({ ...job, location: "Frederick, MD / Reston, VA" });
    expect(node?.jobLocation).toHaveLength(2);
  });

  it("omits employmentType when the CMS value is unrecognised", () => {
    expect(buildJobPostingNode({ ...job, type: "Gig" })).not.toHaveProperty("employmentType");
  });

  it("returns null when a required field is missing", () => {
    expect(buildJobPostingNode({ ...job, datePosted: undefined })).toBeNull();
    expect(buildJobPostingNode({ ...job, location: "Remote" })).toBeNull();
  });
});
