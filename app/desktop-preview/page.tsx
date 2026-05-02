import type { Metadata } from "next";

import { DesktopDataDebug } from "@/components/sections/desktop-data-debug";
import { getContainers, getDisplayMetadataAudit, getDisplayNodes } from "@/lib/content";
import { buildMetadata } from "@/lib/content/seo";

export const metadata: Metadata = buildMetadata(
  "Desktop Preview",
  "Plain preview of containers, item membership, and display metadata for future desktop or 3D UI layers.",
);

export default function DesktopPreviewPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Desktop Preview</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
          This route stays intentionally unpolished. Its job is to expose the future fake desktop
          and 3D data model clearly.
        </p>
      </div>
      <DesktopDataDebug
        containers={getContainers()}
        displayNodes={getDisplayNodes()}
        audit={getDisplayMetadataAudit()}
      />
    </div>
  );
}
