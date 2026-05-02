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

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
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
    },
    [onMove],
  );

  return { onMouseDown };
}

export function DesktopWindow({
  win,
  title,
  theme,
  accent,
  onClose,
  onMinimize,
  onFocus,
  onMove,
  children,
}: DesktopWindowProps) {
  const handleMove = useCallback(
    (dx: number, dy: number) => onMove(win.id, win.x + dx, win.y + dy),
    [onMove, win.id, win.x, win.y],
  );

  const { onMouseDown } = useWindowDrag(handleMove);

  if (win.isMinimized) return null;

  return (
    <div
      onMouseDown={() => onFocus(win.id)}
      style={{
        position: "fixed",
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        display: "flex",
        flexDirection: "column",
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
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "0 12px",
          background: theme.bgSurface,
          borderBottom: `1px solid ${theme.borderSubtle}`,
          userSelect: "none",
          cursor: "default",
          flexShrink: 0,
        }}
      >
        {/* Window controls */}
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose(win.id);
            }}
            style={{
              width: WIN_DOT_SIZE,
              height: WIN_DOT_SIZE,
              borderRadius: "50%",
              background: "#ef4444",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
            aria-label="Close window"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(win.id);
            }}
            style={{
              width: WIN_DOT_SIZE,
              height: WIN_DOT_SIZE,
              borderRadius: "50%",
              background: "#f59e0b",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
            aria-label="Minimize window"
          />
          {/* Maximise dot — decorative only for now */}
          <div
            style={{
              width: WIN_DOT_SIZE,
              height: WIN_DOT_SIZE,
              borderRadius: "50%",
              background: "#22c55e",
              opacity: 0.4,
            }}
          />
        </div>

        {/* Path label */}
        <span
          style={{
            flex: 1,
            fontSize: 11,
            fontFamily: "var(--font-mono)",
            color: theme.fgSecondary,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          ~/portfolio/{title.toLowerCase().replace(/\s+/g, "-")}
        </span>

        {/* Accent dot */}
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: accent,
            boxShadow: `0 0 6px ${accent}`,
            flexShrink: 0,
          }}
        />
      </div>

      {/* Scrollable content area */}
      <div style={{ flex: 1, overflow: "auto", padding: 20 }}>{children}</div>
    </div>
  );
}
