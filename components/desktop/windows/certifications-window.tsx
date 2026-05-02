"use client";

import { useState } from "react";
import type { Certification } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { StatusBadge } from "@/components/desktop/ui/status-badge";
import { TerminalLabel } from "@/components/desktop/ui/terminal-label";

interface CertificationsWindowProps {
  certifications: Certification[];
  theme: Theme;
}

type FilterValue = Certification["status"] | "all";

export function CertificationsWindow({ certifications, theme }: CertificationsWindowProps) {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered =
    filter === "all" ? certifications : certifications.filter((c) => c.status === filter);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 4 }}>
        {(["all", "completed", "in-progress", "planned"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "4px 10px",
              borderRadius: 5,
              fontSize: 10,
              fontFamily: "var(--font-mono)",
              background: filter === f ? "rgba(255,255,255,0.08)" : "transparent",
              color: filter === f ? theme.fgPrimary : theme.fgMuted,
              border: `1px solid ${filter === f ? theme.borderDim : "transparent"}`,
              cursor: "default",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <TerminalLabel color={theme.fgMuted}>{filtered.length} certifications</TerminalLabel>

      {filtered.map((cert) => (
        <div
          key={cert.id}
          style={{
            padding: "12px 14px",
            borderRadius: 8,
            border: `1px solid ${theme.borderSubtle}`,
            background: theme.bgSurface,
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                flex: 1,
                fontSize: 13,
                fontWeight: 600,
                color: theme.fgPrimary,
                fontFamily: "var(--font-syne)",
              }}
            >
              {cert.title}
            </span>
            <StatusBadge status={cert.status} />
          </div>

          <span
            style={{
              fontSize: 11,
              color: theme.fgSecondary,
              fontFamily: "var(--font-mono)",
            }}
          >
            {cert.issuer}
            {cert.issueDate ? ` · ${cert.issueDate}` : ""}
          </span>

          {cert.skills.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {cert.skills.slice(0, 5).map((s) => (
                <span
                  key={s}
                  style={{
                    fontSize: 10,
                    padding: "2px 6px",
                    borderRadius: 4,
                    background: "rgba(255,255,255,0.05)",
                    color: theme.fgMuted,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          )}

          {cert.verificationUrl && (
            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                alignSelf: "flex-start",
                fontSize: 10,
                color: "var(--accent)",
                fontFamily: "var(--font-mono)",
                textDecoration: "none",
              }}
            >
              verify ↗
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
