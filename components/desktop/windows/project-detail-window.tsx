"use client";

import { useState } from "react";
import type { Project } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { StatusBadge } from "@/components/desktop/ui/status-badge";
import { AsciiDivider } from "@/components/desktop/ui/ascii-divider";
import { TerminalLabel } from "@/components/desktop/ui/terminal-label";

type Tab = "overview" | "process" | "outcomes";

interface ProjectDetailWindowProps {
  project: Project;
  theme: Theme;
  onClose: () => void;
}

export function ProjectDetailWindow({ project, theme, onClose: _onClose }: ProjectDetailWindowProps) {
  const [tab, setTab] = useState<Tab>("overview");

  function tabStyle(t: Tab): React.CSSProperties {
    const active = tab === t;
    return {
      padding: "5px 14px",
      borderRadius: 6,
      fontSize: 11,
      fontFamily: "var(--font-mono)",
      background: active ? "rgba(255,255,255,0.08)" : "transparent",
      color: active ? theme.fgPrimary : theme.fgMuted,
      border: `1px solid ${active ? theme.borderDim : "transparent"}`,
      cursor: "default",
    };
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        height: "100%",
      }}
    >
      {/* Header */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
            marginBottom: 8,
          }}
        >
          <h2
            style={{
              margin: 0,
              flex: 1,
              fontSize: 18,
              fontFamily: "var(--font-syne)",
              fontWeight: 700,
              color: theme.fgPrimary,
            }}
          >
            {project.title}
          </h2>
          <StatusBadge status={project.status} />
        </div>
        <p
          style={{
            margin: 0,
            fontSize: 12,
            color: theme.fgSecondary,
            lineHeight: 1.6,
          }}
        >
          {project.summary}
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4 }}>
        {(["overview", "process", "outcomes"] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)} style={tabStyle(t)}>
            {t}
          </button>
        ))}
      </div>

      <AsciiDivider color={theme.borderSubtle} />

      {/* Tab content */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {tab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <TerminalLabel color={theme.fgMuted}>Problem</TerminalLabel>
              <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary, lineHeight: 1.6 }}>
                {project.problem}
              </p>
            </div>
            <div>
              <TerminalLabel color={theme.fgMuted}>Role</TerminalLabel>
              <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary, lineHeight: 1.6 }}>
                {project.role}
              </p>
            </div>
            {project.tools.length > 0 && (
              <div>
                <TerminalLabel color={theme.fgMuted}>Tools</TerminalLabel>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      style={{
                        fontSize: 11,
                        padding: "3px 8px",
                        borderRadius: 5,
                        background: "rgba(255,255,255,0.06)",
                        color: theme.fgSecondary,
                        border: `1px solid ${theme.borderSubtle}`,
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {project.skillsDemonstrated.length > 0 && (
              <div>
                <TerminalLabel color={theme.fgMuted}>Skills demonstrated</TerminalLabel>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {project.skillsDemonstrated.map((s) => (
                    <span
                      key={s}
                      style={{
                        fontSize: 11,
                        padding: "3px 8px",
                        borderRadius: 5,
                        background: "rgba(255,255,255,0.04)",
                        color: theme.fgMuted,
                        border: `1px solid ${theme.borderSubtle}`,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "process" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {project.processSteps.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 10 }}>
                <span
                  style={{
                    color: theme.fgMuted,
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    flexShrink: 0,
                    marginTop: 1,
                    minWidth: 20,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p
                  style={{
                    margin: 0,
                    fontSize: 12,
                    color: theme.fgSecondary,
                    lineHeight: 1.6,
                  }}
                >
                  {step}
                </p>
              </div>
            ))}
          </div>
        )}

        {tab === "outcomes" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {project.outcomes.length > 0 && (
              <div>
                <TerminalLabel color={theme.fgMuted}>Outcomes</TerminalLabel>
                {project.outcomes.map((o, i) => (
                  <div key={i} style={{ display: "flex", gap: 9, marginBottom: 7 }}>
                    <span
                      style={{
                        color: theme.fgMuted,
                        fontSize: 11,
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      ·
                    </span>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 12,
                        color: theme.fgSecondary,
                        lineHeight: 1.6,
                      }}
                    >
                      {o}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {project.reflections.length > 0 && (
              <div>
                <TerminalLabel color={theme.fgMuted}>Reflections</TerminalLabel>
                {project.reflections.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 9, marginBottom: 7 }}>
                    <span
                      style={{
                        color: theme.fgMuted,
                        fontSize: 11,
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      ·
                    </span>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 12,
                        color: theme.fgSecondary,
                        lineHeight: 1.6,
                        fontStyle: "italic",
                      }}
                    >
                      {r}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
