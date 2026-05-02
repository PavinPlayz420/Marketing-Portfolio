# Desktop Portfolio — Next.js Conversion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert `Desktop Portfolio.html` into a proper Next.js App Router application where `/` serves the desktop OS shell driven by live content from `lib/content/queries.ts`.

**Architecture:** Move existing site routes under `app/(site)/` so a new `app/(desktop)/` route group can own `/` with an isolated layout (no SiteShell, separate fonts). A server page fetches all content and passes it as props to `<DesktopShell>` ("use client"). All window content components receive only the data they need; no client component imports from `lib/content` directly.

**Tech Stack:** Next.js 16 App Router · React 19 · TypeScript strict · `next/font/google` (Syne, JetBrains Mono, DM Sans, Noto Sans SC) · inline styles with centralized tokens · Zod-validated content from `lib/content`.

---

## File Map

### New files

```
app/(site)/layout.tsx                               — SiteShell wrapper for site routes
app/(site)/about/page.tsx                           — moved
app/(site)/api/health/route.ts                      — moved
app/(site)/certifications/page.tsx                  — moved
app/(site)/contact/page.tsx                         — moved
app/(site)/desktop-preview/page.tsx                 — moved
app/(site)/projects/page.tsx                        — moved
app/(site)/projects/[slug]/page.tsx                 — moved
app/(site)/resume/page.tsx                          — moved

app/(desktop)/layout.tsx                            — desktop fonts, no SiteShell
app/(desktop)/page.tsx                              — server: fetch all data → DesktopShell

components/desktop/tokens.ts                        — colors, borders, shadows, fonts, accents
components/desktop/desktop-shell.tsx                — "use client" root, all state
components/desktop/desktop-icon.tsx                 — colored folder tile + label
components/desktop/desktop-icon-grid.tsx            — icon grid from display graph containers
components/desktop/desktop-window.tsx               — draggable window chrome
components/desktop/window-manager.tsx               — renders all open windows
components/desktop/sysbar.tsx                       — top system bar (clock, name)
components/desktop/taskbar.tsx                      — bottom taskbar (minimized windows)
components/desktop/quick-actions.tsx                — recruiter CTA + theme/accent buttons
components/desktop/mobile-grid.tsx                  — 2-col fallback grid for touch devices
components/desktop/custom-cursor.tsx                — dot+ring cursor (pointer devices only)

components/desktop/ui/status-badge.tsx              — completed/in-progress/planned/draft
components/desktop/ui/ascii-divider.tsx             — hr with optional label
components/desktop/ui/terminal-label.tsx            — monospace section header

components/desktop/windows/projects-window.tsx      — project list
components/desktop/windows/project-detail-window.tsx — tabbed project detail
components/desktop/windows/certifications-window.tsx — cert list
components/desktop/windows/skills-window.tsx        — skills by category
components/desktop/windows/about-window.tsx         — profile + education + experience
components/desktop/windows/resume-window.tsx        — resume download links
components/desktop/windows/contact-window.tsx       — contact methods
```

### Modified

```
app/layout.tsx     — remove SiteShell; render children directly (still has Geist vars + globals.css)
```

### Deleted / moved away from original locations

```
app/about/page.tsx              → moved to app/(site)/about/page.tsx
app/api/health/route.ts         → moved to app/(site)/api/health/route.ts
app/certifications/page.tsx     → moved to app/(site)/certifications/page.tsx
app/contact/page.tsx            → moved to app/(site)/contact/page.tsx
app/desktop-preview/page.tsx    → moved to app/(site)/desktop-preview/page.tsx
app/projects/page.tsx           → moved to app/(site)/projects/page.tsx
app/projects/[slug]/page.tsx    → moved to app/(site)/projects/[slug]/page.tsx
app/resume/page.tsx             → moved to app/(site)/resume/page.tsx
app/page.tsx                    → deleted (replaced by app/(desktop)/page.tsx)
public/desktop.html             → deleted (superseded)
public/tweaks-panel.jsx         → deleted (superseded)
```

---

## Key Architecture Decisions

### Route group isolation
Root `app/layout.tsx` becomes a minimal HTML/body wrapper with Geist CSS vars and `globals.css`. `SiteShell` moves to `app/(site)/layout.tsx`. `app/(desktop)/layout.tsx` wraps a full-screen div with Syne/JetBrains fonts. No SiteShell present in the desktop route.

### Desktop icon positions
`container.display.desktop.{x, y}` from `getResolvedDisplayGraph()` drives icon placement. Containers with `parentContainerId === 'container-desktop'` become icons. The data already has each container at `x:40` in a left column, spaced ~130 px vertically.

### Window open positions
Opening a window centres it: `x = Math.round(viewport.width / 2 - defaultWidth / 2)`, `y = Math.round(viewport.height / 2 - defaultHeight / 2)`. Stack-offset by `openWindows.length * 24`. Default window size: `740 × 520`.

### Accent system
DesktopShell sets CSS variables on `document.documentElement` via `useEffect`:
- `--accent`: hex color (default `#0ea5e9`)
- `--accent-rgb`: `r,g,b` string (default `14,165,233`)
- `data-mode`: `dark` | `light`

### Drag implementation
`useWindowDrag` hook — `mousedown` on titlebar attaches `mousemove`/`mouseup` to `document`, computes `dx`/`dy`, calls `onMove(id, x, y)`. No spring physics in Phase 1.

### Icon rendering
No icon library. Each icon is a styled folder SVG tile colored with `container.display.accentColor`. The `container.display.icon` string is stored but not rendered as a Lucide icon in Phase 1.

### Custom cursor
Rendered only when `window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches`. Uses `useSyncExternalStore` to safely read the match on client.

---

## Task 1 — Route Group Restructure

**Files:**
- Create: `app/(site)/layout.tsx`
- Create copies: all 8 site routes under `app/(site)/`
- Modify: `app/layout.tsx`
- Delete: 8 originals + `app/page.tsx`

- [ ] Create `app/(site)/layout.tsx`:
```tsx
import { SiteShell } from "@/components/layout/site-shell";
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
```

- [ ] Copy each route file to `app/(site)/`:
  - `app/about/page.tsx` → `app/(site)/about/page.tsx` (content unchanged)
  - `app/api/health/route.ts` → `app/(site)/api/health/route.ts` (content unchanged)
  - `app/certifications/page.tsx` → `app/(site)/certifications/page.tsx`
  - `app/contact/page.tsx` → `app/(site)/contact/page.tsx`
  - `app/desktop-preview/page.tsx` → `app/(site)/desktop-preview/page.tsx`
  - `app/projects/page.tsx` → `app/(site)/projects/page.tsx`
  - `app/projects/[slug]/page.tsx` → `app/(site)/projects/[slug]/page.tsx`
  - `app/resume/page.tsx` → `app/(site)/resume/page.tsx`

- [ ] Update `app/layout.tsx` — strip `SiteShell` import and render `{children}` directly:
```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getSiteConfig } from "@/lib/content";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const siteConfig = getSiteConfig();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.portfolioUrl),
  title: { default: siteConfig.seo.defaultTitle, template: siteConfig.seo.titleTemplate },
  description: siteConfig.seo.description,
  openGraph: {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.description,
    siteName: siteConfig.siteName,
    url: siteConfig.portfolioUrl,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
```

