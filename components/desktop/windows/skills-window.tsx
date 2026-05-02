"use client";

import { useState } from "react";
import type { Skill, SkillCategory } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { TerminalLabel } from "@/components/desktop/ui/terminal-label";

interface SkillsWindowProps {
  skillsByCategory: Record<SkillCategory, Skill[]>;
  theme: Theme;
}

export function SkillsWindow({ skillsByCategory, theme }: SkillsWindowProps) {
  const categories = Object.keys(skillsByCategory) as SkillCategory[];
  const [activeCategory, setActiveCategory] = useState<SkillCategory>(categories[0]);

  return (
    <div style={{ display: "flex", height: "100%", gap: 16 }}>
      {/* Category sidebar */}
      <div
        style={{
          width: 170,
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          borderRight: `1px solid ${theme.borderSubtle}`,
          paddingRight: 16,
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              textAlign: "left",
              padding: "7px 10px",
              borderRadius: 6,
              fontSize: 10,
              fontFamily: "var(--font-mono)",
              lineHeight: 1.4,
              background:
                activeCategory === cat ? "rgba(255,255,255,0.07)" : "transparent",
              color: activeCategory === cat ? theme.fgPrimary : theme.fgMuted,
              border: `1px solid ${activeCategory === cat ? theme.borderDim : "transparent"}`,
              cursor: "default",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skill list */}
      <div style={{ flex: 1, overflow: "auto" }}>
        <TerminalLabel color={theme.fgMuted}>{activeCategory}</TerminalLabel>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            marginTop: 8,
          }}
        >
          {(skillsByCategory[activeCategory] ?? []).map((skill) => (
            <div
              key={skill.id}
              style={{
                padding: "10px 12px",
                borderRadius: 8,
                border: `1px solid ${theme.borderSubtle}`,
                background: theme.bgSurface,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: theme.fgPrimary,
                    fontFamily: "var(--font-syne)",
                  }}
                >
                  {skill.name}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    color: theme.fgMuted,
                  }}
                >
                  {skill.proficiencyLabel}
                </span>
              </div>
              {skill.summary && (
                <p
                  style={{
                    margin: "6px 0 0",
                    fontSize: 11,
                    color: theme.fgSecondary,
                    lineHeight: 1.55,
                  }}
                >
                  {skill.summary}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
