"use client";

import type { OpenWindow } from "@/components/desktop/desktop-window";
import { DesktopWindow } from "@/components/desktop/desktop-window";
import type { AccentKey, Theme } from "@/components/desktop/tokens";
import { ACCENT_PRESETS } from "@/components/desktop/tokens";
import type {
  Certification,
  Education,
  Experience,
  Profile,
  Project,
  ResumeAsset,
  Skill,
  SkillCategory,
  SiteConfig,
} from "@/lib/content";
import { ProjectsWindow } from "@/components/desktop/windows/projects-window";
import { ProjectDetailWindow } from "@/components/desktop/windows/project-detail-window";
import { CertificationsWindow } from "@/components/desktop/windows/certifications-window";
import { SkillsWindow } from "@/components/desktop/windows/skills-window";
import { AboutWindow } from "@/components/desktop/windows/about-window";
import { ResumeWindow } from "@/components/desktop/windows/resume-window";
import { ContactWindow } from "@/components/desktop/windows/contact-window";

const WINDOW_TITLES: Record<string, string> = {
  "container-projects": "Projects",
  "container-certifications": "Certifications",
  "container-skills": "Skills",
  "container-about": "About Me",
  "container-resume": "Resume",
  "container-contact": "Contact",
  "window-project-detail": "Project Detail",
};

interface WindowManagerProps {
  openWindows: OpenWindow[];
  activeWindowId: string | null;
  activeProjectId: string | null;
  theme: Theme;
  accentKey: AccentKey;
  projects: Project[];
  certifications: Certification[];
  skillsByCategory: Record<SkillCategory, Skill[]>;
  education: Education[];
  experience: Experience[];
  profile: Profile;
  resumeAssets: ResumeAsset[];
  siteConfig: SiteConfig;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onFocus: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  onOpenProject: (id: string) => void;
  onCloseProject: () => void;
}

export function WindowManager({
  openWindows,
  activeWindowId,
  activeProjectId,
  theme,
  accentKey,
  projects,
  certifications,
  skillsByCategory,
  education,
  experience,
  profile,
  resumeAssets,
  siteConfig,
  onClose,
  onMinimize,
  onFocus,
  onMove,
  onOpenProject,
  onCloseProject,
}: WindowManagerProps) {
  const accent = ACCENT_PRESETS[accentKey].hex;

  function getContent(win: OpenWindow): React.ReactNode {
    if (win.id === "window-project-detail" && activeProjectId) {
      const project = projects.find((p) => p.id === activeProjectId);
      if (!project) return null;
      return (
        <ProjectDetailWindow project={project} theme={theme} onClose={onCloseProject} />
      );
    }

    switch (win.id) {
      case "container-projects":
        return (
          <ProjectsWindow projects={projects} theme={theme} onOpenProject={onOpenProject} />
        );
      case "container-certifications":
        return <CertificationsWindow certifications={certifications} theme={theme} />;
      case "container-skills":
        return <SkillsWindow skillsByCategory={skillsByCategory} theme={theme} />;
      case "container-about":
        return (
          <AboutWindow
            profile={profile}
            education={education}
            experience={experience}
            theme={theme}
          />
        );
      case "container-resume":
        return <ResumeWindow resumeAssets={resumeAssets} theme={theme} />;
      case "container-contact":
        return <ContactWindow profile={profile} siteConfig={siteConfig} theme={theme} />;
      default:
        return null;
    }
  }

  return (
    <>
      {openWindows.map((win) => {
        const content = getContent(win);
        if (!content) return null;

        const isActive = win.id === activeWindowId;

        return (
          <DesktopWindow
            key={win.id}
            win={{
              ...win,
              zIndex: isActive ? 200 + win.zIndex : 100 + win.zIndex,
            }}
            title={WINDOW_TITLES[win.id] ?? win.id}
            theme={theme}
            accent={accent}
            onClose={onClose}
            onMinimize={onMinimize}
            onFocus={onFocus}
            onMove={onMove}
          >
            {content}
          </DesktopWindow>
        );
      })}
    </>
  );
}
