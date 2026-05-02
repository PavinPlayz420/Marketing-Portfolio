"use client";

import { useEffect, useState } from "react";
import { SYSBAR_H } from "@/components/desktop/tokens";
import type { Theme } from "@/components/desktop/tokens";

interface SysbarProps {
  theme: Theme;
  profileName: string;
}

export function Sysbar({ theme, profileName }: SysbarProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      );
    update();
    const id = setInterval(update, 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: SYSBAR_H,
        display: "flex",
        alignItems: "center",
        padding: "0 14px",
        background: theme.bgSurface,
        borderBottom: `1px solid ${theme.borderSubtle}`,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        zIndex: 500,
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        color: theme.fgSecondary,
        userSelect: "none",
      }}
    >
      <span style={{ color: "var(--accent)", fontWeight: 500 }}>{profileName}</span>
      <span style={{ flex: 1 }} />
      <span>{time}</span>
    </div>
  );
}
