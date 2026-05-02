import { describe, expect, it } from "vitest";

import {
  getCertifications,
  getFeaturedCertifications,
  getFeaturedProjects,
  getProjectBySlug,
  getProjects,
  getSkillsByCategory,
  searchContent,
  validateAllContent,
} from "@/lib/content";

describe("content queries", () => {
  it("validates all datasets without route rendering", () => {
    const datasets = validateAllContent();

    expect(datasets.projects.length).toBeGreaterThanOrEqual(4);
    expect(datasets.certifications.length).toBeGreaterThanOrEqual(5);
    expect(datasets.resumeAssets.length).toBe(2);
  });

  it("returns featured projects sorted by sort order", () => {
    const featuredProjects = getFeaturedProjects();

    expect(featuredProjects.map((project) => project.slug)).toEqual([
      "real-time-excel-dashboard",
      "power-bi-dashboard",
    ]);
  });

  it("resolves a project by slug", () => {
    const project = getProjectBySlug("power-bi-dashboard");

    expect(project?.title).toBe("Power BI Data Visualisation Dashboard");
    expect(project?.majorProject).toBe(true);
  });

  it("groups skills by category", () => {
    const groups = getSkillsByCategory();

    expect(groups["Analytics & Reporting"]?.length).toBeGreaterThan(0);
    expect(groups.Languages?.map((skill) => skill.name)).toContain("Tamil");
  });

  it("finds projects and certifications through searchContent", () => {
    const dashboardResults = searchContent("dashboard");
    const analyticsResults = searchContent("google analytics");

    expect(
      dashboardResults.some(
        (result) =>
          result.entityType === "project" &&
          result.slug === "real-time-excel-dashboard",
      ),
    ).toBe(true);
    expect(
      analyticsResults.some(
        (result) =>
          result.entityType === "certification" &&
          result.title === "Google Analytics Certification",
      ),
    ).toBe(true);
  });

  it("returns featured certifications as a filtered subset", () => {
    const certifications = getCertifications();
    const featuredCertifications = getFeaturedCertifications();

    expect(certifications.length).toBeGreaterThan(featuredCertifications.length);
    expect(featuredCertifications.every((item) => item.featured)).toBe(true);
  });

  it("returns all projects sorted by sort order", () => {
    const projects = getProjects();

    expect(projects[0]?.sortOrder).toBeLessThanOrEqual(projects[1]?.sortOrder ?? 0);
  });
});
