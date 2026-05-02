"use client";

import type { ResolvedDisplayGraph } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { SYSBAR_H, TASKBAR_H } from "@/components/desktop/tokens";

interface MobileGridProps {
  displayGraph: ResolvedDisplayGraph;
  theme: Theme;
  onOpen: (id: string) => void;
}

export function MobileGrid({ displayGraph, theme, onOpen }: MobileGridProps) {
  const containers = displayGraph.containers.filter(
    (c) => c.parentContainerId === "container-desktop",
  );

  return (
    <div
      style={{
        position: "absolute",
        top: SYSBAR_H,
        bottom: TASKBAR_H,
        left: 0,
        right: 0,
        overflowY: "auto",
        padding: 16,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 12,
        alignContent: "start",
      }}
    >
      {containers.map((container) => {
        const accent = container.display.accentColor ?? "#0ea5e9";
        return (
          <button
            key={container.id}
            onClick={() => onOpen(container.id)}
            style={{
              padding: "16px",
              borderRadius: 12,
              textAlign: "left",
              background: `linear-gradient(135deg, ${accent}18 0%, ${accent}30 100%)`,
              border: `1px solid ${accent}44`,
              cursor: "default",
              color: "inherit",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {/* Folder tile */}
            <div
              style={{
                width: 36,
                height: 30,
                borderRadius: 8,
                background: `${accent}33`,
                border: `1px solid ${accent}55`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -4,
                  left: 5,
                  width: 12,
                  height: 4,
                  background: accent,
                  borderRadius: "2px 2px 0 0",
                  opacity: 0.7,
                }}
              />
              <svg width="16" height="12" viewBox="0 0 22 16" fill="none" aria-hidden="true">
                <rect x="0" y="0" width="22" height="16" rx="3" fill={accent} fillOpacity="0.5" />
              </svg>
            </div>

            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: theme.fgPrimary,
                fontFamily: "var(--font-syne)",
              }}
            >
              {container.name}
            </span>
            <span
              style={{
                fontSize: 11,
                color: theme.fgSecondary,
                lineHeight: 1.4,
              }}
            >
              {container.description.length > 60
                ? container.description.slice(0, 58) + "…"
                : container.description}
            </span>
          </button>
        );
      })}
    </div>
  );
}
