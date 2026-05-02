"use client";

import type { ResumeAsset } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { TerminalLabel } from "@/components/desktop/ui/terminal-label";

interface ResumeWindowProps {
  resumeAssets: ResumeAsset[];
  theme: Theme;
}

export function ResumeWindow({ resumeAssets, theme }: ResumeWindowProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <TerminalLabel color={theme.fgMuted}>resume assets</TerminalLabel>

      {resumeAssets.map((asset) => (
        <div
          key={asset.id}
          style={{
            padding: "16px",
            borderRadius: 10,
            border: `1px solid ${theme.borderSubtle}`,
            background: theme.bgSurface,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: theme.fgPrimary,
                fontFamily: "var(--font-syne)",
              }}
            >
              {asset.title}
            </div>
            <div
              style={{
                fontSize: 11,
                color: theme.fgMuted,
                fontFamily: "var(--font-mono)",
                marginTop: 3,
              }}
            >
              {asset.language} · v{asset.version} · updated {asset.lastUpdated}
            </div>
          </div>

          {asset.notes && (
            <p
              style={{
                margin: 0,
                fontSize: 11,
                color: theme.fgSecondary,
                lineHeight: 1.55,
              }}
            >
              {asset.notes}
            </p>
          )}

          <a
            href={asset.fileUrl}
            download
            style={{
              alignSelf: "flex-start",
              padding: "7px 16px",
              borderRadius: 7,
              background: "rgba(var(--accent-rgb),0.12)",
              color: "var(--accent)",
              border: "1px solid rgba(var(--accent-rgb),0.3)",
              fontSize: 12,
              fontFamily: "var(--font-mono)",
              textDecoration: "none",
            }}
          >
            ↓ Download
          </a>
        </div>
      ))}
    </div>
  );
}
