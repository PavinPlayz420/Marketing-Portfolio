import { describe, expect, it } from "vitest";

import { getResolvedDisplayGraph, validateAllContent } from "@/lib/content";

const REQUIRED_CONTAINER_IDS = [
  "container-desktop",
  "container-projects",
  "container-certifications",
  "container-resume",
  "container-skills",
  "container-about",
  "container-contact",
] as const;

describe("display metadata integrity", () => {
  it("keeps the canonical fake desktop container structure", () => {
    const { containers } = validateAllContent();

    expect(containers.map((container) => container.id)).toEqual(REQUIRED_CONTAINER_IDS);
  });

  it("provides complete desktop and scene metadata for displayable records", () => {
    const {
      projects,
      certifications,
      resumeAssets,
      containers,
      skills,
      profile,
      education,
      experience,
    } = validateAllContent();
    const displayRecords = [
      ...containers,
      ...projects,
      ...certifications,
      ...resumeAssets,
      ...skills,
      profile,
      ...education,
      ...experience,
    ];

    for (const item of displayRecords) {
      expect(item.display.icon, item.id).toBeTruthy();
      expect(item.display.accentColor, item.id).toBeTruthy();
      expect(item.display.folder, item.id).toBeTruthy();
      expect(item.display.openMode, item.id).toBeTruthy();
      expect(item.display.desktop?.x, item.id).toEqual(expect.any(Number));
      expect(item.display.desktop?.y, item.id).toEqual(expect.any(Number));
      expect(item.display.scene3d?.x, item.id).toEqual(expect.any(Number));
      expect(item.display.scene3d?.y, item.id).toEqual(expect.any(Number));
      expect(item.display.scene3d?.z, item.id).toEqual(expect.any(Number));
    }
  });

  it("keeps resolved display graph nodes desktop-ready without missing metadata warnings", () => {
    const graph = getResolvedDisplayGraph();

    expect(graph.warnings).toEqual([]);

    for (const node of graph.nodes) {
      expect(node.icon, node.id).toBeTruthy();
      expect(node.folder, node.id).toBeTruthy();
      expect(node.openMode, node.id).toBeTruthy();
      expect(node.desktop.x, node.id).toEqual(expect.any(Number));
      expect(node.desktop.y, node.id).toEqual(expect.any(Number));
      expect(node.scene3d.x, node.id).toEqual(expect.any(Number));
      expect(node.scene3d.y, node.id).toEqual(expect.any(Number));
      expect(node.scene3d.z, node.id).toEqual(expect.any(Number));
      expect(node.warnings, node.id).toEqual([]);
    }
  });

  it("maps each major content item into a display node under the expected container", () => {
    const { projects, certifications, resumeAssets, displayNodes } = validateAllContent();

    const expectedNodes = [
      ...projects.map((project) => ({
        entityType: "project",
        entityId: project.id,
        parentContainerId: "container-projects",
      })),
      ...certifications.map((certification) => ({
        entityType: "certification",
        entityId: certification.id,
        parentContainerId: "container-certifications",
      })),
      ...resumeAssets.map((resumeAsset) => ({
        entityType: "resumeAsset",
        entityId: resumeAsset.id,
        parentContainerId: "container-resume",
      })),
    ];

    expect(
      displayNodes.map((node) => ({
        entityType: node.entityType,
        entityId: node.entityId,
        parentContainerId: node.parentContainerId,
      })),
    ).toEqual(expect.arrayContaining(expectedNodes));
  });

  it("keeps non-root container memberships backed by display nodes", () => {
    const { containers, displayNodes } = validateAllContent();

    const requiredMemberships = containers
      .filter((container) => container.id !== "container-desktop")
      .flatMap((container) =>
        container.itemRefs.map((itemRef) => ({
          entityType: itemRef.entityType,
          entityId: itemRef.entityId,
          parentContainerId: container.id,
        })),
      );

    expect(
      displayNodes.map((node) => ({
        entityType: node.entityType,
        entityId: node.entityId,
        parentContainerId: node.parentContainerId,
      })),
    ).toEqual(expect.arrayContaining(requiredMemberships));
  });
});
