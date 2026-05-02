# Desktop Portfolio — Next.js Conversion Spec

## Goal

Convert `marketing-portfolio/project/Desktop Portfolio.html` from a standalone React+Babel CDN app with hardcoded content into a proper Next.js App Router application. The desktop OS experience becomes the homepage at `/`. All portfolio content flows from `/content/*.ts` through `lib/content/queries.ts` — no hardcoded facts in UI components.

---

## Background

The HTML prototype established the full visual system: boot screen, parallax canvas background, custom cursor, draggable windows, taskbar, system monitor, tweaks panel, settings (theme/accent/language), and multilingual support (EN/ZH/MS). It works visually but is isolated from the content architecture. Every edit requires updating two places.

The content system already provides `getResolvedDisplayGraph()`, which returns the full container-and-node graph that the desktop UI should consume directly. This conversion makes that graph the authoritative source for what icons appear on the desktop and what windows they open.

---

## Route Architecture

### New route group: `app/(desktop)/`

The desktop experience requires global styles incompatible with the regular site shell (`overflow:hidden`, `cursor:none`, full-viewport dark background). A Next.js route group isolates this cleanly:

```
app/
  (desktop)/
    layout.tsx     ← desktop-only layout, no SiteShell, desktop fonts
    page.tsx       ← server component, fetches all data, passes to DesktopShell
  layout.tsx       ← unchanged, wraps /projects /certifications etc. in SiteShell
  page.tsx         ← delete the redirect to /desktop.html; (desktop)/page.tsx now owns /
```

The `(desktop)` folder name is invisible to the URL — `app/(desktop)/page.tsx` still serves `/`.

Existing routes `/projects`, `/certifications`, `/about`, `/resume`, `/contact`, `/api/health`, `/desktop-preview` are unchanged.

### Desktop layout

`app/(desktop)/layout.tsx` is a server component that:
- Loads `Syne`, `JetBrains_Mono`, `Noto_Sans_SC` via `next/font/google` (replaces CDN)
- Sets `<html>` and `<body>` to `height: 100%; overflow: hidden`
- Does **not** import or render `SiteShell`
- Injects font CSS variables used by the desktop components

---

## Data Flow

`app/(desktop)/page.tsx` is a server component. It calls:

```ts
getProfile()
getProjects()
getCertifications()
getSkillsByCategory()
getResumeAssets()
getEducation()
getExperience()
getSiteConfig()
getResolvedDisplayGraph()
```

It passes this data as typed props to `<DesktopShell />`, which is a client component (`"use client"`). All interactive state lives inside `DesktopShell` and its children. No query functions are called in client components — data arrives as props.

---

## Component Tree

### Server boundary

```
app/(desktop)/page.tsx  [Server]
  └─ DesktopShell       [Client, receives all data as props]
```

### DesktopShell owns all state

`components/desktop/desktop-shell.tsx` (`"use client"`):
- `mode` — dark | light (localStorage-persisted)
- `accentKey` — cyan | blue | violet | magenta | amber | red (localStorage-persisted)
- `langKey` — en | zh | ms (localStorage-persisted)
- `tweaks` — `{ vibe, density, signal, showMonitor }` (localStorage-persisted)
- `openWindows` — array of open window descriptors
- `activeWindowId` — string | null
- `booted` — boolean (boot screen visibility)
- `isMobile` — boolean (viewport width < 768)
- `activeProject` — Project | null (for project-detail window)

`DesktopShell` renders:
- `<BootScreen />` (while `!booted`)
- `<CustomCursor />`
- `<ParallaxBackground />`
- `<Sysbar />`
- `<DesktopIconGrid />` (desktop icons, hidden on mobile)
- `<MobileGrid />` (mobile fallback, hidden on desktop)
- `<WindowManager />` (renders open windows)
- `<Taskbar />`
- `<QuickActions />` (bottom-right: terminal button, tweaks toggle, recruiter CTA — rendered outside Taskbar so it can float independently)
- `<SystemMonitor />` (conditionally)
- `<SettingsPanel />` (conditionally)
- `<TweaksPanel />` (conditionally)

All child components receive data and callbacks via props. No separate context provider is needed for this scope.

### Component file list

```
components/desktop/
  desktop-shell.tsx           "use client" — root orchestrator
  parallax-bg.tsx             "use client" — canvas animation
  custom-cursor.tsx           "use client" — dot + ring cursor
  boot-screen.tsx             "use client" — terminal boot animation
  sysbar.tsx                  "use client" — top system bar
  taskbar.tsx                 "use client" — bottom taskbar
  quick-actions.tsx           "use client" — bottom-right action buttons
  system-monitor.tsx          "use client" — draggable stats widget
  settings-panel.tsx          "use client" — theme/accent/language panel
  tweaks-panel.tsx            "use client" — vibe/density/signal panel
  desktop-icon-grid.tsx       "use client" — icon grid layout
  desktop-icon.tsx            "use client" — single folder icon
  mobile-grid.tsx             "use client" — 2-col mobile folder grid
  window-manager.tsx          "use client" — renders all open windows
  desktop-window.tsx          "use client" — draggable window chrome + spring drag hook

  windows/
    projects-window.tsx       — project list with click-to-open
    project-detail-window.tsx — tabbed project detail (overview/process/outcomes)
    certifications-window.tsx — cert list with filter
    skills-window.tsx         — skills with level bars, category tabs
    about-window.tsx          — profile + education + experience + languages
    resume-window.tsx         — resume download links
    contact-window.tsx        — contact methods

  ui/
    status-badge.tsx          — completed/in-progress/planned/draft badge
    ascii-divider.tsx         — horizontal rule with optional label
    level-bar.tsx             — 1–4 proficiency bar
    terminal-label.tsx        — monospace section header
```