- [ ] Delete original route files from `app/` (not from `app/(site)/`):
  `app/about/`, `app/api/`, `app/certifications/`, `app/contact/`, `app/desktop-preview/`, `app/projects/`, `app/resume/`, `app/page.tsx`

- [ ] Run `npm run dev` briefly — navigate to `/projects`, `/about`, `/certifications`, `/resume`, `/contact`, `/api/health`, `/desktop-preview`. All should return content. `/` returns 404 (expected — desktop page not yet created).

- [ ] Commit:
```
git add app/ && git commit -m "refactor: move site routes to (site) route group, strip SiteShell from root layout"
```

---

## Task 2 — Visual Tokens

**Files:**
- Create: `components/desktop/tokens.ts`

- [ ] Create `components/desktop/tokens.ts`:
```ts
export const ACCENT_PRESETS = {
  cyan:    { hex: '#0ea5e9', rgb: '14,165,233' },
  blue:    { hex: '#6366f1', rgb: '99,102,241' },
  violet:  { hex: '#a855f7', rgb: '168,85,247' },
  magenta: { hex: '#ec4899', rgb: '236,72,153' },
  amber:   { hex: '#f59e0b', rgb: '245,158,11' },
  red:     { hex: '#ef4444', rgb: '239,68,68' },
} as const;
export type AccentKey = keyof typeof ACCENT_PRESETS;
export const DEFAULT_ACCENT: AccentKey = 'cyan';

export const DARK = {
  bg:          '#0a0a0f',
  bgSurface:   'rgba(12,12,18,0.96)',
  bgHover:     'rgba(22,22,32,0.98)',
  bgWindow:    'rgba(10,10,15,0.97)',
  fgPrimary:   '#e8e8f0',
  fgSecondary: '#8888a0',
  fgMuted:     '#55556a',
  borderSubtle:'rgba(255,255,255,0.06)',
  borderDim:   'rgba(255,255,255,0.10)',
  borderMid:   'rgba(255,255,255,0.18)',
} as const;

export const LIGHT = {
  bg:          '#f0f0f5',
  bgSurface:   'rgba(245,245,250,0.97)',
  bgHover:     'rgba(235,235,245,0.98)',
  bgWindow:    'rgba(248,248,253,0.98)',
  fgPrimary:   '#1a1a2e',
  fgSecondary: '#55557a',
  fgMuted:     '#9898b0',
  borderSubtle:'rgba(0,0,0,0.06)',
  borderDim:   'rgba(0,0,0,0.10)',
  borderMid:   'rgba(0,0,0,0.18)',
} as const;

export type Theme = typeof DARK;

export const SHADOW = {
  window: '0 24px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06)',
  icon:   '0 4px 16px rgba(0,0,0,0.4)',
  panel:  '0 16px 48px rgba(0,0,0,0.5)',
} as const;

export const FONT = {
  syne:   'var(--font-syne)',
  mono:   'var(--font-mono)',
  body:   'var(--font-dm-sans)',
  noto:   'var(--font-noto)',
} as const;

export const RADIUS = { sm: 4, md: 8, lg: 12 } as const;

// Window chrome
export const WIN_TITLE_H = 36;
export const WIN_DOT_SIZE = 12;
export const WIN_MIN_W = 320;
export const WIN_MIN_H = 240;
export const WIN_DEFAULT_W = 740;
export const WIN_DEFAULT_H = 520;

// Taskbar + Sysbar
export const SYSBAR_H = 28;
export const TASKBAR_H = 44;

// Status badge colors
export const STATUS_COLORS = {
  completed:   { bg: 'rgba(16,185,129,0.15)', text: '#34d399', border: 'rgba(52,211,153,0.3)' },
  'in-progress':{ bg: 'rgba(245,158,11,0.15)', text: '#fbbf24', border: 'rgba(251,191,36,0.3)' },
  planned:     { bg: 'rgba(99,102,241,0.15)', text: '#818cf8', border: 'rgba(129,140,248,0.3)' },
  draft:       { bg: 'rgba(148,163,184,0.1)', text: '#94a3b8', border: 'rgba(148,163,184,0.2)' },
} as const;

export function getTheme(mode: 'dark' | 'light'): Theme {
  return mode === 'dark' ? DARK : LIGHT;
}
```

- [ ] Commit:
```
git add components/desktop/tokens.ts && git commit -m "feat: add desktop visual tokens"
```

---

## Task 3 — Desktop Layout + Fonts

**Files:**
- Create: `app/(desktop)/layout.tsx`

- [ ] Create `app/(desktop)/layout.tsx`:
```tsx
import { Syne, JetBrains_Mono, DM_Sans, Noto_Sans_SC } from "next/font/google";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const noto = Noto_Sans_SC({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export default function DesktopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${syne.variable} ${mono.variable} ${dmSans.variable} ${noto.variable}`}
      style={{ position: "fixed", inset: 0, overflow: "hidden" }}
    >
      {children}
    </div>
  );
}
```

- [ ] Commit:
```
git add app/'(desktop)'/ && git commit -m "feat: add desktop route group layout with Syne/JetBrains/DM Sans/Noto fonts"
```

---

## Task 4 — Desktop Page (Server Component)

**Files:**
- Create: `app/(desktop)/page.tsx`

- [ ] Create `app/(desktop)/page.tsx`:
```tsx
import {
  getProfile, getProjects, getCertifications, getSkillsByCategory,
  getResumeAssets, getEducation, getExperience, getSiteConfig,
  getResolvedDisplayGraph,
} from "@/lib/content";
import { DesktopShell } from "@/components/desktop/desktop-shell";

export default function DesktopPage() {
  const profile       = getProfile();
  const projects      = getProjects();
  const certifications = getCertifications();
  const skillsByCategory = getSkillsByCategory();
  const resumeAssets  = getResumeAssets();
  const education     = getEducation();
  const experience    = getExperience();
  const siteConfig    = getSiteConfig();
  const displayGraph  = getResolvedDisplayGraph();

  return (
    <DesktopShell
      profile={profile}
      projects={projects}
      certifications={certifications}
      skillsByCategory={skillsByCategory}
      resumeAssets={resumeAssets}
      education={education}
      experience={experience}
      siteConfig={siteConfig}
      displayGraph={displayGraph}
    />
  );
}
```

- [ ] Commit:
```
git add app/'(desktop)'/page.tsx && git commit -m "feat: add desktop server page with content data fetching"
```

---

## Task 5 — UI Primitives

**Files:**
- Create: `components/desktop/ui/status-badge.tsx`
- Create: `components/desktop/ui/ascii-divider.tsx`
- Create: `components/desktop/ui/terminal-label.tsx`

- [ ] Create `components/desktop/ui/status-badge.tsx`:
```tsx
import { STATUS_COLORS } from "@/components/desktop/tokens";

type Status = keyof typeof STATUS_COLORS;

