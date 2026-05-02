export function TerminalLabel({
  children,
  color = "#55556a",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <div
      style={{
        fontSize: 9,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        fontFamily: "var(--font-mono)",
        color,
        marginBottom: 6,
      }}
    >
      {children}
    </div>
  );
}
