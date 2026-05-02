"use client";

import type { Education, Experience, Profile } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { AsciiDivider } from "@/components/desktop/ui/ascii-divider";
import { StatusBadge } from "@/components/desktop/ui/status-badge";
import { TerminalLabel } from "@/components/desktop/ui/terminal-label";

interface AboutWindowProps {
  profile: Profile;
  education: Education[];
  experience: Experience[];
  theme: Theme;
}

export function AboutWindow({ profile, education, experience, theme }: AboutWindowProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Profile header */}
      <div>
        <h2
          style={{
            margin: "0 0 4px",
            fontSize: 22,
            fontFamily: "var(--font-syne)",
            fontWeight: 800,
            color: theme.fgPrimary,
          }}
        >
          {profile.fullName}
        </h2>
        <p
          style={{
            margin: "0 0 10px",
            fontSize: 13,
            color: "var(--accent)",
            fontFamily: "var(--font-mono)",
          }}
        >
          {profile.headline}
        </p>
        <p
          style={{
            margin: 0,
            fontSize: 12,
            color: theme.fgSecondary,
            lineHeight: 1.65,
            maxWidth: 560,
          }}
        >
          {profile.summary}
        </p>
      </div>

      {/* Quick facts */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        <div>
          <TerminalLabel color={theme.fgMuted}>Location</TerminalLabel>
          <span style={{ fontSize: 12, color: theme.fgSecondary }}>{profile.location}</span>
        </div>
        <div>
          <TerminalLabel color={theme.fgMuted}>Availability</TerminalLabel>
          <span style={{ fontSize: 12, color: theme.fgSecondary }}>{profile.availability}</span>
        </div>
        <div>
          <TerminalLabel color={theme.fgMuted}>Languages</TerminalLabel>
          <span style={{ fontSize: 12, color: theme.fgSecondary }}>
            {profile.languages.join(", ")}
          </span>
        </div>
      </div>

      <AsciiDivider label="education" color={theme.borderSubtle} />

      {education.map((edu) => (
        <div key={edu.id} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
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
              {edu.institution}
            </span>
            <StatusBadge status={edu.status} />
          </div>
          <span
            style={{
              fontSize: 11,
              color: theme.fgSecondary,
              fontFamily: "var(--font-mono)",
            }}
          >
            {edu.qualification} in {edu.fieldOfStudy} · {edu.startDate}–{edu.endDate}
          </span>
          {edu.summary && (
            <p
              style={{
                margin: "2px 0 0",
                fontSize: 11,
                color: theme.fgSecondary,
                lineHeight: 1.55,
              }}
            >
              {edu.summary}
            </p>
          )}
          {edu.relevantCoursework.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 4,
                marginTop: 4,
              }}
            >
              {edu.relevantCoursework.map((c) => (
                <span
                  key={c}
                  style={{
                    fontSize: 10,
                    padding: "2px 6px",
                    borderRadius: 4,
                    background: "rgba(255,255,255,0.05)",
                    color: theme.fgMuted,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}

      <AsciiDivider label="experience" color={theme.borderSubtle} />

      {experience.map((exp) => (
        <div key={exp.id} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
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
              {exp.role}
            </span>
            <StatusBadge status={exp.status} />
          </div>
          <span
            style={{
              fontSize: 11,
              color: theme.fgSecondary,
              fontFamily: "var(--font-mono)",
            }}
          >
            {exp.company} · {exp.location} · {exp.startDate}–
            {exp.endDate ?? "present"}
          </span>
          {exp.summary && (
            <p
              style={{
                margin: "4px 0 0",
                fontSize: 12,
                color: theme.fgSecondary,
                lineHeight: 1.6,
              }}
            >
              {exp.summary}
            </p>
          )}
          {exp.bulletPoints.length > 0 && (
            <ul
              style={{
                margin: "6px 0 0",
                paddingLeft: 18,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              {exp.bulletPoints.map((bp, i) => (
                <li
                  key={i}
                  style={{
                    fontSize: 12,
                    color: theme.fgSecondary,
                    lineHeight: 1.55,
                  }}
                >
                  {bp}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {profile.socialLinks.length > 0 && (
        <>
          <AsciiDivider label="links" color={theme.borderSubtle} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {profile.socialLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 11,
                  padding: "5px 12px",
                  borderRadius: 6,
                  border: `1px solid ${theme.borderDim}`,
                  color: "var(--accent)",
                  fontFamily: "var(--font-mono)",
                  textDecoration: "none",
                }}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
