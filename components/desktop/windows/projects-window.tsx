"use client";

import { useState } from "react";
import type { Project } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { StatusBadge } from "@/components/desktop/ui/status-badge";
import { TerminalLabel } from "@/components/desktop/ui/terminal-label";

interface ProjectsWindowProps {
  projects: Project[];
  theme: Theme;
  onOpenProject: (id: string) => void;
}

export function ProjectsWindow({ projects, theme, onOpenProject }: ProjectsWindowProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <TerminalLabel color={theme.fgMuted}>{projects.length} projects</TerminalLabel>

      {projects.map((project) => (
        <button
          key={project.id}
          onClick={() => onOpenProject(project.id)}
          onMouseEnter={() => setHovered(project.id)}
          onMouseLeave={() => setHovered(null)}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            padding: "12px 14px",
            borderRadius: 8,
            textAlign: "left",
            background: hovered === project.id ? theme.bgHover : "transparent",
            border: `1px solid ${hovered === project.id ? theme.borderDim : "transparent"}`,
            cursor: "default",
            color: "inherit",
            width: "100%",
            transition: "background 0.12s",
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
              {project.title}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 12,
              color: theme.fgSecondary,
              lineHeight: 1.55,
            }}
          >
            {project.summary}
          </p>

          {project.tags.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 10,
                    padding: "2px 6px",
                    borderRadius: 4,
                    background: "rgba(255,255,255,0.06)",
                    color: theme.fgMuted,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
