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
