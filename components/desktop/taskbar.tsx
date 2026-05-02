"use client";

import type { OpenWindow } from "@/components/desktop/desktop-window";
import { TASKBAR_H } from "@/components/desktop/tokens";
import type { Theme } from "@/components/desktop/tokens";

const WINDOW_LABELS: Record<string, string> = {
  "container-projects": "Projects",
  "container-certifications": "Certs",
  "container-skills": "Skills",
  "container-about": "About",
  "container-resume": "Resume",
  "container-contact": "Contact",
  "window-project-detail": "Project",
};

interface TaskbarProps {
  openWindows: OpenWindow[];
  activeWindowId: string | null;
  theme: Theme;
  onFocus: (id: string) => void;
  onClose: (id: string) => void;
}

export function Taskbar({
  openWindows,
  activeWindowId,
  theme,
  onFocus,
  onClose,
}: TaskbarProps) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: TASKBAR_H,
        display: "flex",
        alignItems: "center",
        padding: "0 12px",
        gap: 6,
        background: theme.bgSurface,
        borderTop: `1px solid ${theme.borderSubtle}`,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        zIndex: 500,
      }}
    >
      {openWindows.map((win) => {
        const isActive = win.id === activeWindowId;
        return (
          <button
            key={win.id}
            onMouseDown={() => onFocus(win.id)}
            onContextMenu={(e) => {
              e.preventDefault();
              onClose(win.id);
            }}
            title="Right-click to close"
            style={{
              padding: "4px 12px",
              borderRadius: 6,
              background: isActive
                ? "rgba(255,255,255,0.10)"
                : "rgba(255,255,255,0.04)",
              border: `1px solid ${isActive ? theme.borderMid : theme.borderSubtle}`,
              color: isActive ? theme.fgPrimary : theme.fgMuted,
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              cursor: "default",
              opacity: win.isMinimized ? 0.5 : 1,
              transition: "background 0.12s",
            }}
          >
            {WINDOW_LABELS[win.id] ?? win.id}
            {win.isMinimized && " ·"}
          </button>
        );
      })}
    </div>
  );
}