---

## Display Graph Integration

`getResolvedDisplayGraph()` is called in the server page. Its output drives which icons appear:

- Desktop icons = containers with `parentContainerId === 'container-desktop'`
  - Each has `display.accentColor`, `display.icon`, `display.openMode: 'folder'`
- Opening a folder icon calls `openWindow(container.id)`
- `WindowManager` maps container IDs to content components:

```ts
const WINDOW_CONTENT_MAP: Record<string, ReactNode> = {
  'container-projects':       <ProjectsWindow ... />,
  'container-certifications': <CertificationsWindow ... />,
  'container-resume':         <ResumeWindow ... />,
  'container-skills':         <SkillsWindow ... />,
  'container-about':          <AboutWindow ... />,
  'container-contact':        <ContactWindow ... />,
}
```

Window default positions (x, y, width, height) come from `container.display.desktop` in the display graph — not hardcoded in UI components.

---

## Window Content — Data Binding

Each window content component receives only the data it needs:

| Window | Props from query layer |
|---|---|
| ProjectsWindow | `projects: Project[]` |
| ProjectDetailWindow | `project: Project` |
| CertificationsWindow | `certifications: Certification[]` |
| SkillsWindow | `skillsByCategory: Record<SkillCategory, Skill[]>` |
| AboutWindow | `profile: Profile, education: Education[], experience: Experience[]` |
| ResumeWindow | `resumeAssets: ResumeAsset[]` |
| ContactWindow | `profile: Profile, siteConfig: SiteConfig` |

No window component imports from `/content` or `lib/content` directly. All data arrives as props.

---

## Visual Parity with HTML Prototype

The conversion preserves:
- Parallax canvas background (mouse-reactive distortion field, particles, glyphs)
- Spring physics drag for windows
- Boot screen terminal animation
- Custom dot + ring cursor
- Sysbar (top), Taskbar (bottom) chrome
- Window chrome: close/minimize/maximize dots, monospace path label, filetype badge
- Vibe (grounded/glass/ghost), density (compact/balanced/airy), signal (flat/smooth/electric) tweaks
- Settings panel: dark/light theme, six accent colors, three language options
- System monitor widget with animated bars
- StatusBadge variants (completed/in-progress/planned/draft)
- LevelBar (1–4) for skills
- Mobile 2-column grid fallback

**Styling approach**: Inline styles are preserved from the prototype for Phase 1. This avoids a Tailwind migration layered on top of the structural conversion. CSS variable migration is a future task.

---

## Font Strategy

Replace Google Fonts CDN `<link>` with `next/font/google` in `app/(desktop)/layout.tsx`:

```ts
import { Syne, JetBrains_Mono, Noto_Sans_SC } from 'next/font/google'
```

CSS variables (`--font-syne`, `--font-mono`, `--font-noto`) are injected on the `<html>` element. Desktop components reference these variables instead of string font names. This removes external CDN dependency and enables font preloading.

**DM Sans** (used for body text inside windows) is added alongside the others.

---

## Removed / Archived

| Item | Action |
|---|---|
| `marketing-portfolio/project/Desktop Portfolio.html` | Archive as `docs/superpowers/archive/desktop-portfolio-v1.html` |
| `marketing-portfolio/project/Desktop Portfolio v1.html` | Archive alongside |
| `marketing-portfolio/project/tweaks-panel.jsx` | Archive |
| `public/desktop.html` | Delete |
| `public/tweaks-panel.jsx` | Delete |
| `app/page.tsx` redirect to `/desktop.html` | Replace with `(desktop)/page.tsx` |

---

## Phase Breakdown

**Phase 1 — Shell and layout**
Create `app/(desktop)/layout.tsx` and `page.tsx`. Build `DesktopShell`, `ParallaxBackground`, `CustomCursor`, `BootScreen`, `Sysbar`, `Taskbar`, `DesktopIconGrid`, `DesktopIcon`, `DesktopWindow` with spring drag. Desktop icons hardcoded temporarily (6 folders) to validate visual parity before wiring data.

**Phase 2 — Display graph wiring**
Connect `DesktopIconGrid` to `getResolvedDisplayGraph()`. Icons render from the container graph. Window positions come from `container.display.desktop`. `WindowManager` maps container IDs to content stubs.

**Phase 3 — Window content**
Build all seven window content components with real query-layer data. Replace any remaining hardcoded facts. Wire `ProjectDetailWindow` tab navigation.

**Phase 4 — Settings, tweaks, mobile**
Port settings panel (theme/accent/language with localStorage), tweaks panel (vibe/density/signal), system monitor widget, quick actions, mobile grid.

**Phase 5 — Archive and cleanup**
Archive HTML prototype files. Delete `public/desktop.html` and `public/tweaks-panel.jsx`. Update `app/page.tsx`.

**Phase 6 — Validation**
Run `npm run validate:content`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`. Confirm `/`, `/projects`, `/certifications`, `/about`, `/resume`, `/contact`, `/api/health`, `/desktop-preview` all respond correctly.

---

## Out of Scope

- Migrating inline styles to CSS modules or Tailwind
- Server-side rendering of window content
- Performance optimization of canvas animation
- New features beyond the HTML prototype
- Real contact form backend
- MDX project narratives
