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
  displayMetaSchema,
  spatialDisplayMetaSchema,
  type DesktopMeta,
  type DefaultWindowState,
  type DisplayMeta,
  type OpenMode,
  type Scene3DMeta,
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
  display: SpatialDisplayMeta | null;
};

type DisplayEntitySource = {
  label: string;
  display: DisplayMeta;
};

type DisplayableRecord = {
  id: string;
  label: string;
  display: DisplayMeta;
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

export type NormalizedDesktopMeta = {
  x: number | null;
  y: number | null;
  width: number | null;
  height: number | null;
  defaultWindowState: DefaultWindowState | null;
};

export type NormalizedScene3DMeta = {
  x: number | null;
  y: number | null;
  z: number | null;
  rotation: [number, number, number] | null;
  scale: number | null;
};

export type ResolvedDisplayGraphNode = {
  id: string;
  displayNodeId: string;
  label: string;
  title: string;
  entityType: DisplayNode["entityType"];
  entityId: string;
  parentContainerId: string;
  parentContainerName: string;
  route: string | null;
  externalUrl: string | null;
  openMode: OpenMode | null;
  icon: string | null;
  accentColor: string | null;
  folder: string | null;
  desktop: NormalizedDesktopMeta;
  scene3d: NormalizedScene3DMeta;
  warnings: string[];
};

export type ResolvedDisplayGraphContainer = ContentContainer & {
  children: ResolvedDisplayGraphNode[];
  warnings: string[];
};

export type ResolvedDisplayGraph = {
  containers: ResolvedDisplayGraphContainer[];
  nodes: ResolvedDisplayGraphNode[];
  warnings: string[];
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

/**
 * Fake-desktop / 3D open-mode strategy:
 * - Root and top-level navigation containers use `folder`.
 * - Projects use `window` and keep their canonical project page route.
 * - Certifications use `modal` and point back to `/certifications`.
 * - Resume assets use `download` and point to the file asset route.
 * - About/profile/education/experience/skills use `window` and point to `/about`.
 */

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

export function getDesktopReadinessWarnings(display: DisplayMeta | undefined, label: string): string[] {
  const warnings: string[] = [];

  if (!display?.icon) {
    warnings.push(`${label} is missing display.icon.`);
  }

  if (!display?.folder) {
    warnings.push(`${label} is missing display.folder.`);
  }

  if (!display?.openMode) {
    warnings.push(`${label} is missing display.openMode.`);
  }

  if (typeof display?.desktop?.x !== "number") {
    warnings.push(`${label} is missing display.desktop.x.`);
  }

  if (typeof display?.desktop?.y !== "number") {
    warnings.push(`${label} is missing display.desktop.y.`);
  }

  if (typeof display?.scene3d?.x !== "number") {
    warnings.push(`${label} is missing display.scene3d.x.`);
  }

  if (typeof display?.scene3d?.y !== "number") {
    warnings.push(`${label} is missing display.scene3d.y.`);
  }

  if (typeof display?.scene3d?.z !== "number") {
    warnings.push(`${label} is missing display.scene3d.z.`);
  }

  return warnings;
}

export function getDisplayMetadataWarnings(display: DisplayMeta | undefined, label: string): string[] {
  const warnings = [...getDesktopReadinessWarnings(display, label)];

  if (!display?.accentColor) {
    warnings.push(`${label} is missing display.accentColor.`);
  }

  const parsed = displayMetaSchema.safeParse(display ?? {});

  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      warnings.push(`${label}: ${issue.message}`);
    }
  }

  return warnings;
}

function createEntityKey(entityType: DisplayNode["entityType"], entityId: string): string {
  return `${entityType}:${entityId}`;
}

function createEntitySource(
  entityType: DisplayNode["entityType"],
  entityId: string,
  label: string,
  display: DisplayMeta,
): [string, DisplayEntitySource] {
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
    accentColor: display.accentColor,
    folder: display.folder,
    openMode: display.openMode,
    route: display.route ?? null,
    externalUrl: display.externalUrl ?? null,
    desktop: display.desktop,
    scene3d: display.scene3d,
  };
}

