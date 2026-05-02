import type {
  Certification,
  ContentContainer,
  DisplayNode,
  Education,
  Experience,
  Profile,
  Project,
  ResumeAsset,
  Skill,
} from "@/lib/content/schemas";
import {
  spatialDisplayMetaSchema,
  type DisplayMeta,
  type SpatialDisplayMeta,
} from "@/lib/display/types";

type DisplayAuditInput = {
  containers: ContentContainer[];
  displayNodes: DisplayNode[];
  projects: Project[];
  certifications: Certification[];
  resumeAssets: ResumeAsset[];
  skills: Skill[];
  profile: Profile;
  education: Education[];
  experience: Experience[];
};

type DisplayAuditNodeSpec = {
  label: string;
  entityType: DisplayNode["entityType"];
  entityId: string;
  parentContainerId: string;
  display: SpatialDisplayMeta;
};

export type DisplayCoverageSummary = {
  id: string;
  label: string;
  expected: number;
  mapped: number;
};

export type DisplayMetadataAudit = {
  coverage: DisplayCoverageSummary[];
  issues: string[];
};

const DISPLAY_CONTAINER_BLUEPRINT = [
  { id: "container-desktop", name: "Desktop", parentContainerId: null },
  { id: "container-projects", name: "Projects", parentContainerId: "container-desktop" },
  {
    id: "container-certifications",
    name: "Certifications",
    parentContainerId: "container-desktop",
  },
  { id: "container-resume", name: "Resume", parentContainerId: "container-desktop" },
  { id: "container-skills", name: "Skills", parentContainerId: "container-desktop" },
  { id: "container-about", name: "About Me", parentContainerId: "container-desktop" },
  { id: "container-contact", name: "Contact", parentContainerId: "container-desktop" },
] as const;

export function sortBySortOrder<T extends { sortOrder: number }>(items: T[]): T[] {
  return [...items].sort((left, right) => left.sortOrder - right.sortOrder);
}

export function formatDesktopMeta(display?: DisplayMeta): string {
  if (!display?.desktop) {
    return "n/a";
  }

  const { x, y, width, height, defaultWindowState } = display.desktop;
  return `x:${x ?? "-"} y:${y ?? "-"} w:${width ?? "-"} h:${height ?? "-"} state:${defaultWindowState ?? "-"}`;
}

export function formatScene3DMeta(display?: DisplayMeta): string {
  if (!display?.scene3d) {
    return "n/a";
  }

  const { x, y, z, rotation, scale } = display.scene3d;
  return `x:${x ?? "-"} y:${y ?? "-"} z:${z ?? "-"} rot:${rotation?.join(",") ?? "-"} scale:${scale ?? "-"}`;
}

export function formatOpenTarget(display?: DisplayMeta): string {
  if (!display) {
    return "n/a";
  }

  return display.route ?? display.externalUrl ?? "n/a";
}

export function requireSpatialDisplayMeta(display: DisplayMeta, label: string): SpatialDisplayMeta {
  const parsed = spatialDisplayMetaSchema.safeParse(display);

  if (!parsed.success) {
    const issueList = parsed.error.issues.map((issue) => issue.message).join("; ");
    throw new Error(`Display metadata is incomplete for ${label}: ${issueList}`);
  }

  return parsed.data;
}

function createEntityKey(entityType: DisplayNode["entityType"], entityId: string): string {
  return `${entityType}:${entityId}`;
}

function createEntitySource(
  entityType: DisplayNode["entityType"],
  entityId: string,
  label: string,
  display: DisplayMeta,
): [string, { label: string; display: DisplayMeta }] {
  return [createEntityKey(entityType, entityId), { label, display }];
}

function createNodeKey(spec: {
  entityType: DisplayNode["entityType"];
  entityId: string;
  parentContainerId: string;
}): string {
  return `${spec.parentContainerId}>${createEntityKey(spec.entityType, spec.entityId)}`;
}

function snapshotDisplay(display: SpatialDisplayMeta) {
  return {
    icon: display.icon,
    folder: display.folder,
    openMode: display.openMode,
    route: display.route ?? null,
    externalUrl: display.externalUrl ?? null,
    desktop: display.desktop,
    scene3d: display.scene3d,
  };
}

