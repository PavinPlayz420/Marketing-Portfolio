import { NextResponse } from "next/server";

import { getSiteConfig } from "@/lib/content";

export function GET() {
  const siteConfig = getSiteConfig();

  return NextResponse.json({
    status: "ok",
    service: siteConfig.siteName,
    timestamp: new Date().toISOString(),
  });
}
