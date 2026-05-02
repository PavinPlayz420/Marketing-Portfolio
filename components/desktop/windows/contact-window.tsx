"use client";

import type { Profile, SiteConfig } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { AsciiDivider } from "@/components/desktop/ui/ascii-divider";
import { TerminalLabel } from "@/components/desktop/ui/terminal-label";

interface ContactWindowProps {
  profile: Profile;
  siteConfig: SiteConfig;
  theme: Theme;
}

export function ContactWindow({ profile, siteConfig, theme }: ContactWindowProps) {
  const links = [
    {
      label: "Email",
      value: siteConfig.contactEmail,
      href: `mailto:${siteConfig.contactEmail}`,
    },
    {
      label: "LinkedIn",
      value: siteConfig.linkedInUrl,
      href: siteConfig.linkedInUrl,
    },
    ...profile.socialLinks.map((l) => ({
      label: l.label,
      value: l.url,
      href: l.url,
    })),
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h3
          style={{
            margin: "0 0 4px",
            fontSize: 16,
            fontFamily: "var(--font-syne)",
            fontWeight: 700,
            color: theme.fgPrimary,
          }}
        >
          {profile.fullName}
        </h3>
        <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary }}>
          {profile.location}
        </p>
      </div>

      <AsciiDivider color={theme.borderSubtle} />

      {links.map((link) => (
        <div key={link.href} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <TerminalLabel color={theme.fgMuted}>{link.label}</TerminalLabel>
          <a
            href={link.href}
            target={link.href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            style={{
              fontSize: 13,
              color: "var(--accent)",
              fontFamily: "var(--font-mono)",
              textDecoration: "none",
            }}
          >
            {link.value}
          </a>
        </div>
      ))}
    </div>
  );
}