function collectDisplayableRecords(input: DisplayAuditInput): DisplayableRecord[] {
  return [
    ...input.containers.map((container) => ({
      id: container.id,
      label: container.name,
      display: container.display,
    })),
    ...input.projects.map((project) => ({
      id: project.id,
      label: project.title,
      display: project.display,
    })),
    ...input.certifications.map((certification) => ({
      id: certification.id,
      label: certification.title,
      display: certification.display,
    })),
    ...input.resumeAssets.map((resumeAsset) => ({
      id: resumeAsset.id,
      label: resumeAsset.title,
      display: resumeAsset.display,
    })),
    ...input.skills.map((skill) => ({
      id: skill.id,
      label: skill.name,
      display: skill.display,
    })),
    {
      id: input.profile.id,
      label: input.profile.fullName,
      display: input.profile.display,
    },
    ...input.education.map((record) => ({
      id: record.id,
      label: record.institution,
      display: record.display,
    })),
    ...input.experience.map((record) => ({
      id: record.id,
      label: record.role,
      display: record.display,
    })),
  ];
}

function buildEntitySourceMap(input: DisplayAuditInput): Map<string, DisplayEntitySource> {
  return new Map<string, DisplayEntitySource>([
    ...input.projects.map((project) =>
      createEntitySource("project", project.id, project.title, project.display as DisplayMeta),
    ),
    ...input.certifications.map((certification) =>
      createEntitySource(
        "certification",
        certification.id,
        certification.title,
        certification.display as DisplayMeta,
      ),
    ),
    ...input.resumeAssets.map((resumeAsset) =>
      createEntitySource(
        "resumeAsset",
        resumeAsset.id,
        resumeAsset.title,
        resumeAsset.display as DisplayMeta,
      ),
    ),
    ...input.skills.map((skill) =>
      createEntitySource("skill", skill.id, skill.name, skill.display as DisplayMeta),
    ),
    createEntitySource(
      "profile",
      input.profile.id,
      input.profile.fullName,
      input.profile.display as DisplayMeta,
    ),
    ...input.education.map((record) =>
      createEntitySource(
        "education",
        record.id,
        record.institution,
        record.display as DisplayMeta,
      ),
    ),
    ...input.experience.map((record) =>
      createEntitySource("experience", record.id, record.role, record.display as DisplayMeta),
    ),
    ...input.containers.map((container) =>
      createEntitySource(
        "container",
        container.id,
        container.name,
        container.display as DisplayMeta,
      ),
    ),
  ]);
}

function getSpatialDisplayMeta(
  display: DisplayMeta,
  label: string,
  issues: string[],
): SpatialDisplayMeta | null {
  const parsed = spatialDisplayMetaSchema.safeParse(display);

  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      issues.push(`${label}: ${issue.message}`);
    }
    return null;
  }

  return parsed.data;
}

function normalizeDesktopMeta(desktop?: DesktopMeta): NormalizedDesktopMeta {
  return {
    x: typeof desktop?.x === "number" ? desktop.x : null,
    y: typeof desktop?.y === "number" ? desktop.y : null,
    width: typeof desktop?.width === "number" ? desktop.width : null,
    height: typeof desktop?.height === "number" ? desktop.height : null,
    defaultWindowState: desktop?.defaultWindowState ?? null,
  };
}

function normalizeScene3DMeta(scene3d?: Scene3DMeta): NormalizedScene3DMeta {
  return {
    x: typeof scene3d?.x === "number" ? scene3d.x : null,
    y: typeof scene3d?.y === "number" ? scene3d.y : null,
    z: typeof scene3d?.z === "number" ? scene3d.z : null,
    rotation: scene3d?.rotation ?? null,
    scale: typeof scene3d?.scale === "number" ? scene3d.scale : null,
  };
}

