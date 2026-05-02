import type { Metadata } from "next";

import { ResumeLinks } from "@/components/sections/resume-links";
import { getResumeAssets } from "@/lib/content";
import { buildMetadata } from "@/lib/content/seo";

export const metadata: Metadata = buildMetadata(
  "Resume",
  "Download placeholders and summary for the English and Chinese resume versions.",
);

export default function ResumePage() {
  const resumeAssets = getResumeAssets();

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Resume</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
          This route is content-driven and ready for file replacement. Swap the placeholder PDFs in
          `public/files` without changing the UI code.
        </p>
      </div>
      <ResumeLinks items={resumeAssets} />
    </div>
  );
}
