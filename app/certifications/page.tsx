import type { Metadata } from "next";

import { CertificationCard } from "@/components/cards/certification-card";
import { getCertifications } from "@/lib/content";
import { buildMetadata } from "@/lib/content/seo";

export const metadata: Metadata = buildMetadata(
  "Certifications",
  "Completed, in-progress, and planned certifications for the marketing portfolio.",
);

export default function CertificationsPage() {
  const certifications = getCertifications();
  const groups = {
    completed: certifications.filter((item) => item.status === "completed"),
    "in-progress": certifications.filter((item) => item.status === "in-progress"),
    planned: certifications.filter((item) => item.status === "planned"),
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Certifications</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-600">
          This page separates completed credentials from active learning plans so the content stays
          honest and easy to maintain.
        </p>
      </div>
      {Object.entries(groups).map(([label, items]) => (
        <section key={label} className="space-y-4">
          <h2 className="text-xl font-semibold capitalize tracking-tight text-slate-950">
            {label.replace("-", " ")}
          </h2>
          {items.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {items.map((item) => (
                <CertificationCard key={item.id} certification={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600">
              No certifications in this section yet.
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