export function buildResolvedDisplayGraph(input: DisplayAuditInput): ResolvedDisplayGraph {
  const entitySourceMap = buildEntitySourceMap(input);
  const containerById = new Map(input.containers.map((container) => [container.id, container]));

  const nodes = input.displayNodes.map<ResolvedDisplayGraphNode>((node) => {
    const source = entitySourceMap.get(createEntityKey(node.entityType, node.entityId));
    const warnings = [
      ...(source
        ? []
        : [`Display node ${node.id} references missing ${node.entityType}:${node.entityId}.`]),
      ...getDisplayMetadataWarnings(node.display, `Display node ${node.id}`),
    ];

    return {
      id: node.id,
      displayNodeId: node.id,
      label: node.label,
      title: source?.label ?? node.label,
      entityType: node.entityType,
      entityId: node.entityId,
      parentContainerId: node.parentContainerId,
      parentContainerName: containerById.get(node.parentContainerId)?.name ?? node.parentContainerId,
      route: node.display.route ?? null,
      externalUrl: node.display.externalUrl ?? null,
      openMode: node.display.openMode ?? null,
      icon: node.display.icon ?? null,
      accentColor: node.display.accentColor ?? null,
      folder: node.display.folder ?? null,
      desktop: normalizeDesktopMeta(node.display.desktop),
      scene3d: normalizeScene3DMeta(node.display.scene3d),
      warnings,
    };
  });

  const containers = input.containers.map<ResolvedDisplayGraphContainer>((container) => ({
    ...container,
    children: nodes.filter((node) => node.parentContainerId === container.id),
    warnings: getDisplayMetadataWarnings(container.display, `Container ${container.id}`),
  }));

  return {
    containers,
    nodes,
    warnings: [...containers.flatMap((container) => container.warnings), ...nodes.flatMap((node) => node.warnings)],
  };
}

export function buildDisplayMetadataAudit(input: DisplayAuditInput): DisplayMetadataAudit {
  const issues: string[] = [];
  const containerIds = input.containers.map((container) => container.id);
  const expectedContainerIds = DISPLAY_CONTAINER_BLUEPRINT.map((container) => container.id);

  if (JSON.stringify(containerIds) !== JSON.stringify(expectedContainerIds)) {
    issues.push(
      `Container order or membership drifted. Expected ${expectedContainerIds.join(", ")} but received ${containerIds.join(", ")}.`,
    );
  }

  for (const record of collectDisplayableRecords(input)) {
    issues.push(...getDisplayMetadataWarnings(record.display, record.id));
  }

  const containerById = new Map(input.containers.map((container) => [container.id, container]));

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

  const entitySourceMap = buildEntitySourceMap(input);

  const sectionNodeSpecs: DisplayAuditNodeSpec[] = input.containers
    .filter((container) => container.parentContainerId === "container-desktop")
    .map((container) => ({
      label: container.name,
      entityType: "container",
      entityId: container.id,
      parentContainerId: "container-desktop",
      display: getSpatialDisplayMeta(container.display, container.id, issues),
    }));

  const membershipNodeSpecs: DisplayAuditNodeSpec[] = input.containers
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
            display: getSpatialDisplayMeta(
              source.display,
              `${itemRef.entityType}:${itemRef.entityId}`,
              issues,
            ),
          },
        ];
      }),
    );

  const requiredNodeSpecs = [...sectionNodeSpecs, ...membershipNodeSpecs];
  const nodeMap = new Map<string, DisplayNode[]>();

  for (const node of input.displayNodes) {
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

    const nodeDisplay = getSpatialDisplayMeta(node.display, `display node ${node.id}`, issues);

    if (nodeDisplay && spec.display) {
      if (
        JSON.stringify(snapshotDisplay(nodeDisplay)) !== JSON.stringify(snapshotDisplay(spec.display))
      ) {
        issues.push(
          `Display node ${node.id} metadata drifted from ${spec.entityType}:${spec.entityId}.`,
        );
      }
    }
  }

  const coverage: DisplayCoverageSummary[] = [
    {
      id: "desktop-sections",
      label: "Desktop sections",
      expected: sectionNodeSpecs.length,
      mapped: sectionNodeSpecs.filter((spec) => nodeMap.has(createNodeKey(spec))).length,
    },
    ...input.containers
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
