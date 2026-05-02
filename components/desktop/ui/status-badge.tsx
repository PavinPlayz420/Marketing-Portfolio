import { STATUS_COLORS } from "@/components/desktop/tokens";

type StatusKey = keyof typeof STATUS_COLORS;

export function StatusBadge({ status }: { status: string }) {
  const s = STATUS_COLORS[status as StatusKey] ?? STATUS_COLORS.draft;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 7px",
        borderRadius: 4,
        fontSize: 10,
        fontWeight: 500,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        fontFamily: "var(--font-mono)",
        background: s.bg,
        color: s.text,
        border: `1px solid ${s.border}`,
        whiteSpace: "nowrap",
        flexShrink: 0,
      }}
    >
      {status}
    </span>
  );
}