export function StatusBadge({ status }: { status: string }) {
  const s = STATUS_COLORS[status as Status] ?? STATUS_COLORS.draft;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 7px', borderRadius: 4,
      fontSize: 10, fontWeight: 500, letterSpacing: '0.06em',
      textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
      background: s.bg, color: s.text,
      border: `1px solid ${s.border}`,
    }}>
      {status}
    </span>
  );
}
```

- [ ] Create `components/desktop/ui/ascii-divider.tsx`:
```tsx
export function AsciiDivider({ label, color = 'rgba(255,255,255,0.10)' }: { label?: string; color?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '10px 0' }}>
      <div style={{ flex: 1, height: 1, background: color }} />
      {label && (
        <span style={{
          fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase',
          fontFamily: 'var(--font-mono)', color,
        }}>
          {label}
        </span>
      )}
      {label && <div style={{ flex: 1, height: 1, background: color }} />}
    </div>
  );
}
```

- [ ] Create `components/desktop/ui/terminal-label.tsx`:
```tsx
export function TerminalLabel({ children, color = '#55556a' }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{
      fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase',
      fontFamily: 'var(--font-mono)', color, marginBottom: 6,
    }}>
      {children}
    </div>
  );
}
```

- [ ] Commit:
```
git add components/desktop/ui/ && git commit -m "feat: add desktop UI primitives (StatusBadge, AsciiDivider, TerminalLabel)"
```

---

## Task 6 — Desktop Icons

**Files:**
- Create: `components/desktop/desktop-icon.tsx`
- Create: `components/desktop/desktop-icon-grid.tsx`

- [ ] Create `components/desktop/desktop-icon.tsx`:
```tsx
"use client";
import { SHADOW } from "@/components/desktop/tokens";
import type { ResolvedDisplayGraphContainer } from "@/lib/content";

interface DesktopIconProps {
  container: ResolvedDisplayGraphContainer;
  theme: import("@/components/desktop/tokens").Theme;
  onOpen: (id: string) => void;
  isOpen: boolean;
}

export function DesktopIcon({ container, theme, onOpen, isOpen }: DesktopIconProps) {
  const accent = container.display.accentColor ?? '#0ea5e9';

  return (
    <button
      onClick={() => onOpen(container.id)}
      title={container.description}
      style={{
        position: 'absolute',
        left: container.display.desktop.x,
        top: container.display.desktop.y,
        width: 72, height: 80,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        background: 'none', border: 'none', cursor: 'default', padding: 4,
        borderRadius: 8,
        outline: isOpen ? `1.5px solid ${accent}` : 'none',
        outlineOffset: 2,
      }}
    >
      {/* Folder tile */}
      <div style={{
        width: 48, height: 40,
        background: `linear-gradient(135deg, ${accent}22 0%, ${accent}44 100%)`,
        border: `1px solid ${accent}55`,
        borderRadius: 8,
        boxShadow: isOpen ? `0 0 16px ${accent}44` : SHADOW.icon,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
      }}>
        {/* Folder tab */}
        <div style={{
          position: 'absolute', top: -5, left: 6,
          width: 16, height: 6,
          background: accent, borderRadius: '3px 3px 0 0', opacity: 0.7,
        }} />
        <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
          <rect x="0" y="3" width="22" height="15" rx="3" fill={accent} fillOpacity="0.5" />
          <rect x="0" y="3" width="22" height="15" rx="3" stroke={accent} strokeOpacity="0.8" strokeWidth="1" />
        </svg>
      </div>
      {/* Label */}
      <span style={{
        fontSize: 10, fontFamily: 'var(--font-mono)',
        color: theme.fgSecondary, textAlign: 'center',
        lineHeight: 1.3, maxWidth: 70,
        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        textShadow: '0 1px 4px rgba(0,0,0,0.8)',
      }}>
        {container.name}
      </span>
    </button>
  );
}
```

- [ ] Create `components/desktop/desktop-icon-grid.tsx`:
```tsx
"use client";
import type { ResolvedDisplayGraph } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { DesktopIcon } from "@/components/desktop/desktop-icon";

interface DesktopIconGridProps {
  displayGraph: ResolvedDisplayGraph;
  openWindowIds: Set<string>;
  theme: Theme;
  onOpen: (id: string) => void;
}

export function DesktopIconGrid({ displayGraph, openWindowIds, theme, onOpen }: DesktopIconGridProps) {
  const desktopContainers = displayGraph.containers.filter(
    (c) => c.parentContainerId === 'container-desktop'
  );

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {desktopContainers.map((container) => (
        <div key={container.id} style={{ pointerEvents: 'auto' }}>
          <DesktopIcon
            container={container}
            theme={theme}
            isOpen={openWindowIds.has(container.id)}
            onOpen={onOpen}
          />
        </div>
      ))}
    </div>
  );
}
```

- [ ] Commit:
```
git add components/desktop/desktop-icon.tsx components/desktop/desktop-icon-grid.tsx
git commit -m "feat: add desktop icons driven by display graph containers"
```

---

## Task 7 — Window Chrome + Drag

**Files:**
- Create: `components/desktop/desktop-window.tsx`

- [ ] Create `components/desktop/desktop-window.tsx`:
```tsx
"use client";
import { useCallback, useRef } from "react";
import { WIN_TITLE_H, WIN_DOT_SIZE, SHADOW } from "@/components/desktop/tokens";
import type { Theme } from "@/components/desktop/tokens";

export interface OpenWindow {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  isMinimized: boolean;
  zIndex: number;
}

interface DesktopWindowProps {
  win: OpenWindow;
  title: string;
  theme: Theme;
  accent: string;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onFocus: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  children: React.ReactNode;
}

function useWindowDrag(onMove: (dx: number, dy: number) => void) {
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    dragging.current = true;
    last.current = { x: e.clientX, y: e.clientY };

    const move = (ev: MouseEvent) => {
      if (!dragging.current) return;
      onMove(ev.clientX - last.current.x, ev.clientY - last.current.y);
      last.current = { x: ev.clientX, y: ev.clientY };
    };
    const up = () => {
      dragging.current = false;
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", up);
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
    e.preventDefault();
  }, [onMove]);

  return { onMouseDown };
}

