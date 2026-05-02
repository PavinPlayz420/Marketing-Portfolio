export function AsciiDivider({
  label,
  color = "rgba(255,255,255,0.10)",
}: {
  label?: string;
  color?: string;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "10px 0" }}>
      <div style={{ flex: 1, height: 1, background: color }} />
      {label && (
        <>
          <span
            style={{
              fontSize: 9,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontFamily: "var(--font-mono)",
              color,
            }}
          >
            {label}
          </span>
          <div style={{ flex: 1, height: 1, background: color }} />
        </>
      )}
    </div>
  );
}
