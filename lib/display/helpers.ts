import type { DisplayMeta } from "@/lib/display/types";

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

// TODO: Add adapters here for a fake desktop shell and a 3D scene renderer.
// The current V1 keeps this layer small so future UIs can consume the same content graph.
