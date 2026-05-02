import Link from "next/link";

import type { Certification } from "@/lib/content";

type CertificationCardProps = {
  certification: Certification;
};

export function CertificationCard({ certification }: CertificationCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-2">
        <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-slate-500">
          <span>{certification.issuer}</span>
          <span>{certification.status}</span>
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-slate-950">
          {certification.title}
        </h3>
        <p className="text-sm leading-6 text-slate-600">{certification.summary}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {certification.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700"
          >
            {skill}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between text-sm">
        <span className="text-slate-500">
          {certification.issueDate ? `Issued ${certification.issueDate}` : "Planned or in progress"}
        </span>
        {certification.verificationUrl ? (
          <Link
            href={certification.verificationUrl}
            className="font-medium text-slate-950 underline decoration-slate-300 underline-offset-4"
            target="_blank"
            rel="noreferrer"
          >
            Verify
          </Link>
        ) : null}
      </div>
    </article>
  );
}
