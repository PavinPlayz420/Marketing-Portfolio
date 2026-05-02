import type { Metadata } from "next";

import { ContactBlock } from "@/components/sections/contact-block";
import { getSiteConfig } from "@/lib/content";
import { buildMetadata } from "@/lib/content/seo";

export const metadata: Metadata = buildMetadata(
  "Contact",
  "Static contact information for portfolio outreach in V1.",
);

export default function ContactPage() {
  const siteConfig = getSiteConfig();

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Contact</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
          The V1 portfolio uses direct contact links only. A real form backend can be added later if
          needed.
        </p>
      </div>
      <ContactBlock
        email={siteConfig.contactEmail}
        linkedInUrl={siteConfig.linkedInUrl}
      />
    </div>
  );
}