export function buildDisplayMetadataAudit({
  containers,
  displayNodes,
  projects,
  certifications,
  resumeAssets,
  skills,
  profile,
  education,
  experience,
}: DisplayAuditInput): DisplayMetadataAudit {
  const issues: string[] = [];
  const containerIds = containers.map((container) => container.id);
  const expectedContainerIds = DISPLAY_CONTAINER_BLUEPRINT.map((container) => container.id);

  if (JSON.stringify(containerIds) !== JSON.stringify(expectedContainerIds)) {
    issues.push(
      `Container order or membership drifted. Expected ${expectedContainerIds.join(", ")} but received ${containerIds.join(", ")}.`,
    );
  }

  const containerById = new Map(containers.map((container) => [container.id, container]));

  for (const blueprint of DISPLAY_CONTAINER_BLUEPRINT) {
    const container = containerById.get(blueprint.id);

    if (!container) {
      issues.push(`Missing required container ${blueprint.id}.`);
      continue;
    }

    if (container.name !== blueprint.name) {
      issues.push(
        `Container ${blueprint.id} should be named "${blueprint.name}" but is "${container.name}".`,
      );
    }

    if (container.parentContainerId !== blueprint.parentContainerId) {
      issues.push(
        `Container ${blueprint.id} should have parent ${blueprint.parentContainerId ?? "root"} but has ${container.parentContainerId ?? "root"}.`,
      );
    }
  }

  const entitySourceMap = new Map<
    string,
    { label: string; display: DisplayMeta }
  >([
    ...projects.map((project) =>
      createEntitySource("project", project.id, project.title, project.display as DisplayMeta),
    ),
    ...certifications.map((certification) =>
      createEntitySource(
        "certification",
        certification.id,
        certification.title,
        certification.display as DisplayMeta,
      ),
    ),
    ...resumeAssets.map((resumeAsset) =>
      createEntitySource(
        "resumeAsset",
        resumeAsset.id,
        resumeAsset.title,
        resumeAsset.display as DisplayMeta,
      ),
    ),
    ...skills.map((skill) =>
      createEntitySource("skill", skill.id, skill.name, skill.display as DisplayMeta),
    ),
    createEntitySource("profile", profile.id, profile.fullName, profile.display as DisplayMeta),
    ...education.map((record) =>
      createEntitySource(
        "education",
        record.id,
        record.institution,
        record.display as DisplayMeta,
      ),
    ),
    ...experience.map((record) =>
      createEntitySource("experience", record.id, record.role, record.display as DisplayMeta),
    ),
    ...containers.map((container) =>
      createEntitySource(
        "container",
        container.id,
        container.name,
        container.display as DisplayMeta,
      ),
    ),
  ]);

  const sectionNodeSpecs: DisplayAuditNodeSpec[] = containers
    .filter((container) => container.parentContainerId === "container-desktop")
    .map((container) => ({
      label: container.name,
      entityType: "container",
      entityId: container.id,
      parentContainerId: "container-desktop",
      display: requireSpatialDisplayMeta(container.display, container.id),
    }));

  const membershipNodeSpecs: DisplayAuditNodeSpec[] = containers
    .filter((container) => container.id !== "container-desktop")
    .flatMap((container) =>
      container.itemRefs.flatMap((itemRef) => {
        const source = entitySourceMap.get(createEntityKey(itemRef.entityType, itemRef.entityId));

        if (!source) {
          issues.push(
            `Container ${container.id} references missing ${itemRef.entityType}:${itemRef.entityId}.`,
          );
          return [];
        }

        return [
          {
            label: source.label,
            entityType: itemRef.entityType,
            entityId: itemRef.entityId,
            parentContainerId: container.id,
            display: requireSpatialDisplayMeta(
              source.display,
              `${itemRef.entityType}:${itemRef.entityId}`,
            ),
          },
        ];
      }),
    );

  const requiredNodeSpecs = [...sectionNodeSpecs, ...membershipNodeSpecs];
  const nodeMap = new Map<string, DisplayNode[]>();

  for (const node of displayNodes) {
    const key = createNodeKey(node);
    const siblings = nodeMap.get(key) ?? [];
    siblings.push(node);
    nodeMap.set(key, siblings);

    if (!containerById.has(node.parentContainerId)) {
      issues.push(
        `Display node ${node.id} points at missing parent container ${node.parentContainerId}.`,
      );
    }
  }

  for (const spec of requiredNodeSpecs) {
    const nodes = nodeMap.get(createNodeKey(spec)) ?? [];

    if (nodes.length === 0) {
      issues.push(
        `Missing display node for ${spec.entityType}:${spec.entityId} in ${spec.parentContainerId}.`,
      );
      continue;
    }

    if (nodes.length > 1) {
      issues.push(
        `Duplicate display nodes found for ${spec.entityType}:${spec.entityId} in ${spec.parentContainerId}.`,
      );
      continue;
    }

    const [node] = nodes;

    if (node.label !== spec.label) {
      issues.push(
        `Display node ${node.id} label "${node.label}" should match "${spec.label}".`,
      );
    }

    const nodeDisplay = requireSpatialDisplayMeta(node.display, `display node ${node.id}`);

    if (
      JSON.stringify(snapshotDisplay(nodeDisplay)) !== JSON.stringify(snapshotDisplay(spec.display))
    ) {
      issues.push(
        `Display node ${node.id} metadata drifted from ${spec.entityType}:${spec.entityId}.`,
      );
    }
  }

  const coverage: DisplayCoverageSummary[] = [
    {
      id: "desktop-sections",
      label: "Desktop sections",
      expected: sectionNodeSpecs.length,
      mapped: sectionNodeSpecs.filter((spec) => nodeMap.has(createNodeKey(spec))).length,
    },
    ...containers
      .filter((container) => container.id !== "container-desktop")
      .map((container) => ({
        id: container.id,
        label: container.name,
        expected: container.itemRefs.length,
        mapped: container.itemRefs.filter((itemRef) =>
          nodeMap.has(
            createNodeKey({
              entityType: itemRef.entityType,
              entityId: itemRef.entityId,
              parentContainerId: container.id,
            }),
          ),
        ).length,
      })),
  ];

  return { coverage, issues };
}

export function assertDisplayMetadataIntegrity(input: DisplayAuditInput): void {
  const audit = buildDisplayMetadataAudit(input);

  if (audit.issues.length > 0) {
    throw new Error(
      ["Display metadata audit failed:", ...audit.issues.map((issue) => `- ${issue}`)].join(
        "\n",
      ),
    );
  }
}

// TODO: Add adapters here for a fake desktop shell and a 3D scene renderer.
// The current V1 keeps this layer small so future UIs can consume the same content graph.
