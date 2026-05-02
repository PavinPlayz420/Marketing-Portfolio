"use client";

import type { ResolvedDisplayGraphContainer } from "@/lib/content";
import { SHADOW } from "@/components/desktop/tokens";
import type { Theme } from "@/components/desktop/tokens";

interface DesktopIconProps {
  container: ResolvedDisplayGraphContainer;
  theme: Theme;
  isOpen: boolean;
  onOpen: (id: string) => void;
}

export function DesktopIcon({ container, theme, isOpen, onOpen }: DesktopIconProps) {
  const accent = container.display.accentColor ?? "#0ea5e9";
  const { x, y } = container.display.desktop;

  return (
    <button
      onClick={() => onOpen(container.id)}
      title={container.description}
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 72,
        height: 80,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        background: "none",
        border: "none",
        cursor: "default",
        padding: 4,
        borderRadius: 8,
        outline: isOpen ? `1.5px solid ${accent}` : "none",
        outlineOffset: 2,
        userSelect: "none",
      }}
    >
      {/* Folder tile */}
      <div
        style={{
          width: 48,
          height: 40,
          background: `linear-gradient(135deg, ${accent}22 0%, ${accent}44 100%)`,
          border: `1px solid ${accent}55`,
          borderRadius: 8,
          boxShadow: isOpen ? `0 0 16px ${accent}44` : SHADOW.icon,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          flexShrink: 0,
        }}
      >
        {/* Folder tab */}
        <div
          style={{
            position: "absolute",
            top: -5,
            left: 6,
            width: 16,
            height: 6,
            background: accent,
            borderRadius: "3px 3px 0 0",
            opacity: 0.7,
          }}
        />
        <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
          <rect x="0" y="0" width="22" height="16" rx="3" fill={accent} fillOpacity="0.45" />
          <rect x="0" y="0" width="22" height="16" rx="3" stroke={accent} strokeOpacity="0.7" strokeWidth="1" />
        </svg>
      </div>
      {/* Label */}
      <span
        style={{
          fontSize: 10,
          fontFamily: "var(--font-mono)",
          color: theme.fgSecondary,
          textAlign: "center",
          lineHeight: 1.3,
          maxWidth: 70,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          textShadow: "0 1px 4px rgba(0,0,0,0.8)",
        }}
      >
        {container.name}
      </span>
    </button>
  );
}
