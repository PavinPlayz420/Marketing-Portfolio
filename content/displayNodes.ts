import { certifications } from "@/content/certifications";
import { containers } from "@/content/containers";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { resumeAssets } from "@/content/resumeAssets";
import { skills } from "@/content/skills";
import { requireSpatialDisplayMeta } from "@/lib/display/helpers";
import type { DisplayMeta } from "@/lib/display/types";

function createEntityKey(entityType: string, entityId: string): string {
  return `${entityType}:${entityId}`;
}

function createItemSource(
  entityType: string,
  entityId: string,
  label: string,
  display: DisplayMeta,
): [string, { label: string; display: DisplayMeta }] {
  return [createEntityKey(entityType, entityId), { label, display }];
}

const itemSources = new Map<string, { label: string; display: DisplayMeta }>([
  ...projects.map((project) =>
    createItemSource("project", project.id, project.title, project.display as DisplayMeta),
  ),
  ...certifications.map((certification) =>
    createItemSource(
      "certification",
      certification.id,
      certification.title,
      certification.display as DisplayMeta,
    ),
  ),
  ...resumeAssets.map((resumeAsset) =>
    createItemSource(
      "resumeAsset",
      resumeAsset.id,
      resumeAsset.title,
      resumeAsset.display as DisplayMeta,
    ),
  ),
  ...skills.map((skill) =>
    createItemSource("skill", skill.id, skill.name, skill.display as DisplayMeta),
  ),
  createItemSource("profile", profile.id, profile.fullName, profile.display as DisplayMeta),
  ...education.map((record) =>
    createItemSource(
      "education",
      record.id,
      record.institution,
      record.display as DisplayMeta,
    ),
  ),
  ...experience.map((record) =>
    createItemSource("experience", record.id, record.role, record.display as DisplayMeta),
  ),
]);

const sectionNodes = containers
  .filter((container) => container.parentContainerId === "container-desktop")
  .map((container) => ({
    id: `node-${container.slug}-folder`,
    label: container.name,
    entityType: "container" as const,
    entityId: container.id,
    parentContainerId: "container-desktop",
    display: requireSpatialDisplayMeta(container.display as DisplayMeta, container.id),
  }));

const membershipNodes = containers
  .filter((container) => container.id !== "container-desktop")
  .flatMap((container) =>
    container.itemRefs.map((itemRef) => {
      const source = itemSources.get(createEntityKey(itemRef.entityType, itemRef.entityId));

      if (!source) {
        throw new Error(
          `Display node source is missing for ${itemRef.entityType}:${itemRef.entityId}.`,
        );
      }

      return {
        id: `node-${itemRef.entityType}-${itemRef.entityId}`,
        label: source.label,
        entityType: itemRef.entityType,
        entityId: itemRef.entityId,
        parentContainerId: container.id,
        display: requireSpatialDisplayMeta(
          source.display,
          `${itemRef.entityType}:${itemRef.entityId}`,
        ),
      };
    }),
  );

export const displayNodes = [...sectionNodes, ...membershipNodes];
