import Link from "next/link";

import { getSiteConfig } from "@/lib/content";

export function SiteHeader() {
  const siteConfig = getSiteConfig();

  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1">
          <Link href="/" className="text-lg font-semibold tracking-tight text-slate-950">
            {siteConfig.siteName}
          </Link>
          <p className="text-sm text-slate-600">{siteConfig.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-3 text-sm text-slate-700">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-slate-200 px-3 py-1.5 transition hover:border-slate-300 hover:bg-slate-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
