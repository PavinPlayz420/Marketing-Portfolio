import Link from "next/link";

import type { Project } from "@/lib/content";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-2">
        <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-slate-500">
          <span>{project.projectType}</span>
          <span>{project.status}</span>
        </div>
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">{project.title}</h3>
        <p className="text-sm leading-6 text-slate-600">{project.summary}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between">
        <span className="text-sm text-slate-500">{project.role}</span>
        <Link
          href={`/projects/${project.slug}`}
          className="text-sm font-medium text-slate-950 underline decoration-slate-300 underline-offset-4"
        >
          Open project
        </Link>
      </div>
    </article>
  );
}
