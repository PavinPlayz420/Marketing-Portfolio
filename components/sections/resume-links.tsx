import Link from "next/link";

import type { ResumeAsset } from "@/lib/content";

type ResumeLinksProps = {
  items: ResumeAsset[];
};

export function ResumeLinks({ items }: ResumeLinksProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold tracking-tight text-slate-950">Resume Downloads</h2>
        <p className="text-sm leading-6 text-slate-600">
          Placeholder file routes are already wired into the content layer. Replace the PDFs in
          `public/files` when the final versions are ready.
        </p>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
          >
            <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.notes}</p>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-slate-500">Updated {item.lastUpdated}</span>
              <Link
                href={item.fileUrl}
                className="font-medium text-slate-950 underline decoration-slate-300 underline-offset-4"
              >
                Download
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
