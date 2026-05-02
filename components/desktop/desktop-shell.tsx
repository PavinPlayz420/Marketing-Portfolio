"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  Certification,
  Education,
  Experience,
  Profile,
  Project,
  ResolvedDisplayGraph,
  ResumeAsset,
  Skill,
  SkillCategory,
  SiteConfig,
} from "@/lib/content";
import {
  ACCENT_PRESETS,
  DEFAULT_ACCENT,
  SYSBAR_H,
  TASKBAR_H,
  WIN_DEFAULT_H,
  WIN_DEFAULT_W,
  getTheme,
} from "@/components/desktop/tokens";
import type { AccentKey } from "@/components/desktop/tokens";
import type { OpenWindow } from "@/components/desktop/desktop-window";
import { CustomCursor } from "@/components/desktop/custom-cursor";
import { DesktopIconGrid } from "@/components/desktop/desktop-icon-grid";
import { MobileGrid } from "@/components/desktop/mobile-grid";
import { QuickActions } from "@/components/desktop/quick-actions";
import { Sysbar } from "@/components/desktop/sysbar";
import { Taskbar } from "@/components/desktop/taskbar";
import { WindowManager } from "@/components/desktop/window-manager";

export interface DesktopShellProps {
  profile: Profile;
  projects: Project[];
  certifications: Certification[];
  skillsByCategory: Record<SkillCategory, Skill[]>;
  resumeAssets: ResumeAsset[];
  education: Education[];
  experience: Experience[];
  siteConfig: SiteConfig;
  displayGraph: ResolvedDisplayGraph;
}

let zCounter = 1;

export function DesktopShell({
  profile,
  projects,
  certifications,
  skillsByCategory,
  resumeAssets,
  education,
  experience,
  siteConfig,
  displayGraph,
}: DesktopShellProps) {
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const [accentKey, setAccentKey] = useState<AccentKey>(DEFAULT_ACCENT);
  const [openWindows, setOpenWindows] = useState<OpenWindow[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const theme = getTheme(mode);
  const accent = ACCENT_PRESETS[accentKey].hex;
  const accentRgb = ACCENT_PRESETS[accentKey].rgb;

  // Restore persisted preferences
  useEffect(() => {
    const savedMode = localStorage.getItem("desktop-mode") as "dark" | "light" | null;
    const savedAccent = localStorage.getItem("desktop-accent") as AccentKey | null;
    if (savedMode === "dark" || savedMode === "light") setMode(savedMode);
    if (savedAccent && savedAccent in ACCENT_PRESETS) setAccentKey(savedAccent);
  }, []);

  // Apply CSS custom properties for accent + mode
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty("--accent-rgb", accentRgb);
    document.documentElement.setAttribute("data-mode", mode);
  }, [accent, accentRgb, mode]);

  // Responsive mobile detection
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const openWindow = useCallback((id: string) => {
    setOpenWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        setActiveWindowId(id);
        return prev.map((w) =>
          w.id === id ? { ...w, isMinimized: false, zIndex: ++zCounter } : w,
        );
      }
      const count = prev.length;
      const cx = Math.max(
        60,
        Math.round(window.innerWidth / 2 - WIN_DEFAULT_W / 2) + count * 24,
      );
      const cy = Math.max(
        SYSBAR_H + 10,
        Math.round(window.innerHeight / 2 - WIN_DEFAULT_H / 2) + count * 24,
      );
      const newWin: OpenWindow = {
        id,
        x: cx,
        y: cy,
        width: WIN_DEFAULT_W,
        height: WIN_DEFAULT_H,
        isMinimized: false,
        zIndex: ++zCounter,
      };
      setActiveWindowId(id);
      return [...prev, newWin];
    });
  }, []);

  const closeWindow = useCallback((id: string) => {
    setOpenWindows((prev) => prev.filter((w) => w.id !== id));
    setActiveWindowId((cur) => (cur === id ? null : cur));
    if (id === "window-project-detail") setActiveProjectId(null);
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setOpenWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: !w.isMinimized } : w)),
    );
  }, []);

  const focusWindow = useCallback((id: string) => {
    setActiveWindowId(id);
    setOpenWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isMinimized: false, zIndex: ++zCounter } : w,
      ),
    );
  }, []);

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    setOpenWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  }, []);

  const openProject = useCallback(
    (projectId: string) => {
      setActiveProjectId(projectId);
      openWindow("window-project-detail");
    },
    [openWindow],
  );

  const closeProject = useCallback(() => {
    closeWindow("window-project-detail");
  }, [closeWindow]);

  const toggleMode = useCallback(() => {
    setMode((m) => {
      const next = m === "dark" ? "light" : "dark";
      localStorage.setItem("desktop-mode", next);
      return next;
    });
  }, []);

  const changeAccent = useCallback((key: AccentKey) => {
    setAccentKey(key);
    localStorage.setItem("desktop-accent", key);
  }, []);

  const openWindowIds = new Set(openWindows.map((w) => w.id));

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: theme.bg,
        fontFamily: "var(--font-dm-sans)",
        color: theme.fgPrimary,
        overflow: "hidden",
      }}
    >
      <CustomCursor accent={accent} />

      <Sysbar theme={theme} profileName={profile.fullName} />

      {/* Desktop icon grid — hidden on mobile */}
      {!isMobile && (
        <div
          style={{
            position: "absolute",
            top: SYSBAR_H,
            bottom: TASKBAR_H,
            left: 0,
            right: 0,
          }}
        >
          <DesktopIconGrid
            displayGraph={displayGraph}
            openWindowIds={openWindowIds}
            theme={theme}
            onOpen={openWindow}
          />
        </div>
      )}

      {/* Mobile 2-col grid — shown on mobile only */}
      {isMobile && (
        <MobileGrid displayGraph={displayGraph} theme={theme} onOpen={openWindow} />
      )}

      <WindowManager
        openWindows={openWindows}
        activeWindowId={activeWindowId}
        activeProjectId={activeProjectId}
        theme={theme}
        accentKey={accentKey}
        projects={projects}
        certifications={certifications}
        skillsByCategory={skillsByCategory}
        education={education}
        experience={experience}
        profile={profile}
        resumeAssets={resumeAssets}
        siteConfig={siteConfig}
        onClose={closeWindow}
        onMinimize={minimizeWindow}
        onFocus={focusWindow}
        onMove={moveWindow}
        onOpenProject={openProject}
        onCloseProject={closeProject}
      />

      <Taskbar
        openWindows={openWindows}
        activeWindowId={activeWindowId}
        theme={theme}
        onFocus={focusWindow}
        onClose={closeWindow}
      />

      <QuickActions
        theme={theme}
        accentKey={accentKey}
        mode={mode}
        recruiterEmail={siteConfig.contactEmail}
        onAccentChange={changeAccent}
        onModeToggle={toggleMode}
      />
    </div>
  );
}
