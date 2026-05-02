"use client";

import type { ResolvedDisplayGraph } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { DesktopIcon } from "@/components/desktop/desktop-icon";

interface DesktopIconGridProps {
  displayGraph: ResolvedDisplayGraph;
  openWindowIds: Set<string>;
  theme: Theme;
  onOpen: (id: string) => void;
}

export function DesktopIconGrid({
  displayGraph,
  openWindowIds,
  theme,
  onOpen,
}: DesktopIconGridProps) {
  const desktopContainers = displayGraph.containers.filter(
    (c) => c.parentContainerId === "container-desktop",
  );

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {desktopContainers.map((container) => (
        <div key={container.id} style={{ pointerEvents: "auto" }}>
          <DesktopIcon
            container={container}
            theme={theme}
            isOpen={openWindowIds.has(container.id)}
            onOpen={onOpen}
          />
        </div>
      ))}
    </div>
  );
}