export function DesktopWindow({
  win, title, theme, accent,
  onClose, onMinimize, onFocus, onMove, children,
}: DesktopWindowProps) {
  const { onMouseDown } = useWindowDrag(
    useCallback((dx, dy) => onMove(win.id, win.x + dx, win.y + dy), [onMove, win.id, win.x, win.y])
  );

  if (win.isMinimized) return null;

  return (
    <div
      onMouseDown={() => onFocus(win.id)}
      style={{
        position: "fixed",
        left: win.x, top: win.y,
        width: win.width, height: win.height,
        display: "flex", flexDirection: "column",
        background: theme.bgWindow,
        border: `1px solid ${theme.borderSubtle}`,
        borderRadius: 12,
        boxShadow: SHADOW.window,
        overflow: "hidden",
        zIndex: win.zIndex,
        fontFamily: "var(--font-dm-sans)",
        color: theme.fgPrimary,
      }}
    >
      {/* Titlebar */}
      <div
        onMouseDown={onMouseDown}
        style={{
          height: WIN_TITLE_H,
          display: "flex", alignItems: "center", gap: 8,
          padding: "0 12px",
          background: theme.bgSurface,
          borderBottom: `1px solid ${theme.borderSubtle}`,
          userSelect: "none", cursor: "default", flexShrink: 0,
        }}
      >
        {/* Window controls */}
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          <button
            onClick={(e) => { e.stopPropagation(); onClose(win.id); }}
            style={{
              width: WIN_DOT_SIZE, height: WIN_DOT_SIZE, borderRadius: "50%",
              background: "#ef4444", border: "none", cursor: "pointer", padding: 0,
            }}
          />
          <button
            onClick={(e) => { e.stopPropagation(); onMinimize(win.id); }}
            style={{
              width: WIN_DOT_SIZE, height: WIN_DOT_SIZE, borderRadius: "50%",
              background: "#f59e0b", border: "none", cursor: "pointer", padding: 0,
            }}
          />
          <div style={{
            width: WIN_DOT_SIZE, height: WIN_DOT_SIZE, borderRadius: "50%",
            background: "#22c55e", opacity: 0.4,
          }} />
        </div>
        {/* Title */}
        <span style={{
          flex: 1, fontSize: 11, fontFamily: "var(--font-mono)",
          color: theme.fgSecondary, overflow: "hidden", textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}>
          ~/portfolio/{title.toLowerCase().replace(/\s+/g, "-")}
        </span>
        {/* Accent dot */}
        <div style={{
          width: 8, height: 8, borderRadius: "50%",
          background: accent, boxShadow: `0 0 6px ${accent}`,
        }} />
      </div>
      {/* Content */}
      <div style={{ flex: 1, overflow: "auto", padding: 20 }}>
        {children}
      </div>
    </div>
  );
}
```

- [ ] Commit:
```
git add components/desktop/desktop-window.tsx && git commit -m "feat: add draggable desktop window chrome"
```

---

## Task 8 — Window Manager

**Files:**
- Create: `components/desktop/window-manager.tsx`

- [ ] Create `components/desktop/window-manager.tsx`:
```tsx
"use client";
import type { OpenWindow } from "@/components/desktop/desktop-window";
import { DesktopWindow } from "@/components/desktop/desktop-window";
import type { Theme, AccentKey } from "@/components/desktop/tokens";
import { ACCENT_PRESETS } from "@/components/desktop/tokens";
import type {
  Project, Certification, Skill, SkillCategory, Education,
  Experience, Profile, ResumeAsset, SiteConfig,
} from "@/lib/content";
import { ProjectsWindow } from "@/components/desktop/windows/projects-window";
import { ProjectDetailWindow } from "@/components/desktop/windows/project-detail-window";
import { CertificationsWindow } from "@/components/desktop/windows/certifications-window";
import { SkillsWindow } from "@/components/desktop/windows/skills-window";
import { AboutWindow } from "@/components/desktop/windows/about-window";
import { ResumeWindow } from "@/components/desktop/windows/resume-window";
import { ContactWindow } from "@/components/desktop/windows/contact-window";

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
  openWindows, activeWindowId, activeProjectId,
  theme, accentKey,
  projects, certifications, skillsByCategory, education, experience,
  profile, resumeAssets, siteConfig,
  onClose, onMinimize, onFocus, onMove,
  onOpenProject, onCloseProject,
}: WindowManagerProps) {
  const accent = ACCENT_PRESETS[accentKey].hex;

  function getTitle(id: string) {
    const MAP: Record<string, string> = {
      'container-projects': 'Projects',
      'container-certifications': 'Certifications',
      'container-skills': 'Skills',
      'container-about': 'About Me',
      'container-resume': 'Resume',
      'container-contact': 'Contact',
      'window-project-detail': 'Project Detail',
    };
    return MAP[id] ?? id;
  }

  function getContent(win: OpenWindow) {
    if (win.id === 'window-project-detail' && activeProjectId) {
      const project = projects.find((p) => p.id === activeProjectId);
      if (!project) return null;
      return <ProjectDetailWindow project={project} theme={theme} onClose={onCloseProject} />;
    }
    switch (win.id) {
      case 'container-projects':
        return <ProjectsWindow projects={projects} theme={theme} onOpenProject={onOpenProject} />;
      case 'container-certifications':
        return <CertificationsWindow certifications={certifications} theme={theme} />;
      case 'container-skills':
        return <SkillsWindow skillsByCategory={skillsByCategory} theme={theme} />;
      case 'container-about':
        return <AboutWindow profile={profile} education={education} experience={experience} theme={theme} />;
      case 'container-resume':
        return <ResumeWindow resumeAssets={resumeAssets} theme={theme} />;
      case 'container-contact':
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
        return (
          <DesktopWindow
            key={win.id}
            win={{ ...win, zIndex: win.id === activeWindowId ? 200 + win.zIndex : 100 + win.zIndex }}
            title={getTitle(win.id)}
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
```

- [ ] Commit:
```
git add components/desktop/window-manager.tsx && git commit -m "feat: add window manager with container-id-to-content mapping"
```

---

## Task 9 — Projects Windows

**Files:**
- Create: `components/desktop/windows/projects-window.tsx`
- Create: `components/desktop/windows/project-detail-window.tsx`

- [ ] Create `components/desktop/windows/projects-window.tsx`:
```tsx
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
      <TerminalLabel color={theme.fgMuted}>
        {projects.length} projects
      </TerminalLabel>
      {projects.map((project) => (
        <button
          key={project.id}
          onClick={() => onOpenProject(project.id)}
          onMouseEnter={() => setHovered(project.id)}
          onMouseLeave={() => setHovered(null)}
          style={{
            display: "flex", flexDirection: "column", gap: 6,
            padding: "12px 14px", borderRadius: 8, textAlign: "left",
            background: hovered === project.id ? theme.bgHover : "transparent",
            border: `1px solid ${hovered === project.id ? theme.borderDim : "transparent"}`,
            cursor: "default", color: "inherit", width: "100%",
            transition: "background 0.15s",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: theme.fgPrimary, fontFamily: "var(--font-syne)" }}>
              {project.title}
            </span>
            <StatusBadge status={project.status} />
          </div>
          <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary, lineHeight: 1.55 }}>
            {project.summary}
          </p>
          {project.tags.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {project.tags.slice(0, 4).map((tag) => (
                <span key={tag} style={{
                  fontSize: 10, padding: "2px 6px", borderRadius: 4,
                  background: "rgba(255,255,255,0.06)", color: theme.fgMuted,
                  fontFamily: "var(--font-mono)",
                }}>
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
```

- [ ] Create `components/desktop/windows/project-detail-window.tsx`:
```tsx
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

export function ProjectDetailWindow({ project, theme, onClose }: ProjectDetailWindowProps) {
  const [tab, setTab] = useState<Tab>("overview");

  function tabStyle(t: Tab) {
    const active = tab === t;
    return {
      padding: "5px 14px", borderRadius: 6,
      fontSize: 11, fontFamily: "var(--font-mono)",
      background: active ? "rgba(255,255,255,0.08)" : "transparent",
      color: active ? theme.fgPrimary : theme.fgMuted,
      border: active ? `1px solid ${theme.borderDim}` : "1px solid transparent",
      cursor: "default",
    } as React.CSSProperties;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      {/* Header */}
      <div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
          <h2 style={{ margin: 0, flex: 1, fontSize: 18, fontFamily: "var(--font-syne)", fontWeight: 700, color: theme.fgPrimary }}>
            {project.title}
          </h2>
          <StatusBadge status={project.status} />
        </div>
        <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary, lineHeight: 1.6 }}>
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
              <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary, lineHeight: 1.6 }}>{project.problem}</p>
            </div>
            <div>
              <TerminalLabel color={theme.fgMuted}>Role</TerminalLabel>
              <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary, lineHeight: 1.6 }}>{project.role}</p>
            </div>
            {project.tools.length > 0 && (
              <div>
                <TerminalLabel color={theme.fgMuted}>Tools</TerminalLabel>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {project.tools.map((tool) => (
                    <span key={tool} style={{
                      fontSize: 11, padding: "3px 8px", borderRadius: 5,
                      background: "rgba(255,255,255,0.06)", color: theme.fgSecondary,
                      border: `1px solid ${theme.borderSubtle}`,
                    }}>{tool}</span>
                  ))}
                </div>
              </div>
            )}
            {project.skillsDemonstrated.length > 0 && (
              <div>
                <TerminalLabel color={theme.fgMuted}>Skills demonstrated</TerminalLabel>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {project.skillsDemonstrated.map((s) => (
                    <span key={s} style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: "rgba(255,255,255,0.04)", color: theme.fgMuted, border: `1px solid ${theme.borderSubtle}` }}>{s}</span>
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
                <span style={{ color: theme.fgMuted, fontFamily: "var(--font-mono)", fontSize: 11, flexShrink: 0, marginTop: 1 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary, lineHeight: 1.6 }}>{step}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "outcomes" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {project.outcomes.length > 0 && (
              <div>
                <TerminalLabel color={theme.fgMuted}>Outcomes</TerminalLabel>
                {project.outcomes.map((o, i) => (
                  <div key={i} style={{ display: "flex", gap: 9, marginBottom: 7 }}>
                    <span style={{ color: theme.fgMuted, fontSize: 11, flexShrink: 0 }}>·</span>
                    <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary, lineHeight: 1.6 }}>{o}</p>
                  </div>
                ))}
              </div>
            )}
            {project.reflections.length > 0 && (
              <div>
                <TerminalLabel color={theme.fgMuted}>Reflections</TerminalLabel>
                {project.reflections.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 9, marginBottom: 7 }}>
                    <span style={{ color: theme.fgMuted, fontSize: 11, flexShrink: 0 }}>·</span>
                    <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary, lineHeight: 1.6, fontStyle: "italic" }}>{r}</p>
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
```

- [ ] Commit:
```
git add components/desktop/windows/projects-window.tsx components/desktop/windows/project-detail-window.tsx
git commit -m "feat: add projects and project detail windows"
```

---

## Task 10 — Certifications Window

**Files:**
- Create: `components/desktop/windows/certifications-window.tsx`

- [ ] Create `components/desktop/windows/certifications-window.tsx`:
```tsx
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

export function CertificationsWindow({ certifications, theme }: CertificationsWindowProps) {
  const [filter, setFilter] = useState<Certification["status"] | "all">("all");
  const filtered = filter === "all" ? certifications : certifications.filter((c) => c.status === filter);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 4 }}>
        {(["all", "completed", "in-progress", "planned"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "4px 10px", borderRadius: 5,
              fontSize: 10, fontFamily: "var(--font-mono)",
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
        <div key={cert.id} style={{
          padding: "12px 14px", borderRadius: 8,
          border: `1px solid ${theme.borderSubtle}`,
          background: theme.bgSurface,
          display: "flex", flexDirection: "column", gap: 6,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: theme.fgPrimary, fontFamily: "var(--font-syne)" }}>
              {cert.title}
            </span>
            <StatusBadge status={cert.status} />
          </div>
          <span style={{ fontSize: 11, color: theme.fgSecondary, fontFamily: "var(--font-mono)" }}>
            {cert.issuer}{cert.issueDate ? ` · ${cert.issueDate}` : ""}
          </span>
          {cert.skills.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {cert.skills.slice(0, 5).map((s) => (
                <span key={s} style={{
                  fontSize: 10, padding: "2px 6px", borderRadius: 4,
                  background: "rgba(255,255,255,0.05)", color: theme.fgMuted,
                  fontFamily: "var(--font-mono)",
                }}>{s}</span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
```

- [ ] Commit:
```
git add components/desktop/windows/certifications-window.tsx && git commit -m "feat: add certifications window"
```

---

## Task 11 — Skills Window

**Files:**
- Create: `components/desktop/windows/skills-window.tsx`

- [ ] Create `components/desktop/windows/skills-window.tsx`:
```tsx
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
      <div style={{
        width: 160, flexShrink: 0, display: "flex", flexDirection: "column", gap: 2,
        borderRight: `1px solid ${theme.borderSubtle}`, paddingRight: 16,
      }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              textAlign: "left", padding: "7px 10px", borderRadius: 6,
              fontSize: 10, fontFamily: "var(--font-mono)", lineHeight: 1.4,
              background: activeCategory === cat ? "rgba(255,255,255,0.07)" : "transparent",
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
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
          {(skillsByCategory[activeCategory] ?? []).map((skill) => (
            <div key={skill.id} style={{
              padding: "10px 12px", borderRadius: 8,
              border: `1px solid ${theme.borderSubtle}`, background: theme.bgSurface,
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: theme.fgPrimary, fontFamily: "var(--font-syne)" }}>
                  {skill.name}
                </span>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: theme.fgMuted }}>
                  {skill.proficiencyLabel}
                </span>
              </div>
              {skill.summary && (
                <p style={{ margin: "6px 0 0", fontSize: 11, color: theme.fgSecondary, lineHeight: 1.55 }}>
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
```

- [ ] Commit:
```
git add components/desktop/windows/skills-window.tsx && git commit -m "feat: add skills window with category tabs"
```

---

## Task 12 — About Window

**Files:**
- Create: `components/desktop/windows/about-window.tsx`

- [ ] Create `components/desktop/windows/about-window.tsx`:
```tsx
"use client";
import type { Profile, Education, Experience } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { AsciiDivider } from "@/components/desktop/ui/ascii-divider";
import { TerminalLabel } from "@/components/desktop/ui/terminal-label";
import { StatusBadge } from "@/components/desktop/ui/status-badge";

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
        <h2 style={{ margin: "0 0 4px", fontSize: 22, fontFamily: "var(--font-syne)", fontWeight: 800, color: theme.fgPrimary }}>
          {profile.fullName}
        </h2>
        <p style={{ margin: "0 0 8px", fontSize: 13, color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
          {profile.headline}
        </p>
        <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary, lineHeight: 1.65, maxWidth: 560 }}>
          {profile.summary}
        </p>
      </div>

      {/* Quick facts */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        {[
          ["Location", profile.location],
          ["Availability", profile.availability],
          ["Languages", profile.languages.join(", ")],
        ].map(([label, value]) => (
          <div key={label}>
            <TerminalLabel color={theme.fgMuted}>{label}</TerminalLabel>
            <span style={{ fontSize: 12, color: theme.fgSecondary }}>{value}</span>
          </div>
        ))}
      </div>

      <AsciiDivider label="education" color={theme.borderSubtle} />

      {education.map((edu) => (
        <div key={edu.id} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: theme.fgPrimary, fontFamily: "var(--font-syne)" }}>
              {edu.institution}
            </span>
            <StatusBadge status={edu.status} />
          </div>
          <span style={{ fontSize: 11, color: theme.fgSecondary, fontFamily: "var(--font-mono)" }}>
            {edu.qualification} in {edu.fieldOfStudy} · {edu.startDate}–{edu.endDate}
          </span>
          {edu.relevantCoursework.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 4 }}>
              {edu.relevantCoursework.map((c) => (
                <span key={c} style={{
                  fontSize: 10, padding: "2px 6px", borderRadius: 4,
                  background: "rgba(255,255,255,0.05)", color: theme.fgMuted,
                  fontFamily: "var(--font-mono)",
                }}>{c}</span>
              ))}
            </div>
          )}
        </div>
      ))}

      <AsciiDivider label="experience" color={theme.borderSubtle} />

      {experience.map((exp) => (
        <div key={exp.id} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: theme.fgPrimary, fontFamily: "var(--font-syne)" }}>
              {exp.role}
            </span>
            <StatusBadge status={exp.status} />
          </div>
          <span style={{ fontSize: 11, color: theme.fgSecondary, fontFamily: "var(--font-mono)" }}>
            {exp.company} · {exp.startDate}–{exp.endDate ?? "present"} · {exp.location}
          </span>
          {exp.bulletPoints.length > 0 && (
            <ul style={{ margin: "6px 0 0", paddingLeft: 18, display: "flex", flexDirection: "column", gap: 4 }}>
              {exp.bulletPoints.map((bp, i) => (
                <li key={i} style={{ fontSize: 12, color: theme.fgSecondary, lineHeight: 1.55 }}>{bp}</li>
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
                  fontSize: 11, padding: "5px 12px", borderRadius: 6,
                  border: `1px solid ${theme.borderDim}`,
                  color: "var(--accent)", fontFamily: "var(--font-mono)",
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
```

- [ ] Commit:
```
git add components/desktop/windows/about-window.tsx && git commit -m "feat: add about window with profile, education, experience"
```

---

## Task 13 — Resume + Contact Windows

**Files:**
- Create: `components/desktop/windows/resume-window.tsx`
- Create: `components/desktop/windows/contact-window.tsx`

- [ ] Create `components/desktop/windows/resume-window.tsx`:
```tsx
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
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <TerminalLabel color={theme.fgMuted}>resume assets</TerminalLabel>
      {resumeAssets.map((asset) => (
        <div key={asset.id} style={{
          padding: "14px 16px", borderRadius: 10,
          border: `1px solid ${theme.borderSubtle}`, background: theme.bgSurface,
          display: "flex", flexDirection: "column", gap: 8,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: theme.fgPrimary, fontFamily: "var(--font-syne)" }}>
                {asset.title}
              </div>
              <div style={{ fontSize: 11, color: theme.fgMuted, fontFamily: "var(--font-mono)", marginTop: 2 }}>
                {asset.language} · v{asset.version} · updated {asset.lastUpdated}
              </div>
            </div>
          </div>
          {asset.notes && (
            <p style={{ margin: 0, fontSize: 11, color: theme.fgSecondary, lineHeight: 1.55 }}>{asset.notes}</p>
          )}
          <a
            href={asset.fileUrl}
            download
            style={{
              alignSelf: "flex-start", padding: "7px 16px", borderRadius: 7,
              background: "rgba(var(--accent-rgb),0.12)",
              color: "var(--accent)",
              border: "1px solid rgba(var(--accent-rgb),0.3)",
              fontSize: 12, fontFamily: "var(--font-mono)",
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
```

- [ ] Create `components/desktop/windows/contact-window.tsx`:
```tsx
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
    { label: "Email", value: siteConfig.contactEmail, href: `mailto:${siteConfig.contactEmail}` },
    { label: "LinkedIn", value: "linkedin.com/in/...", href: siteConfig.linkedInUrl },
    ...profile.socialLinks.map((l) => ({ label: l.label, value: l.url, href: l.url })),
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h3 style={{ margin: "0 0 4px", fontSize: 16, fontFamily: "var(--font-syne)", fontWeight: 700, color: theme.fgPrimary }}>
          {profile.fullName}
        </h3>
        <p style={{ margin: 0, fontSize: 12, color: theme.fgSecondary }}>{profile.location}</p>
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
              fontSize: 13, color: "var(--accent)",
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
```

- [ ] Commit:
```
git add components/desktop/windows/resume-window.tsx components/desktop/windows/contact-window.tsx
git commit -m "feat: add resume and contact windows"
```

---

## Task 14 — Sysbar + Taskbar

**Files:**
- Create: `components/desktop/sysbar.tsx`
- Create: `components/desktop/taskbar.tsx`

- [ ] Create `components/desktop/sysbar.tsx`:
```tsx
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
    const update = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    update();
    const id = setInterval(update, 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, height: SYSBAR_H,
      display: "flex", alignItems: "center", padding: "0 14px",
      background: theme.bgSurface,
      borderBottom: `1px solid ${theme.borderSubtle}`,
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      zIndex: 500,
      fontFamily: "var(--font-mono)", fontSize: 11, color: theme.fgSecondary,
      userSelect: "none",
    }}>
      <span style={{ color: "var(--accent)", fontWeight: 500 }}>
        {profileName}
      </span>
      <span style={{ flex: 1 }} />
      <span>{time}</span>
    </div>
  );
}
```

- [ ] Create `components/desktop/taskbar.tsx`:
```tsx
"use client";
import type { OpenWindow } from "@/components/desktop/desktop-window";
import { TASKBAR_H, SYSBAR_H } from "@/components/desktop/tokens";
import type { Theme } from "@/components/desktop/tokens";

interface TaskbarProps {
  openWindows: OpenWindow[];
  activeWindowId: string | null;
  theme: Theme;
  onFocus: (id: string) => void;
  onClose: (id: string) => void;
}

const WINDOW_LABELS: Record<string, string> = {
  'container-projects': 'Projects',
  'container-certifications': 'Certs',
  'container-skills': 'Skills',
  'container-about': 'About',
  'container-resume': 'Resume',
  'container-contact': 'Contact',
  'window-project-detail': 'Project',
};

export function Taskbar({ openWindows, activeWindowId, theme, onFocus, onClose }: TaskbarProps) {
  const usedH = SYSBAR_H + TASKBAR_H;
  void usedH;

  return (
    <div style={{
      position: "absolute", bottom: 0, left: 0, right: 0, height: TASKBAR_H,
      display: "flex", alignItems: "center", padding: "0 12px", gap: 6,
      background: theme.bgSurface,
      borderTop: `1px solid ${theme.borderSubtle}`,
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      zIndex: 500,
    }}>
      {openWindows.map((win) => (
        <button
          key={win.id}
          onMouseDown={() => onFocus(win.id)}
          onContextMenu={(e) => { e.preventDefault(); onClose(win.id); }}
          style={{
            padding: "4px 12px", borderRadius: 6,
            background: win.id === activeWindowId ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.04)",
            border: `1px solid ${win.id === activeWindowId ? theme.borderMid : theme.borderSubtle}`,
            color: win.id === activeWindowId ? theme.fgPrimary : theme.fgMuted,
            fontSize: 11, fontFamily: "var(--font-mono)",
            cursor: "default",
            opacity: win.isMinimized ? 0.5 : 1,
          }}
        >
          {WINDOW_LABELS[win.id] ?? win.id}
          {win.isMinimized && " ·"}
        </button>
      ))}
    </div>
  );
}
```

- [ ] Commit:
```
git add components/desktop/sysbar.tsx components/desktop/taskbar.tsx && git commit -m "feat: add sysbar and taskbar"
```

---

## Task 15 — Quick Actions + Mobile Grid

**Files:**
- Create: `components/desktop/quick-actions.tsx`
- Create: `components/desktop/mobile-grid.tsx`

- [ ] Create `components/desktop/quick-actions.tsx`:
```tsx
"use client";
import type { Theme, AccentKey } from "@/components/desktop/tokens";
import { ACCENT_PRESETS, TASKBAR_H } from "@/components/desktop/tokens";

interface QuickActionsProps {
  theme: Theme;
  accentKey: AccentKey;
  onAccentChange: (key: AccentKey) => void;
  onModeToggle: () => void;
  mode: "dark" | "light";
  recruiterEmail: string;
}

export function QuickActions({ theme, accentKey, onAccentChange, onModeToggle, mode, recruiterEmail }: QuickActionsProps) {
  return (
    <div style={{
      position: "absolute", bottom: TASKBAR_H + 12, right: 16,
      display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8,
      zIndex: 490,
    }}>
      {/* Recruiter CTA */}
      <a
        href={`mailto:${recruiterEmail}`}
        style={{
          padding: "7px 16px", borderRadius: 8,
          background: "rgba(var(--accent-rgb),0.15)",
          border: "1px solid rgba(var(--accent-rgb),0.35)",
          color: "var(--accent)",
          fontSize: 12, fontFamily: "var(--font-mono)",
          textDecoration: "none",
          backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
        }}
      >
        hire me ↗
      </a>

      {/* Accent picker */}
      <div style={{ display: "flex", gap: 6 }}>
        {(Object.keys(ACCENT_PRESETS) as AccentKey[]).map((key) => (
          <button
            key={key}
            onClick={() => onAccentChange(key)}
            title={key}
            style={{
              width: 16, height: 16, borderRadius: "50%",
              background: ACCENT_PRESETS[key].hex,
              border: `2px solid ${accentKey === key ? "#fff" : "transparent"}`,
              padding: 0, cursor: "default",
              boxShadow: accentKey === key ? `0 0 8px ${ACCENT_PRESETS[key].hex}` : "none",
            }}
          />
        ))}
      </div>

      {/* Mode toggle */}
      <button
        onClick={onModeToggle}
        style={{
          padding: "4px 10px", borderRadius: 6,
          background: "rgba(255,255,255,0.05)",
          border: `1px solid ${theme.borderDim}`,
          color: theme.fgMuted, fontSize: 10, fontFamily: "var(--font-mono)",
          cursor: "default",
        }}
      >
        {mode === "dark" ? "☀ light" : "◗ dark"}
      </button>
    </div>
  );
}
```

- [ ] Create `components/desktop/mobile-grid.tsx`:
```tsx
"use client";
import type { ResolvedDisplayGraph } from "@/lib/content";
import type { Theme } from "@/components/desktop/tokens";
import { SYSBAR_H, TASKBAR_H } from "@/components/desktop/tokens";

interface MobileGridProps {
  displayGraph: ResolvedDisplayGraph;
  theme: Theme;
  onOpen: (id: string) => void;
}

export function MobileGrid({ displayGraph, theme, onOpen }: MobileGridProps) {
  const containers = displayGraph.containers.filter((c) => c.parentContainerId === "container-desktop");

  return (
    <div style={{
      position: "absolute",
      top: SYSBAR_H, bottom: TASKBAR_H, left: 0, right: 0,
      overflowY: "auto", padding: 16,
      display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, alignContent: "start",
    }}>
      {containers.map((container) => {
        const accent = container.display.accentColor ?? "#0ea5e9";
        return (
          <button
            key={container.id}
            onClick={() => onOpen(container.id)}
            style={{
              padding: "16px", borderRadius: 12, textAlign: "left",
              background: `linear-gradient(135deg, ${accent}18 0%, ${accent}30 100%)`,
              border: `1px solid ${accent}44`,
              cursor: "default", color: "inherit",
              display: "flex", flexDirection: "column", gap: 6,
            }}
          >
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: `${accent}33`, border: `1px solid ${accent}55`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="18" height="15" viewBox="0 0 22 18" fill="none">
                <rect x="0" y="3" width="22" height="15" rx="3" fill={accent} fillOpacity="0.6" />
              </svg>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: theme.fgPrimary, fontFamily: "var(--font-syne)" }}>
              {container.name}
            </span>
            <span style={{ fontSize: 11, color: theme.fgSecondary, lineHeight: 1.4 }}>
              {container.description.slice(0, 60)}…
            </span>
          </button>
        );
      })}
    </div>
  );
}
```

- [ ] Commit:
```
git add components/desktop/quick-actions.tsx components/desktop/mobile-grid.tsx
git commit -m "feat: add quick actions panel and mobile grid"
```

---

## Task 16 — Custom Cursor

**Files:**
- Create: `components/desktop/custom-cursor.tsx`

- [ ] Create `components/desktop/custom-cursor.tsx`:
```tsx
"use client";
import { useEffect, useRef, useState } from "react";

function isPointerFineDevice() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

interface CustomCursorProps {
  accent: string;
}

export function CustomCursor({ accent }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const dot = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (!isPointerFineDevice()) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      dot.current = { x: e.clientX, y: e.clientY };
    };
    document.addEventListener("mousemove", onMove);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    function animate() {
      ring.current.x = lerp(ring.current.x, dot.current.x, 0.14);
      ring.current.y = lerp(ring.current.y, dot.current.y, 0.14);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dot.current.x - 4}px, ${dot.current.y - 4}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 12}px, ${ring.current.y - 12}px)`;
      }
      raf.current = requestAnimationFrame(animate);
    }
    raf.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed", top: 0, left: 0,
          width: 8, height: 8, borderRadius: "50%",
          background: accent,
          pointerEvents: "none", zIndex: 9999,
          willChange: "transform",
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed", top: 0, left: 0,
          width: 24, height: 24, borderRadius: "50%",
          border: `1.5px solid ${accent}`,
          pointerEvents: "none", zIndex: 9998,
          willChange: "transform",
          opacity: 0.6,
        }}
      />
    </>
  );
}
```

- [ ] Commit:
```
git add components/desktop/custom-cursor.tsx && git commit -m "feat: add custom cursor (pointer/fine devices only, respects prefers-reduced-motion)"
```

---

## Task 17 — DesktopShell (Root Orchestrator)

**Files:**
- Create: `components/desktop/desktop-shell.tsx`

This is the largest component — it owns all state and renders all children.

- [ ] Create `components/desktop/desktop-shell.tsx`:
```tsx
"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import type {
  Profile, Project, Certification, Skill, SkillCategory,
  Education, Experience, ResumeAsset, SiteConfig, ResolvedDisplayGraph,
} from "@/lib/content";
import {
  ACCENT_PRESETS, DEFAULT_ACCENT, getTheme,
  WIN_DEFAULT_W, WIN_DEFAULT_H, SYSBAR_H, TASKBAR_H,
} from "@/components/desktop/tokens";
import type { AccentKey } from "@/components/desktop/tokens";
import type { OpenWindow } from "@/components/desktop/desktop-window";
import { DesktopIconGrid } from "@/components/desktop/desktop-icon-grid";
import { WindowManager } from "@/components/desktop/window-manager";
import { Sysbar } from "@/components/desktop/sysbar";
import { Taskbar } from "@/components/desktop/taskbar";
import { QuickActions } from "@/components/desktop/quick-actions";
import { MobileGrid } from "@/components/desktop/mobile-grid";
import { CustomCursor } from "@/components/desktop/custom-cursor";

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
  profile, projects, certifications, skillsByCategory,
  resumeAssets, education, experience, siteConfig, displayGraph,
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

  // Restore from localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem("desktop-mode") as "dark" | "light" | null;
    const savedAccent = localStorage.getItem("desktop-accent") as AccentKey | null;
    if (savedMode) setMode(savedMode);
    if (savedAccent && savedAccent in ACCENT_PRESETS) setAccentKey(savedAccent);
  }, []);

  // Apply CSS variables + mode attribute
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty("--accent-rgb", accentRgb);
    document.documentElement.setAttribute("data-mode", mode);
  }, [accent, accentRgb, mode]);

  // Mobile detection
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const openWindow = useCallback((id: string) => {
    setOpenWindows((prev) => {
      if (prev.find((w) => w.id === id)) {
        setActiveWindowId(id);
        return prev;
      }
      const cx = Math.max(60, Math.round(window.innerWidth / 2 - WIN_DEFAULT_W / 2) + prev.length * 24);
      const cy = Math.max(SYSBAR_H + 10, Math.round(window.innerHeight / 2 - WIN_DEFAULT_H / 2) + prev.length * 24);
      const newWin: OpenWindow = {
        id, x: cx, y: cy,
        width: WIN_DEFAULT_W, height: WIN_DEFAULT_H,
        isMinimized: false, zIndex: ++zCounter,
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
    setOpenWindows((prev) => prev.map((w) => w.id === id ? { ...w, isMinimized: !w.isMinimized } : w));
  }, []);

  const focusWindow = useCallback((id: string) => {
    setActiveWindowId(id);
    setOpenWindows((prev) => prev.map((w) => w.id === id ? { ...w, isMinimized: false, zIndex: ++zCounter } : w));
  }, []);

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    setOpenWindows((prev) => prev.map((w) => w.id === id ? { ...w, x, y } : w));
  }, []);

  const openProject = useCallback((projectId: string) => {
    setActiveProjectId(projectId);
    openWindow("window-project-detail");
  }, [openWindow]);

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
    <div style={{
      position: "fixed", inset: 0,
      background: theme.bg,
      fontFamily: "var(--font-dm-sans)",
      color: theme.fgPrimary,
      overflow: "hidden",
    }}>
      <CustomCursor accent={accent} />
      <Sysbar theme={theme} profileName={profile.fullName} />

      {/* Desktop icon grid — desktop only */}
      {!isMobile && (
        <div style={{ position: "absolute", inset: `${SYSBAR_H}px 0 ${TASKBAR_H}px 0` }}>
          <DesktopIconGrid
            displayGraph={displayGraph}
            openWindowIds={openWindowIds}
            theme={theme}
            onOpen={openWindow}
          />
        </div>
      )}

      {/* Mobile grid — mobile only */}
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
        onAccentChange={changeAccent}
        onModeToggle={toggleMode}
        mode={mode}
        recruiterEmail={siteConfig.contactEmail}
      />
    </div>
  );
}
```

- [ ] Commit:
```
git add components/desktop/desktop-shell.tsx && git commit -m "feat: add DesktopShell root orchestrator with full state management"
```

---

## Task 18 — Cleanup

- [ ] Delete `public/desktop.html`
- [ ] Delete `public/tweaks-panel.jsx`
- [ ] Verify `app/page.tsx` is gone (was deleted in Task 1; `(desktop)/page.tsx` owns `/` now)

- [ ] Commit:
```
git add -u && git commit -m "chore: remove public/desktop.html and public/tweaks-panel.jsx"
```

---

## Task 19 — Final Validation

Run all checks in order. Each must pass before reporting done.

- [ ] `npm run validate:content` — expected: no errors
- [ ] `npm run typecheck` — expected: no TypeScript errors
- [ ] `npm run lint` — expected: no lint errors (fix any before continuing)
- [ ] `npm test` — expected: all tests pass
- [ ] `npm run build` — expected: build succeeds, all routes listed in output

- [ ] Verify routes in running build (`npm start` or `npm run dev`):
  - `/` — desktop OS shell
  - `/projects` — projects list
  - `/projects/[slug]` — project detail page
  - `/certifications` — certifications page
  - `/about` — about page
  - `/resume` — resume page
  - `/contact` — contact page
  - `/desktop-preview` — desktop preview page
  - `/api/health` — health check endpoint

- [ ] Final commit:
```
git add . && git commit -m "feat: complete Desktop Portfolio Next.js conversion"
```

---

## Self-Review Checklist

| Spec requirement | Task |
|---|---|
| `getResolvedDisplayGraph()` from Phase 1 | Task 6 (icon grid filters containers) |
| No hardcoded icon list | Task 6 (containers from graph) |
| Window positions staggered from center | Task 17 (DesktopShell openWindow) |
| Inline styles, centralized tokens | Task 2 (tokens.ts) |
| Custom cursor — pointer only, no reduced-motion | Task 16 |
| All 7 content windows | Tasks 9–13 |
| Recruiter quick actions | Task 15 |
| Mobile fallback grid | Task 15 |
| Normal routes preserved | Task 1 |
| localStorage persistence for mode/accent | Task 17 |
| No SiteShell on desktop route | Task 1 + Task 3 |
| Final validation suite | Task 19 |
