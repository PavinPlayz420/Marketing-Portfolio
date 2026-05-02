"use client";

import type { AccentKey, Theme } from "@/components/desktop/tokens";
import { ACCENT_PRESETS, TASKBAR_H } from "@/components/desktop/tokens";

interface QuickActionsProps {
  theme: Theme;
  accentKey: AccentKey;
  mode: "dark" | "light";
  recruiterEmail: string;
  onAccentChange: (key: AccentKey) => void;
  onModeToggle: () => void;
}

export function QuickActions({
  theme,
  accentKey,
  mode,
  recruiterEmail,
  onAccentChange,
  onModeToggle,
}: QuickActionsProps) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: TASKBAR_H + 12,
        right: 16,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 10,
        zIndex: 490,
      }}
    >
      {/* Recruiter CTA */}
      <a
        href={`mailto:${recruiterEmail}`}
        style={{
          padding: "7px 16px",
          borderRadius: 8,
          background: "rgba(var(--accent-rgb),0.15)",
          border: "1px solid rgba(var(--accent-rgb),0.35)",
          color: "var(--accent)",
          fontSize: 12,
          fontFamily: "var(--font-mono)",
          textDecoration: "none",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          whiteSpace: "nowrap",
        }}
      >
        hire me ↗
      </a>

      {/* Accent picker */}
      <div style={{ display: "flex", gap: 6 }}>
        {(Object.keys(ACCENT_PRESETS) as AccentKey[]).map((key) => (
          <button
            key={key}
            onClick={() => onAccentChange(key)}
            title={key}
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: ACCENT_PRESETS[key].hex,
              border: `2px solid ${accentKey === key ? "#fff" : "transparent"}`,
              padding: 0,
              cursor: "default",
              boxShadow:
                accentKey === key ? `0 0 8px ${ACCENT_PRESETS[key].hex}` : "none",
            }}
            aria-label={`Set accent to ${key}`}
          />
        ))}
      </div>

      {/* Mode toggle */}
      <button
        onClick={onModeToggle}
        style={{
          padding: "4px 10px",
          borderRadius: 6,
          background: "rgba(255,255,255,0.05)",
          border: `1px solid ${theme.borderDim}`,
          color: theme.fgMuted,
          fontSize: 10,
          fontFamily: "var(--font-mono)",
          cursor: "default",
        }}
      >
        {mode === "dark" ? "☀ light" : "◗ dark"}
      </button>
    </div>
  );
}
